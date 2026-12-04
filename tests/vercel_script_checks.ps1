param([string]$Root, [string]$Work)
$ErrorActionPreference = 'Stop'
Set-StrictMode -Version 3
$script:Root = $Root
$script:StateRoot = $Work
$script:StateFile = "$Work/receipt.json"
$script:ApplyAllowed = $false
foreach ($helper in @('transport', 'preflight', 'secrets', 'deployment', 'verify', 'rotation')) { . "$Root/scripts/vercel/$helper.ps1" }
$script:Projects = Get-Content "$Root/scripts/vercel/projects.json" -Raw | ConvertFrom-Json -AsHashtable
$script:Checks = 0
function Check([bool]$Condition, [string]$Message) {
    if (!$Condition) { throw $Message }
    $script:Checks++
}
function Rejects([scriptblock]$Operation) {
    $rejected = $false
    try { & $Operation } catch { $rejected = $true }
    Check $rejected 'Expected fail-closed rejection.'
}
foreach ($file in (Get-ChildItem "$Root/scripts/vercel/*.ps1", "$Root/scripts/deploy-vercel.ps1")) {
    $tokens = $null; $errors = $null
    $null = [Management.Automation.Language.Parser]::ParseFile($file.FullName, [ref]$tokens, [ref]$errors)
    Check ($errors.Count -eq 0) "Syntax: $($file.Name)"
}
Test-LocalConfiguration
$offline = New-DeploymentPlan $null
Check (!$offline.hostedVerified) 'Offline plans cannot authorise deployment.'
foreach ($method in @('POST', 'PATCH', 'DELETE')) {
    Rejects { Invoke-VercelApi "/v9/projects/$($script:Projects.frontend.id)" $method @{} }
}
$script:ApplyAllowed = $true
Rejects { Invoke-VercelApi '/v9/projects/prj_XjaA1iTvTn5AmtN8PCg551qeUGLg' 'PATCH' @{} }
Rejects { Invoke-VercelApi '/v10/projects' 'POST' @{} }
Rejects { Invoke-VercelApi "/v9/projects/$($script:Projects.frontend.id)" 'DELETE' }
$script:Cli = "$Work/cli.js"
Set-Content -LiteralPath $script:Cli -Value 'process.stdout.write(JSON.stringify({args:process.argv.slice(2),org:process.env.VERCEL_ORG_ID,project:process.env.VERCEL_PROJECT_ID}));'
$captured = Invoke-Vercel @('api', '/test?teamId=known&limit=2', '--method', 'GET') '' $script:Projects.frontend.id | ConvertFrom-Json
Check ($captured.args[1] -eq '/test?teamId=known&limit=2') 'Windows query argument preservation.'
Check ($captured.project -eq $script:Projects.frontend.id -and $captured.org -eq $script:Projects.teamId) 'Explicit process project context.'
Set-Content -LiteralPath $script:Cli -Value 'process.stdout.write("synthetic-secret");process.stderr.write("synthetic-secret");process.exit(3);'
try { Invoke-Vercel @('--version'); throw 'Expected CLI failure' }
catch { Check (!$_.Exception.Message.Contains('synthetic-secret')) 'CLI diagnostics must redact all raw output.' }

$script:ApiCalls = [Collections.Generic.List[object]]::new()
function Invoke-VercelApi([string]$Path, [string]$Method = 'GET', $Body = $null) {
    $script:ApiCalls.Add(@{ path = $Path; method = $Method; body = $Body })
    if ($Path -like '/v13/deployments/*') { return $script:Deployment }
    if ($Path -like '/v6/deployments?*') { return @{ deployments = @(@{ uid = 'old-without-meta' }, @{ uid = 'old-other-meta'; meta = @{} }, @{ uid = $script:Deployment.id; meta = $script:Deployment.meta }) } }
    if ($Path -like '/v10/projects/*/env') { return @{ envs = @() } }
    return @{}
}
$script:Snapshot = @{ backend = @{ envs = @(); settings = $script:Projects.backend.settings.Clone() };
                       frontend = @{ envs = @(); settings = $script:Projects.frontend.settings.Clone() } }
