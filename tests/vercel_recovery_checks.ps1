param([string]$Root, [string]$Work)
$ErrorActionPreference = 'Stop'
Set-StrictMode -Version 3
$script:Root = $Root
$script:ApplyAllowed = $false
foreach ($helper in @('transport', 'deployment', 'verify', 'recovery')) { . "$Root/scripts/vercel/$helper.ps1" }
$script:Projects = Get-Content "$Root/scripts/vercel/projects.json" -Raw | ConvertFrom-Json -AsHashtable
$script:Checks = 0
function Check([bool]$Condition, [string]$Message) {
    if (!$Condition) { throw $Message }
    $script:Checks++
}
function Rejects([scriptblock]$Operation, [string]$Expected) {
    $failure = ''
    try { & $Operation } catch { $failure = $_.Exception.Message }
    Check ($failure.Contains($Expected)) 'Expected safe failure was not observed.'
}
$canary = 'synthetic-credential-must-never-be-printed'
foreach ($pair in @(@(401, 'unauthorised'), @(401, 'visitor_identity'), @(503, 'configuration'),
                   @(503, 'rate_service'), @(429, 'rate_limit'), @(503, 'busy'), @(504, 'timeout'))) {
    $response = @{ StatusCode = $pair[0]; Content = (@{ error = @{ code = $pair[1]; message = $canary }; headers = $canary } | ConvertTo-Json) }
    $message = Get-CheckFailure $response 'Backend catalogue'
    Check ($message.Contains("HTTP $($pair[0])") -and $message.Contains("category=$($pair[1])")) 'Exact safe status/category.'
    Check (!$message.Contains($canary)) 'Sensitive error message and headers must not appear.'
}
foreach ($content in @('not JSON', '{}', '[]', 'null', ('x' * 65537),
                      ('{"error":{"code":"' + $canary + '","message":"' + $canary + '"}}'))) {
    $message = Get-CheckFailure @{ StatusCode = 502; Content = $content } 'Backend catalogue'
    Check ($message -eq '[Blocked] Backend catalogue failed: HTTP 502; category=unrecognised.') 'Unknown/malformed output is never reflected.'
}
$message = Get-CheckFailure @{ StatusCode = $canary; Content = '{}' } 'Backend catalogue'
Check (!$message.Contains($canary) -and $message.Contains('HTTP 0')) 'Invalid status cannot leak content.'
Rejects { Get-CheckFailure @{ StatusCode = 401; Content = '{}' } $canary } 'ValidateSet'

$script:HttpCalls = [Collections.Generic.List[string]]::new()
$script:Category = 'unauthorised'
$script:Status = 401
function Invoke-PrivateCheck($Origin, $Path, $Method, $Headers, $Body = '') {
    $script:HttpCalls.Add("$Method $Path")
    if ($Path -eq '/api/health') { return @{ StatusCode = 200; Content = '{"status":"ok"}' } }
    if (!$Headers.ContainsKey('Authorization')) { return @{ StatusCode = 401; Content = '{"error":{"code":"unauthorised"}}' } }
    if ($script:Status -eq 200) { return @{ StatusCode = 200;
        Content = '{"mock_mode":false,"allow_api_key":true,"api_key_required":true,"providers":[{}]}' } }
    return @{ StatusCode = $script:Status; Content = (@{ error = @{ code = $script:Category; message = $canary } } | ConvertTo-Json) }
}
$script:Inputs = @{ BACKEND_API_SECRET = 'a' * 64; BACKEND_VISITOR_SIGNING_KEY = 'b' * 64;
    BACKEND_PROTECTION_BYPASS_SECRET = 'synthetic-bypass' }
Rejects { Test-BackendPreview 'https://synthetic.vercel.app' $script:Inputs } 'HTTP 401; category=unauthorised'
$script:Status = 503; $script:Category = 'rate_service'
Rejects { Test-BackendPreview 'https://synthetic.vercel.app' $script:Inputs } 'HTTP 503; category=rate_service'

$plan = [ordered]@{ hostedVerified = $true; teamId = $script:Projects.teamId; sourceHash = 'old-reviewed-source';
    snapshot = @{ backend = @{ productionId = 'dpl_BackendProduction'; protection = 'all_except_custom_domains' };
                  frontend = @{ productionId = 'dpl_FrontendProduction'; protection = 'all_except_custom_domains' } } }
