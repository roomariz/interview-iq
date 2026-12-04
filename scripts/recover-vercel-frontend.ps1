#Requires -Version 7.2
[CmdletBinding()]
param(
    [switch]$Apply,
    [ValidatePattern('^[a-f0-9]{64}$')][string]$ApprovedPlanHash,
    [string]$StateDirectory = '.verification-local/frontend-bypass-recovery',
    [string]$BackendStateDirectory = '.verification-local/preview-completion/run',
    [string]$SecretsFile = '.verification-local/vercel/secrets.clixml',
    [string]$VercelCliPath,
    [ValidatePattern('^dpl_[A-Za-z0-9]+$')][string]$ResumeFrontendId
)
$ErrorActionPreference = 'Stop'
Set-StrictMode -Version 3
$script:Root = Split-Path $PSScriptRoot
$script:ApplyAllowed = $false
$script:State = @{}
$lock = $null
foreach ($helper in @('transport', 'preflight', 'secrets', 'deployment', 'verify', 'frontend_recovery')) { . "$PSScriptRoot/vercel/$helper.ps1" }
try {
    if (($Apply -and !$ApprovedPlanHash) -or (!$Apply -and ($ApprovedPlanHash -or $ResumeFrontendId))) { throw '[Blocked] Apply requires an exact reviewed plan hash; resume requires Apply.' }
    $script:Projects = Get-Content "$PSScriptRoot/vercel/projects.json" -Raw | ConvertFrom-Json -AsHashtable
    if ($script:Projects.scope -ne 'roomas-projects' -or $script:Projects.frontend.id -ne 'prj_dqIeatR9h5QgnM2qxNdQn1aE2GU5' -or
        $script:Projects.backend.id -ne 'prj_LDjKlRlspxCknyIFlBlXCekgmGnc') { throw '[Blocked] Recovery project identities changed.' }
    $script:StateRoot = [IO.Path]::GetFullPath((Join-Path $script:Root $StateDirectory))
    $backendDirectory = [IO.Path]::GetFullPath((Join-Path $script:Root $BackendStateDirectory))
    $allowedRoot = [IO.Path]::GetFullPath("$script:Root/.verification-local") + [IO.Path]::DirectorySeparatorChar
    if (!$script:StateRoot.StartsWith($allowedRoot, [StringComparison]::OrdinalIgnoreCase) -or
        !$backendDirectory.StartsWith($allowedRoot, [StringComparison]::OrdinalIgnoreCase) -or
        $script:StateRoot -eq $backendDirectory) { throw '[Blocked] Use a distinct ignored recovery state directory.' }
    New-Item -ItemType Directory -Path $script:StateRoot -Force | Out-Null
    $lock = [IO.File]::Open("$script:Root/.verification-local/vercel-workflow.lock", 'OpenOrCreate', 'ReadWrite', 'None')
    $script:StateFile = "$script:StateRoot/receipt.json"
    $planFile = "$script:StateRoot/plan.json"
    $operatorFiles = @(Get-Item $PSCommandPath) + @(Get-ChildItem "$PSScriptRoot/vercel" -File | Sort-Object Name)
    $operatorHash = Get-Digest (($operatorFiles | ForEach-Object { "$($_.Name):$((Get-FileHash $_.FullName).Hash)" }) -join "`n")
    Test-LocalConfiguration
    $script:Cli = Resolve-VercelCli $VercelCliPath
    $script:Snapshot = Get-ProjectSnapshot
    foreach ($role in @('backend', 'frontend')) {
        foreach ($name in $script:Projects[$role].settings.Keys) {
            if ($script:Snapshot[$role].settings[$name] -cne $script:Projects[$role].settings[$name]) { throw '[Blocked] Preserve successful project settings; resolve drift separately.' }
        }
    }
    $backend = Get-VerifiedBackendEvidence $backendDirectory
    if (!$Apply) {
        if (Test-Path $planFile) { throw '[Blocked] Preserve the existing reviewed plan; use Apply or a separately reviewed state directory.' }
        if (@($script:Snapshot.frontend.envs | Where-Object { $_.key -eq 'BACKEND_PROTECTION_BYPASS_SECRET' -and 'preview' -in $_.target }).Count) {
            throw '[Blocked] Dedicated secret already exists; do not overwrite or assume its value.'
        }
        $source = New-FrontendRecoveryContext
        $plan = [ordered]@{ kind = 'frontend-bypass-only'; hostedVerified = $true; operatorHash = $operatorHash;
            teamId = $script:Projects.teamId; source = $source; sourceHash = Get-Digest ($source.manifest | ConvertTo-Json -Depth 5 -Compress);
            snapshot = $script:Snapshot; backend = $backend;
            operations = 'Add only frontend Preview BACKEND_PROTECTION_BYPASS_SECRET from existing protected backend input; deploy exactly one frontend Preview; no backend writes/deployment or inference.' }
        Save-Json $plan $planFile
        Write-Host $plan.operations
        Write-Host "Plan: $planFile"
        Write-Host "Approval hash: $(Get-Digest ($plan | ConvertTo-Json -Depth 30 -Compress))"
        return
    }
    $plan = Get-Content $planFile -Raw | ConvertFrom-Json -AsHashtable
    $backendMismatch = @($backend.Keys | Where-Object { $plan.backend[$_] -cne $backend[$_] }).Count
    if ((Get-Digest ($plan | ConvertTo-Json -Depth 30 -Compress)) -cne $ApprovedPlanHash -or $plan.kind -ne 'frontend-bypass-only' -or
        !$plan.hostedVerified -or $plan.teamId -ne $script:Projects.teamId -or $plan.operatorHash -cne $operatorHash -or
        $backendMismatch) { throw '[Blocked] Reviewed source/operator/plan or verified backend evidence changed.' }
    Assert-FrontendRecoveryContext $plan
    Assert-ProductionUnchanged $plan
    $script:State = if (Test-Path $script:StateFile) { Get-Content $script:StateFile -Raw | ConvertFrom-Json -AsHashtable }
                    else { @{ planHash = $ApprovedPlanHash; env = @{}; deployments = @{} } }
    if ($script:State.planHash -cne $ApprovedPlanHash -or $script:State['failedGate']) { throw '[Blocked] Receipt differs or a mandatory gate already failed; no further deployment is authorised.' }
    $inputs = Read-SecretInputs (Join-Path $script:Root $SecretsFile)
    $script:ApplyAllowed = $true
    Sync-FrontendRecoveryBypass $inputs
    $origin = Publish-FrontendRecovery $plan $ResumeFrontendId
    Assert-ProductionUnchanged $plan
    $script:CheckingHosted = $true
    Test-FrontendPreview $origin $inputs
    Save-Json @{ html = 'passed'; catalogue = '200'; personalKeyMode = 'passed'; secureCookie = 'passed'; privacy = 'passed' } "$script:StateRoot/frontend-catalogue.json"
    $loaderUrl = [Uri]::new("$script:Root/web/node_modules/tsx/dist/loader.mjs").AbsoluteUri
    $inputs | ConvertTo-Json -Compress | & node --import $loaderUrl "$PSScriptRoot/vercel/verify_frontend_preview.mjs" $origin "$script:StateRoot/frontend-browser.json"
    if ($LASTEXITCODE -ne 0) { throw '[Blocked] Mandatory frontend browser gate failed; inspect sanitised incremental evidence.' }
    Save-Json @{ passed = $true; backendEvidenceReused = $true; backendDeployments = 0; frontendDeployments = 1; inferenceRequests = 0 } "$script:StateRoot/result.json"
    Write-Host "Verified protected frontend Preview: $origin"
} catch {
    $safe = if ($_.Exception.Message.StartsWith('[Blocked]')) { $_.Exception.Message } else { '[Blocked] Local or hosted operation failed; raw diagnostics withheld.' }
    if ((Get-Variable CheckingHosted -Scope Script -ErrorAction SilentlyContinue) -and $script:CheckingHosted) {
        $script:State.failedGate = $safe
        Save-Json $script:State $script:StateFile
    }
    Write-Host $safe
    Write-Host "Failure location: $([IO.Path]::GetFileName($_.InvocationInfo.ScriptName)):$($_.InvocationInfo.ScriptLineNumber)."
    exit 1
} finally {
    $script:ApplyAllowed = $false
    if (Get-Variable inputs -ErrorAction SilentlyContinue) { if ($inputs) { $inputs.Clear() } }
    if ($lock) { $lock.Dispose() }
}