$script:State = @{ planHash = 'synthetic-plan'; env = @{}; deployments = @{} }
$script:Snapshot.backend.envs = @(@{ id = 'secret_original'; key = 'BACKEND_API_SECRET'; type = 'sensitive'; target = @('preview'); gitBranch = $null })
Set-PreviewVariable 'backend' 'BACKEND_API_SECRET' ('x' * 64) $true
Check ($script:ApiCalls.Count -eq 0) 'Existing write-only secrets must remain untouched.'
Set-PreviewVariable 'frontend' 'BACKEND_API_SECRET' ('x' * 64) $true
Check ($script:ApiCalls.Count -eq 1 -and $script:ApiCalls[0].method -eq 'POST') 'Missing secret created once in Preview.'
Check (($script:ApiCalls[0].body.target -join ',') -eq 'preview') 'Never use Production environment target.'
$script:Snapshot.frontend.envs = @(@{ id = 'secret_created'; key = 'BACKEND_API_SECRET'; target = @('preview'); gitBranch = $null })
Set-PreviewVariable 'frontend' 'BACKEND_API_SECRET' ('x' * 64) $true
Check ($script:ApiCalls.Count -eq 1) 'Repeated secret synchronisation is idempotent.'
$script:Snapshot.frontend.envs += @{ id = 'bad_scope'; key = 'BACKEND_API_URL'; target = @('production', 'preview'); gitBranch = $null }
Rejects { Set-PreviewVariable 'frontend' 'BACKEND_API_URL' 'https://example.vercel.app' $false }
$plan = New-DeploymentPlan $script:Snapshot
$plan.changes.frontend.settings.framework = @{ before = 'fastapi'; after = 'nextjs' }
$script:Snapshot.frontend.settings.framework = 'unreviewed'
Rejects { Set-ProjectConfiguration 'frontend' $plan -ValidateOnly }
Check ($script:ApiCalls.Count -eq 1) 'Drift rejected before mutation.'
$script:Snapshot.frontend.settings.framework = 'fastapi'
Set-ProjectConfiguration 'frontend' $plan -ValidateOnly
Check ($script:ApiCalls.Count -eq 1) 'Validation-only settings checks never mutate.'

$frontContext = New-ProjectContext 'frontend'
$backContext = New-ProjectContext 'backend'
Check (Test-Path "$frontContext/web/package.json") 'Frontend context contains web root.'
Check (!(Test-Path "$frontContext/api/index.py") -and !(Test-Path "$frontContext/vercel.json")) 'Frontend context excludes backend configuration.'
Check (Test-Path "$backContext/api/index.py") 'Backend context retains root FastAPI.'
$frontLink = Get-Content "$frontContext/.vercel/project.json" -Raw | ConvertFrom-Json
$backLink = Get-Content "$backContext/.vercel/project.json" -Raw | ConvertFrom-Json
Check ($frontLink.projectId -ne $backLink.projectId) 'Separate project links.'
Set-Content -LiteralPath "$frontContext/web/unreviewed.txt" -Value 'unexpected source'
Rejects { New-ProjectContext 'frontend' }
Remove-Item -LiteralPath "$frontContext/web/unreviewed.txt"
$script:State.deployments.backend = @{ pending = $true }
Rejects { Publish-Preview 'backend' '' }
Check ($script:ApiCalls.Count -eq 1) 'Uncertain launch never creates a duplicate deployment.'

$script:DeployCalls = [Collections.Generic.List[object]]::new()
$script:Deployment = @{ projectId = $script:Projects.backend.id; ownerId = $script:Projects.teamId;
    id = 'dpl_SyntheticBackend'; createdAt = 100; target = $null; readyState = 'READY'; url = 'synthetic-backend.vercel.app';
    meta = @{ interviewiqRun = $script:State.planHash; interviewiqRole = 'backend' };
    projectSettings = @{ framework = 'fastapi' }; regions = @('fra1') }
