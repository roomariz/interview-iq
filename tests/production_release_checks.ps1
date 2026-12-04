param([string]$Root, [string]$Work)
$ErrorActionPreference = 'Stop'
Set-StrictMode -Version 3
$script:Root = $Root
$script:StateRoot = $Work
$script:StateFile = "$Work/receipt.json"
$script:Projects = Get-Content "$Root/scripts/vercel/projects.json" -Raw | ConvertFrom-Json -AsHashtable
. "$Root/scripts/vercel/transport.ps1"
. "$Root/scripts/vercel/verify.ps1"
. "$Root/scripts/vercel/production.ps1"
function Require($Condition, $Message) { if (!$Condition) { throw $Message } }
function Rejects([scriptblock]$Action) { try { & $Action } catch { return }; throw 'Expected fail-closed rejection' }
$script:Calls = @()
$script:State = @{ operation = ''; variables = @(); deployments = @{}; planHash = 'synthetic-plan' }
$script:ProductionExists = $false
function Get-ProjectSnapshot {
    $s = @{}
    foreach ($role in @('backend', 'frontend')) {
        $s[$role] = @{ envs = @(); productionId = "dpl_$role" }
    }
    if ($script:ProductionExists) { $s.backend.envs = @(@{key='BACKEND_API_SECRET';target=@('production')}) }
    return $s
}
function Invoke-VercelApi($Path, $Method = 'GET', $Body = $null) {
    $script:Calls += @{ path = $Path; method = $Method; body = $Body }
    if ($Method -ne 'GET') { return @{} }
    $name = if ($Path.Contains($script:Projects.backend.id)) { 'interviewiq-api.vercel.app' } else { 'interviewiq-lemon.vercel.app' }
    return @{ domains = @(@{ name = $name; verified = $true; redirect = $null }) }
}
$null = Get-ReleaseSnapshot
Require ($script:Calls.Count -eq 2) 'Read-only snapshot has unexpected operations'
Require (@($script:Calls | Where-Object method -ne 'GET').Count -eq 0) 'Planning mutated remote state'
$script:ProductionExists = $true
Rejects { Get-ReleaseSnapshot }
$script:Calls = @()
$inputs = @{ BACKEND_API_SECRET = ('a' * 64); BACKEND_VISITOR_SIGNING_KEY = ('b' * 64);
    UPSTASH_REDIS_REST_URL = 'https://synthetic.upstash.io'; UPSTASH_REDIS_REST_TOKEN = 'redis-private';
    BACKEND_PROTECTION_BYPASS_SECRET = 'backend-private'; FRONTEND_PROTECTION_BYPASS_SECRET = 'frontend-private' }
Add-ProductionVariables 'backend' $inputs
Add-ProductionVariables 'frontend' $inputs 'https://synthetic-backend.vercel.app'
Require ($script:Calls.Count -eq 23) 'Unexpected minimum variable count'
foreach ($call in $script:Calls) {
    Require ($call.method -eq 'POST' -and ($call.body.target -join ',') -ceq 'production') 'Variable escaped Production-only create scope'
    Require ($call.body.key -notmatch '^(NEXT_PUBLIC_|OPENROUTER_|GOOGLE_|XAI_|OLLAMA_)') 'Provider/public credential configured'
}
$frontend = @($script:Calls | Where-Object { $_.path.Contains($script:Projects.frontend.id) })
Require (@($frontend | Where-Object { $_.body.key -eq 'VERCEL_AUTOMATION_BYPASS_SECRET' }).Count -eq 0) 'System bypass collision'
Require (($frontend | Where-Object { $_.body.key -eq 'BACKEND_PROTECTION_BYPASS_SECRET' }).body.value -ceq 'backend-private') 'Wrong backend bypass'
$receipt = Get-Content $script:StateFile -Raw
foreach ($value in $inputs.Values) { Require (!$receipt.Contains($value)) 'Secret in receipt' }
$script:Http = @()
$script:Public = $false
function Invoke-PrivateCheck($Origin, $Path, $Method, $Headers, $Body = '') {
    $script:Http += @{ origin = $Origin; path = $Path; method = $Method; headers = $Headers }
    if (!$script:Public) { return @{ StatusCode = 302; Headers = @{Location=@('https://vercel.com/sso-api')}; Content = '' } }
    if ($Path -eq '/') { return @{StatusCode=200;Headers=@{'Content-Type'=@('text/html')};Content='<html>InterviewIQ</html>'} }
    if ($Path -eq '/api/interview/providers') { return @{StatusCode=200;Headers=@{'Set-Cookie'=@('visitor=opaque; Secure; HttpOnly; SameSite=Strict')};
        Content='{"mock_mode":false,"allow_api_key":true,"api_key_required":true,"providers":["google"]}'} }
    return @{StatusCode=404;Headers=@{};Content=''}
}
Assert-ProtectedOrigin 'https://synthetic-backend.vercel.app'
Require ($script:Http.Count -eq 4) 'Missing documentation exposure gates'
$script:Public = $true
Rejects { Assert-ProtectedOrigin 'https://synthetic-backend.vercel.app' }
$script:Http = @()
Test-PublicFrontend 'https://synthetic-frontend.vercel.app' $inputs
Require ($script:Http.Count -eq 6) 'Missing public access/retired endpoint gates'
Require (@($script:Http | Where-Object { $_.headers.ContainsKey('x-vercel-protection-bypass') -or $_.headers.ContainsKey('Authorization') }).Count -eq 0) 'Public smoke used credentials'
$script:Public = $false
Rejects { Test-PublicFrontend 'https://synthetic-frontend.vercel.app' $inputs }
function New-ProjectContext($Role) { return $Work }
$script:DeployCalls = @()
function Invoke-Vercel($Arguments, $InputJson = '', $ProjectId = '', $Timeout = 60) {
    $script:DeployCalls += @{ arguments = $Arguments; projectId = $ProjectId }
}
function Invoke-VercelApi($Path, $Method = 'GET', $Body = $null) { return @{deployments=@()} }
Rejects { Publish-ProductionCandidate 'backend' }
Require ($script:DeployCalls.Count -eq 1) 'Uncertain launch was retried'
$argsUsed = $script:DeployCalls[0].arguments
Require ('--prod' -in $argsUsed -and '--skip-domain' -in $argsUsed) 'Launch can assign live domains'
Require ($script:DeployCalls[0].projectId -ceq $script:Projects.backend.id) 'Wrong deployment project'
Require ((Get-Content $script:StateFile -Raw) -match 'uncertain-until-receipt') 'Uncertain launch lacks durable receipt'
Write-Host 'PASS: Production scope, existing-variable refusal, privacy, backend exposure and anonymous-access gates'
