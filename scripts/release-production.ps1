#Requires -Version 7.2
[CmdletBinding()]
param(
    [switch]$Apply,
    [ValidatePattern('^[a-f0-9]{64}$')][string]$ApprovedPlanHash,
    [string]$StateDirectory = '.verification-local/production-release',
    [string]$SecretsFile = '.verification-local/vercel/secrets.clixml',
    [string]$VercelCliPath
)
$ErrorActionPreference = 'Stop'
Set-StrictMode -Version 3
$script:Root = Split-Path $PSScriptRoot
$script:WorkspaceRoot = $script:Root
$script:ApplyAllowed = $false
$started = $false
$lock = $null
foreach ($helper in @('transport', 'preflight', 'secrets', 'deployment', 'verify', 'production')) { . "$PSScriptRoot/vercel/$helper.ps1" }
try {
    if ([bool]$Apply -ne [bool]$ApprovedPlanHash) { throw '[Blocked] Apply requires the separately approved exact plan hash.' }
    $script:Projects = Get-Content "$PSScriptRoot/vercel/projects.json" -Raw | ConvertFrom-Json -AsHashtable
    if ($script:Projects.teamId -cne 'team_zoD1onU2GTJgvvZfKmwLnP0d' -or $script:Projects.scope -cne 'roomas-projects' -or
        $script:Projects.backend.id -cne 'prj_LDjKlRlspxCknyIFlBlXCekgmGnc' -or
        $script:Projects.frontend.id -cne 'prj_dqIeatR9h5QgnM2qxNdQn1aE2GU5') { throw '[Blocked] Release project identities changed.' }
    $script:StateRoot = [IO.Path]::GetFullPath((Join-Path $script:Root $StateDirectory))
    $allowed = [IO.Path]::GetFullPath("$script:Root/.verification-local") + [IO.Path]::DirectorySeparatorChar
    if (!$script:StateRoot.StartsWith($allowed, [StringComparison]::OrdinalIgnoreCase)) { throw '[Blocked] State must remain inside ignored .verification-local/.' }
    New-Item -ItemType Directory -Path $script:StateRoot -Force | Out-Null
    $lock = [IO.File]::Open("$script:Root/.verification-local/vercel-workflow.lock", 'OpenOrCreate', 'ReadWrite', 'None')
    $planFile = "$script:StateRoot/plan.json"
    $script:StateFile = "$script:StateRoot/receipt.json"
    if (Test-Path -LiteralPath $script:StateFile) { throw '[Blocked] One-use release already attempted; inspect its receipt, do not rerun or replace the plan.' }
    Test-LocalConfiguration
    $evidence = Get-ReleaseEvidence
    $commit = (& git -C $script:Root rev-parse HEAD).Trim()
    # Deployment contexts use git archive HEAD; local operator files are bound separately.
    $script:SourceHash = Get-Digest $commit
    $script:Cli = Resolve-VercelCli $VercelCliPath
    $snapshot = Get-ReleaseSnapshot
    $operatorFiles = @(Get-Item $PSCommandPath) + @(Get-ChildItem "$PSScriptRoot/vercel" -File | Sort-Object Name)
    $operatorHash = Get-Digest (($operatorFiles | ForEach-Object { "$($_.Name):$((Get-FileHash $_.FullName).Hash)" }) -join "`n")
    $current = [ordered]@{ version = 1; commit = $commit; sourceHash = $script:SourceHash; operatorHash = $operatorHash;
        evidence = $evidence; snapshot = $snapshot; backendConfig = (Get-ProductionConfig 'backend');
        frontendConfig = (Get-ProductionConfig 'frontend' '<immutable staged Production backend origin>');
        secrets = [ordered]@{ backend = @('BACKEND_API_SECRET', 'BACKEND_VISITOR_SIGNING_KEY', 'UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN');
            frontend = @('BACKEND_API_SECRET', 'BACKEND_VISITOR_SIGNING_KEY', 'BACKEND_PROTECTION_BYPASS_SECRET') };
        scope = 'Create Production-only variables from existing DPAPI inputs; no rotation/shared provider keys/paid resources/Git publication/inference.';
        sequence = @('Protect both projects: all', 'Create backend Production variables', 'Stage backend --prod --skip-domain',
            'Check protection, bearer, visitor, catalogue and Production Redis accounting', 'Create frontend Production variables',
            'Stage frontend --prod --skip-domain', 'Check protected frontend HTML/catalogue/cookie/privacy',
            'Promote backend, then frontend, while protected', 'Frontend Standard Protection; backend remains all',
            'Anonymous frontend HTML/catalogue/cookie; retired API paths 404; backend origins remain protected');
        failure = 'Stop; leave backend all; try to put frontend all. No automatic redeploy/rollback/retry. Preserve receipt.';
        budget = [ordered]@{ backendDeployments = 1; frontendDeployments = 1; inferenceRequests = 0; catalogueAdmissions = 4;
            smokeHttpAttempts = 38; redisReadAttempts = 4 }; expires = 'Regenerate if remote settings, source, operator or evidence changes.' }
    $hash = Get-Digest ($current | ConvertTo-Json -Depth 30 -Compress)
    if (!$Apply) {
        if (Test-Path -LiteralPath $planFile) {
            $existing = Get-Content -LiteralPath $planFile -Raw | ConvertFrom-Json -AsHashtable
            if ((Get-Digest ($existing | ConvertTo-Json -Depth 30 -Compress)) -cne $hash) { throw '[Blocked] Existing plan drifted; preserve it and review a new plan.' }
        } else { Save-Json $current $planFile }
        Write-Host "Plan: $planFile"
        Write-Host "Approval hash: $hash"
        Write-Host 'Read-only preparation complete. Apply requires separate explicit approval; no remote changes or inference.'
        return
    }
    $saved = Get-Content -LiteralPath $planFile -Raw | ConvertFrom-Json -AsHashtable
    if ((Get-Digest ($saved | ConvertTo-Json -Depth 30 -Compress)) -cne $ApprovedPlanHash -or $hash -cne $ApprovedPlanHash) {
        throw '[Blocked] Plan/source/operator/evidence/hosted state drift; review a new plan.'
    }
    $inputs = Read-SecretInputs $SecretsFile
    $script:State = @{ planHash = $hash; commit = $commit; variables = @(); deployments = @{}; operation = 'approved-start'; gates = @() }
    Save-Json $script:State $script:StateFile
    $script:ApplyAllowed = $true
    $started = $true
    Set-ReleaseProtection 'backend' 'all'
    Set-ReleaseProtection 'frontend' 'all'
    Add-ProductionVariables 'backend' $inputs
    $backend = Publish-ProductionCandidate 'backend'
    Assert-ProtectedOrigin $backend
    Assert-ProtectedOrigin "https://$($snapshot.backend.domain)"
    Test-BackendPreview $backend $inputs
    $headers = @{ 'x-vercel-protection-bypass' = $inputs.BACKEND_PROTECTION_BYPASS_SECRET; Authorization = "Bearer $($inputs.BACKEND_API_SECRET)" }
    $r = Invoke-PrivateCheck $backend '/api/interview/providers' 'POST' $headers '{}'
    if ($r.StatusCode -ne 401 -or (Get-CheckCategory $r) -ne 'visitor_identity') { throw '[Blocked] Production visitor rejection failed.' }
    $headers['X-Interview-Visitor'] = New-VisitorToken $inputs.BACKEND_VISITOR_SIGNING_KEY
    $r = Invoke-PrivateCheck $backend '/api/interview/providers' 'POST' $headers '{}'
    if ($r.StatusCode -ne 200) { throw '[Blocked] Production signed catalogue failed.' }
    Test-Catalogue $r.Content $inputs
    $nonce = ($headers['X-Interview-Visitor'] -split '\.')[2]
    $visitor = [Convert]::ToHexString([Security.Cryptography.HMACSHA256]::HashData(
        [Text.Encoding]::UTF8.GetBytes($inputs.BACKEND_VISITOR_SIGNING_KEY),
        [Text.Encoding]::UTF8.GetBytes("quota:$nonce"))).ToLowerInvariant()
    $prefix = '{interviewiq-personal-production}:v4:'
    foreach ($command in @(@('GET', "$prefix${visitor}:minute"), @('GET', "$prefix${visitor}:day"),
        @('PTTL', "$prefix${visitor}:minute"), @('ZCARD', "${prefix}leases"))) {
        $r = Invoke-PrivateCheck $inputs.UPSTASH_REDIS_REST_URL.TrimEnd('/') '' 'POST' @{
            Authorization = "Bearer $($inputs.UPSTASH_REDIS_REST_TOKEN)" } (ConvertTo-Json -InputObject $command -Compress)
        $data = $r.Content | ConvertFrom-Json -AsHashtable
        if ($r.StatusCode -ne 200 -or $data.ContainsKey('error') -or !$data.ContainsKey('result') -or
            ($command[0] -eq 'GET' -and [string]$data.result -ne '1') -or
            ($command[0] -eq 'PTTL' -and [long]$data.result -le 0) -or
            ($command[0] -eq 'ZCARD' -and [long]$data.result -ne 0)) { throw '[Blocked] Production Redis accounting/lease gate failed.' }
    }
    $script:State.gates += 'backend-production-controls-passed'
    Save-Json $script:State $script:StateFile
    Add-ProductionVariables 'frontend' $inputs $backend
    $frontend = Publish-ProductionCandidate 'frontend'
    Test-FrontendPreview $frontend $inputs
    $script:State.gates += 'staged-frontend-passed'
    Save-Json $script:State $script:StateFile
    foreach ($role in @('backend', 'frontend')) {
        $script:State.operation = "promote/$role"
        Save-Json $script:State $script:StateFile
        $null = Invoke-Vercel @('promote', $script:State.deployments[$role].id, '--scope', 'roomas-projects', '--yes') '' $script:Projects[$role].id 180
        $p = Invoke-VercelApi "/v9/projects/$($script:Projects[$role].id)"
        if ($p.targets.production.id -cne $script:State.deployments[$role].id) { throw '[Blocked] Promotion not confirmed.' }
    }
    Set-ReleaseProtection 'frontend' 'all_except_custom_domains'
    Test-PublicFrontend "https://$($snapshot.frontend.domain)" $inputs
    Assert-ProtectedOrigin "https://$($snapshot.backend.domain)"
    Assert-ProtectedOrigin $backend
    $script:State.gates += 'anonymous-production-and-backend-protection-passed'
    $script:State.operation = 'complete'
    Save-Json $script:State $script:StateFile
    Write-Host "Released public frontend: https://$($snapshot.frontend.domain)"
} catch {
    $safeMessage = if ($_.Exception.Message.StartsWith('[Blocked]')) { $_.Exception.Message } else { '' }
    if ($started) {
        try { Set-ReleaseProtection 'frontend' 'all'; $script:State.operation = 'stopped-frontend-protected' }
        catch { $script:State.operation = 'stopped-frontend-protection-uncertain' }
        Save-Json $script:State $script:StateFile
    }
    if ($safeMessage) { Write-Host $safeMessage }
    Write-Error 'Release stopped. Preserve plan/receipt; raw errors are withheld. No automatic retry is authorised.'
    exit 1
} finally {
    $script:ApplyAllowed = $false
    $inputs = $null
    if ($lock) { $lock.Dispose() }
}