$planFile = "$Work/plan.json"; $receiptFile = "$Work/receipt.json"
Save-Json $plan $planFile
$hash = Get-Digest ($plan | ConvertTo-Json -Depth 30 -Compress)
$receipt = @{ planHash = $hash; deployments = @{ backend = @{ id = 'dpl_ExistingBackend'; pending = $false; origin = 'https://synthetic.vercel.app' } }; env = @{} }
Save-Json $receipt $receiptFile
$planBefore = (Get-FileHash $planFile).Hash; $receiptBefore = (Get-FileHash $receiptFile).Hash
$script:ApiCalls = [Collections.Generic.List[string]]::new()
$script:CredentialUpdatedAt = 50
$script:Deployment = @{ projectId = $script:Projects.backend.id; ownerId = $script:Projects.teamId; target = $null; createdAt = 100;
    readyState = 'READY'; id = 'dpl_ExistingBackend'; url = 'synthetic.vercel.app'; regions = @('fra1');
    projectSettings = @{ framework = 'fastapi' }; meta = @{ interviewiqRun = $hash; interviewiqRole = 'backend' } }
function Invoke-VercelApi([string]$Path, [string]$Method = 'GET', $Body = $null) {
    if ($Method -ne 'GET') { throw 'Remote mutation attempted during verification.' }
    $script:ApiCalls.Add($Path)
    if ($Path -like '/v13/deployments/*') { return $script:Deployment }
    if ($Path -like '/v10/projects/*/env') { return @{ envs = @(@{ key = 'BACKEND_API_SECRET'; target = @('preview'); updatedAt = $script:CredentialUpdatedAt }) } }
    $id = if ($Path.EndsWith($script:Projects.backend.id)) { 'dpl_BackendProduction' } else { 'dpl_FrontendProduction' }
    return @{ targets = @{ production = @{ id = $id } }; ssoProtection = @{ deploymentType = 'all_except_custom_domains' } }
}
function Read-SecretInputs([string]$Path) { return $script:Inputs }
function Invoke-Vercel { throw 'Deployment CLI must not execute during backend-only verification.' }
function Save-Json { throw 'Existing state must not be written during backend-only verification.' }
function Sync-PreviewVariables { throw 'Environment synchronisation must not execute during backend-only verification.' }
function Set-ProjectConfiguration { throw 'Project settings must not change during backend-only verification.' }
function Publish-Preview { throw 'No deployment may be created during backend-only verification.' }
function New-SecretInputs { throw 'Secrets must not be regenerated during backend-only verification.' }
$script:Status = 200
Test-ExistingBackendPreview 'dpl_ExistingBackend' $planFile $receiptFile "$Work/unused.clixml"
Check ($script:ApiCalls.Count -eq 4) 'Read one deployment, credential timestamps and both unchanged Production identities.'
Check ((Get-FileHash $planFile).Hash -ceq $planBefore -and (Get-FileHash $receiptFile).Hash -ceq $receiptBefore) 'Original plan/receipt preserved.'
$script:Status = 401; $script:Category = 'unauthorised'
Rejects { Test-ExistingBackendPreview 'dpl_ExistingBackend' $planFile $receiptFile "$Work/unused.clixml" } 'HTTP 401; category=unauthorised'
$script:CredentialUpdatedAt = 200
$beforeStale = $script:HttpCalls.Count
Rejects { Test-ExistingBackendPreview 'dpl_ExistingBackend' $planFile $receiptFile "$Work/unused.clixml" } 'predates the BACKEND_API_SECRET update'
Check ($script:HttpCalls.Count -eq $beforeStale) 'Stale credential snapshots fail before any catalogue/Redis requests.'
$script:CredentialUpdatedAt = 50
Rejects { Test-ExistingBackendPreview 'dpl_WrongBackend' $planFile $receiptFile "$Work/unused.clixml" } 'does not match'
$script:Deployment.meta.interviewiqRun = 'wrong-run'
Rejects { Test-ExistingBackendPreview 'dpl_ExistingBackend' $planFile $receiptFile "$Work/unused.clixml" } 'mismatch'
$script:Deployment.meta.interviewiqRun = $hash
$script:ApplyAllowed = $true
Rejects { Test-ExistingBackendPreview 'dpl_ExistingBackend' $planFile $receiptFile "$Work/unused.clixml" } 'mutations to remain disabled'
Check ((Get-FileHash $planFile).Hash -ceq $planBefore -and (Get-FileHash $receiptFile).Hash -ceq $receiptBefore) 'Failed recovery preserves evidence too.'
Check (@($script:HttpCalls | Where-Object { $_ -notin @('GET /api/health', 'POST /api/interview/providers') }).Count -eq 0) 'No live inference endpoints.'
Write-Host "Verified $script:Checks safe diagnostic/recovery assertions."
