#Requires -Version 7.2
[CmdletBinding()]
param(
    [switch]$DryRun,
    [switch]$Offline,
    [switch]$PrepareSecrets,
    [switch]$Apply,
    [ValidatePattern('^[a-f0-9]{64}$')][string]$ApprovedPlanHash,
    [string]$VercelCliPath,
    [string]$StateDirectory,
    [string]$SecretsFile,
    [ValidatePattern('^dpl_[A-Za-z0-9]+$')][string]$ResumeBackendId,
    [ValidatePattern('^dpl_[A-Za-z0-9]+$')][string]$ResumeFrontendId
)
$ErrorActionPreference = 'Stop'
Set-StrictMode -Version 3
$script:Root = Split-Path $PSScriptRoot
$script:ApplyAllowed = $false
$script:WorkflowLock = $null
foreach ($helper in @('transport', 'preflight', 'secrets', 'deployment', 'verify')) { . "$PSScriptRoot/vercel/$helper.ps1" }
try {
    if ($Apply -and ($DryRun -or $Offline -or $PrepareSecrets -or !$ApprovedPlanHash)) {
        throw '[Blocked] Apply requires an approved online plan hash and cannot be combined with read-only modes.'
    }
    if ($PrepareSecrets -and $Offline) { throw '[Blocked] Inspect existing secret metadata online before generating inputs.' }
    $script:Projects = Get-Content "$PSScriptRoot/vercel/projects.json" -Raw | ConvertFrom-Json -AsHashtable
    if ($script:Projects.scope -ne 'roomas-projects' -or $script:Projects.backend.name -ne 'interviewiq-api' -or
        $script:Projects.frontend.name -ne 'interviewiq' -or $script:Projects.backend.id -eq $script:Projects.frontend.id) {
        throw '[Blocked] Only the two existing personal projects are supported.'
    }
    $script:StateRoot = [IO.Path]::GetFullPath($(if ($StateDirectory) { $StateDirectory } else { "$script:Root/.verification-local/vercel" }))
    $approvedRoot = [IO.Path]::GetFullPath("$script:Root/.verification-local") + [IO.Path]::DirectorySeparatorChar
    if (!$script:StateRoot.StartsWith($approvedRoot, [StringComparison]::OrdinalIgnoreCase)) { throw '[Blocked] StateDirectory must be inside ignored .verification-local/.' }
    New-Item -ItemType Directory -Path $script:StateRoot -Force | Out-Null
    try { $script:WorkflowLock = [IO.File]::Open("$script:Root/.verification-local/vercel-workflow.lock", 'OpenOrCreate', 'ReadWrite', 'None') }
    catch { throw '[Blocked] Another deployment workflow holds the repository lock. Wait for it to finish.' }
    $planFile = "$script:StateRoot/plan.json"
    $script:StateFile = "$script:StateRoot/receipt.json"
    if (!$SecretsFile) { $SecretsFile = "$script:StateRoot/secrets.clixml" }
    Test-LocalConfiguration
    if ($Offline) {
        $script:Snapshot = $null
        $script:Cli = ''
        try { $script:Cli = Resolve-VercelCli $VercelCliPath } catch { Write-Host '[Unverified] CLI unavailable; online preflight required.' }
        Write-Host '[Unverified] Offline dry-run: no authentication, hosted settings or environment values have been verified.'
    } else {
        $script:Cli = Resolve-VercelCli $VercelCliPath
        $version = Invoke-Vercel @('--version')
        Write-Host "Vercel CLI available: $version"
        $script:Snapshot = Get-ProjectSnapshot
    }
    if (!$Apply) {
        if (Test-Path -LiteralPath $script:StateFile) { throw '[Blocked] Preserve the existing receipt and plan; choose a fresh StateDirectory for a new plan.' }
        $plan = New-DeploymentPlan $script:Snapshot
        Save-Json $plan $planFile
        $hash = Get-Digest ($plan | ConvertTo-Json -Depth 30 -Compress)
        Write-Host ($plan.changes | ConvertTo-Json -Depth 10)
        Write-Host "Plan: $planFile"
        Write-Host "Approval hash: $hash"
        Write-Host 'No remote changes. Approval covers listed project settings, Preview configuration/additions and two Preview deployments.'
        if ($PrepareSecrets) { New-SecretInputs $plan $SecretsFile }
        return
    }
    $plan = Get-Content -LiteralPath $planFile -Raw | ConvertFrom-Json -AsHashtable
    if ((Get-Digest ($plan | ConvertTo-Json -Depth 30 -Compress)) -cne $ApprovedPlanHash -or !$plan.hostedVerified -or
        $plan.sourceHash -cne $script:SourceHash -or $plan.teamId -cne $script:Projects.teamId) {
        throw '[Blocked] Plan hash, reviewed source or hosted verification mismatch. Regenerate and review a new plan.'
    }
    $dirty = @(& git -C $script:Root status --porcelain --untracked-files=normal)
    if ($LASTEXITCODE -ne 0 -or $dirty.Count) { throw '[Blocked] Apply requires a clean, explicitly committed source revision. This script never commits or pushes.' }
    $inputs = Read-SecretInputs $SecretsFile
    $script:State = if (Test-Path -LiteralPath $script:StateFile) {
        Get-Content -LiteralPath $script:StateFile -Raw | ConvertFrom-Json -AsHashtable
    } else { @{ planHash = $ApprovedPlanHash; env = @{}; deployments = @{} } }
    if ($script:State.planHash -cne $ApprovedPlanHash) { throw '[Blocked] Existing receipt belongs to a different plan; preserve it and use a new StateDirectory.' }
    # Validate both contexts and Production safeguards before enabling any mutation.
    Assert-ProductionUnchanged $plan
    foreach ($role in @('backend', 'frontend')) { Set-ProjectConfiguration $role $plan -ValidateOnly }
    $script:ApplyAllowed = $true
    Save-Json $script:State $script:StateFile
    foreach ($role in @('backend', 'frontend')) { Set-ProjectConfiguration $role $plan }
    Sync-PreviewVariables 'backend' $inputs
    $backendOrigin = Publish-Preview 'backend' $ResumeBackendId
    Assert-ProductionUnchanged $plan
    Test-BackendPreview $backendOrigin $inputs
    Sync-PreviewVariables 'frontend' $inputs $backendOrigin
    $frontendOrigin = Publish-Preview 'frontend' $ResumeFrontendId
    Assert-ProductionUnchanged $plan
    Test-FrontendPreview $frontendOrigin $inputs
    Write-Host "Verified Preview HTML and catalogue: $frontendOrigin"
    Write-Host "Backend Preview: $backendOrigin"
    Write-Host 'No inference was requested. Keep the receipt and protected inputs for safe recovery.'
} catch {
    if ($_.Exception.Message.StartsWith('[Blocked]')) { Write-Host $_.Exception.Message }
    Write-Host "Failure location: $([IO.Path]::GetFileName($_.InvocationInfo.ScriptName)):$($_.InvocationInfo.ScriptLineNumber) ($($_.Exception.GetType().Name))."
    Write-Error 'Workflow stopped; no further actions will run. Inspect the non-secret plan/receipt; raw errors and CLI output are withheld.'
    exit 1
} finally {
    $script:ApplyAllowed = $false
    if ($script:WorkflowLock) { $script:WorkflowLock.Dispose() }
    if (Get-Variable inputs -ErrorAction SilentlyContinue) { $inputs = $null }
}