Assert-PreviewDeployment $script:Deployment 'backend'
Check $true 'Ownership validated against the real API ownerId field.'
$script:Deployment.target = 'production'
Rejects { Assert-PreviewDeployment $script:Deployment 'backend' }
$script:Deployment.target = $null
$script:Deployment.projectId = $script:Projects.frontend.id
Rejects { Assert-PreviewDeployment $script:Deployment 'backend' }
$script:Deployment.projectId = $script:Projects.backend.id
$resumed = Publish-Preview 'backend' 'dpl_SyntheticBackend'
Check ($resumed -eq 'https://synthetic-backend.vercel.app') 'Pending launch can safely resume an identified Preview.'
function Invoke-Vercel($Arguments, $InputJson = '', $ProjectId = '', $Timeout = 60) {
    $script:DeployCalls.Add(@{ arguments = $Arguments; projectId = $ProjectId })
    return 'https://synthetic-front.vercel.app'
}
$script:Deployment.projectId = $script:Projects.frontend.id
$script:Deployment.id = 'dpl_SyntheticFrontend'
$script:Deployment.url = 'synthetic-front.vercel.app'
$script:Deployment.meta.interviewiqRole = 'frontend'
$script:Deployment.projectSettings = @{ framework = 'nextjs'; nodeVersion = '24.x' }
$published = Publish-Preview 'frontend' ''
Check ($published -eq 'https://synthetic-front.vercel.app') 'Preview URL captured from the isolated frontend deployment.'
Check ($script:DeployCalls.Count -eq 1 -and $script:DeployCalls[0].projectId -eq $script:Projects.frontend.id) 'Correct project passed to deployment transport.'
$arguments = $script:DeployCalls[0].arguments
Check ('--environment=preview' -in $arguments -and '--prod' -notin $arguments -and '--force' -notin $arguments) 'Explicit Preview; no Production promotion or forced deployment.'
Check ($arguments[$arguments.IndexOf('--cwd') + 1] -eq $frontContext) 'Frontend CLI runs from its monorepo context root, avoiding doubled web paths.'
Check ($arguments[$arguments.IndexOf('--local-config') + 1] -eq "$frontContext/web/vercel.json") 'Explicit frontend configuration prevents root backend overrides.'
$null = Publish-Preview 'frontend' ''
Check ($script:DeployCalls.Count -eq 1) 'Completed receipt is idempotent and launches no duplicate.'

$plain = @{ BACKEND_API_SECRET = 'a' * 64; BACKEND_VISITOR_SIGNING_KEY = 'b' * 64;
    UPSTASH_REDIS_REST_URL = 'https://synthetic.upstash.io'; UPSTASH_REDIS_REST_TOKEN = 'synthetic-redis';
    BACKEND_PROTECTION_BYPASS_SECRET = 'synthetic-backend-bypass'; FRONTEND_PROTECTION_BYPASS_SECRET = 'synthetic-front-bypass' }
if ($IsWindows) {
    $protected = @{}
    foreach ($key in $plain.Keys) { $protected[$key] = ConvertTo-SecureString $plain[$key] -AsPlainText -Force }
    $secretFile = "$Work/inputs.clixml"
    $protected | Export-Clixml -LiteralPath $secretFile
    $read = Read-SecretInputs $secretFile
    Check ($read.BACKEND_API_SECRET -ceq $plain.BACKEND_API_SECRET) 'DPAPI original secret round-trip.'
    Check (!(Get-Content $secretFile -Raw).Contains($plain.UPSTASH_REDIS_REST_TOKEN)) 'No plaintext persisted secret.'
    $script:Snapshot.frontend.envs = @()
    $script:Snapshot.backend.envs = @(@{ id = 'signing'; key = 'BACKEND_VISITOR_SIGNING_KEY'; target = @('preview'); gitBranch = $null })
    $script:ApiCalls.Clear()
    Invoke-ApprovedSigningRotation $secretFile
    $rotated = Read-SecretInputs $secretFile
    Check ($rotated.BACKEND_VISITOR_SIGNING_KEY -cmatch '^[A-F0-9]{64}$') 'Signing rotation uses 32 random bytes.'
    Check ($rotated.BACKEND_VISITOR_SIGNING_KEY -cne $plain.BACKEND_VISITOR_SIGNING_KEY) 'Signing value changed.'
    foreach ($key in $plain.Keys) {
        if ($key -ne 'BACKEND_VISITOR_SIGNING_KEY') { Check ($rotated[$key] -ceq $plain[$key]) 'Unrelated credential preserved.' }
    }
    Check ($script:ApiCalls.Count -eq 2) 'Exactly two scoped signing changes.'
    Check ($script:ApiCalls[0].method -eq 'PATCH' -and $script:ApiCalls[1].method -eq 'POST') 'Existing signing updated; missing signing added.'
    Check ($script:ApiCalls[0].body.value -ceq $script:ApiCalls[1].body.value) 'Identical signing value synchronised.'
    Check (!(Get-Content $script:StateFile -Raw).Contains($rotated.BACKEND_VISITOR_SIGNING_KEY)) 'Receipt contains no secret or fingerprint.'
    $beforeRotation = (Get-FileHash $secretFile).Hash
    Invoke-ApprovedSigningRotation $secretFile
    Check ($script:ApiCalls.Count -eq 2 -and (Get-FileHash $secretFile).Hash -ceq $beforeRotation) 'Completed rotation does not regenerate or resend.'
    $script:State.rotation['rotation-backend'] = 'pending'
    Rejects { Invoke-ApprovedSigningRotation $secretFile }
    Check ($script:ApiCalls.Count -eq 2) 'Uncertain rotation never retries a write.'
    $protected.BACKEND_VISITOR_SIGNING_KEY = $protected.BACKEND_API_SECRET
    $protected | Export-Clixml -LiteralPath $secretFile
    Rejects { Read-SecretInputs $secretFile }
}
$token = New-VisitorToken $plain.BACKEND_VISITOR_SIGNING_KEY
Check ($token -match '^v1\.\d{10}\.[0-9a-f]{64}\.[0-9a-f]{64}$') 'Python-compatible visitor token structure.'
Set-Content "$Work/visitor.txt" $token
$script:HttpCalls = [Collections.Generic.List[string]]::new()
function Invoke-PrivateCheck($Origin, $Path, $Method, $Headers, $Body = '') {
    $script:HttpCalls.Add("$Method $Path")
    if ($Path -eq '/') { return @{ StatusCode = 200; Headers = @{ 'Content-Type' = 'text/html' }; Content = '<html>InterviewIQ</html>' } }
    if ($Path -eq '/api/health') { return @{ StatusCode = 200; Content = '{"status":"ok"}' } }
    if (!$Headers.ContainsKey('Authorization') -and !$Headers.ContainsKey('Origin')) { return @{ StatusCode = 401; Content = '{"error":{"code":"unauthorised"}}' } }
    return @{ StatusCode = 200; Content = '{"mock_mode":false,"allow_api_key":true,"api_key_required":true,"providers":[{}]}';
        Headers = @{ 'Set-Cookie' = 'interviewiq_visitor=opaque; HttpOnly; Secure; SameSite=Strict' } }
}
Test-BackendPreview 'https://backend.vercel.app' $plain
Test-FrontendPreview 'https://frontend.vercel.app' $plain
Check ($script:HttpCalls.Count -eq 5) 'Bounded metadata-only post-deployment checks.'
Check (@($script:HttpCalls | Where-Object { $_ -match 'question|evaluate|example-answer|context' }).Count -eq 0) 'Verification invokes no AI providers.'
Rejects { Test-Catalogue ('{"leak":"' + $plain.UPSTASH_REDIS_REST_TOKEN + '"}') $plain }
Write-Host "Verified $script:Checks deployment-script assertions."
