param([string]$Root, [string]$Work, [switch]$DirtySource)
$ErrorActionPreference = 'Stop'
Set-StrictMode -Version 3
$script:Root = $Root
$script:StateRoot = $Work
$script:StateFile = "$Work/receipt.json"
$script:ApplyAllowed = $false
foreach ($helper in @('transport', 'preflight', 'secrets', 'deployment', 'frontend_recovery')) { . "$Root/scripts/vercel/$helper.ps1" }
$script:Projects = Get-Content "$Root/scripts/vercel/projects.json" -Raw | ConvertFrom-Json -AsHashtable
$script:Checks = 0
function Check([bool]$Condition, [string]$Message) { if (!$Condition) { throw $Message }; $script:Checks++ }
function Rejects([scriptblock]$Operation) {
    $rejected = $false
    try { & $Operation } catch { $rejected = $true }
    Check $rejected 'Expected fail-closed rejection.'
}
foreach ($file in @("$Root/scripts/recover-vercel-frontend.ps1", "$Root/scripts/vercel/frontend_recovery.ps1")) {
    $tokens = $null; $errors = $null
    $null = [Management.Automation.Language.Parser]::ParseFile($file, [ref]$tokens, [ref]$errors)
    Check ($errors.Count -eq 0) 'Recovery PowerShell syntax.'
}
# A synthetic repository makes committed and patched source independent of this checkout.
$script:Root = "$Work/source-fixture"
New-Item -ItemType Directory -Path "$script:Root/web/lib", "$script:Root/api" -Force | Out-Null
Set-Content "$script:Root/web/lib/proxy.ts" 'export const fixture = "committed";'
Set-Content "$script:Root/web/.env.example" 'BACKEND_PROTECTION_BYPASS_SECRET='
Set-Content "$script:Root/web/vercel.json" '{"framework":"nextjs"}'
Set-Content "$script:Root/api/index.py" '# Synthetic backend must not enter frontend archive.'
& git -C $script:Root init --quiet
if ($LASTEXITCODE -ne 0) { throw 'Fixture Git initialisation failed.' }
& git -C $script:Root add --all
if ($LASTEXITCODE -ne 0) { throw 'Fixture Git staging failed.' }
& git -C $script:Root -c user.name=Fixture -c user.email=fixture@example.invalid -c commit.gpgsign=false -c "core.hooksPath=$Work/no-hooks" commit --quiet -m fixture
if ($LASTEXITCODE -ne 0) { throw 'Fixture Git snapshot failed.' }
if ($DirtySource) { Set-Content "$script:Root/web/lib/proxy.ts" 'export const fixture = "reviewed patch";' }
$source = New-FrontendRecoveryContext
$plan = @{ source = $source; sourceHash = Get-Digest ($source.manifest | ConvertTo-Json -Depth 5 -Compress) }
Assert-FrontendRecoveryContext $plan
Check (($source.changedFiles -contains 'web/lib/proxy.ts') -eq [bool]$DirtySource) 'Committed source and reviewed patches both have correct manifests.'
Check (!(Test-Path "$Work/frontend/api") -and !(Test-Path "$Work/frontend/web/.env.local")) 'Only frontend source; no local secrets.'
$proxy = "$Work/frontend/web/lib/proxy.ts"
$original = Get-Content $proxy -Raw
Add-Content $proxy 'unreviewed'
Rejects { Assert-FrontendRecoveryContext $plan }
[IO.File]::WriteAllText($proxy, $original.TrimEnd("`r", "`n") + "`n")
# Restore the exact reviewed bytes after the deliberate tamper.
Copy-Item -LiteralPath "$script:Root/web/lib/proxy.ts" -Destination $proxy -Force
Set-Content "$Work/frontend/web/.env.local" 'synthetic-only'
if ($IsWindows) { [IO.File]::SetAttributes("$Work/frontend/web/.env.local", [IO.FileAttributes]::Hidden) }
Rejects { Assert-FrontendRecoveryContext $plan }
Remove-Item -LiteralPath "$Work/frontend/web/.env.local" -Force
Assert-FrontendRecoveryContext $plan
$script:State = @{ planHash = 'reviewed-run'; deployments = @{}; env = @{} }
$script:Snapshot = @{ frontend = @{ envs = @() } }
$script:Calls = [Collections.Generic.List[object]]::new()
$script:DeployCalls = [Collections.Generic.List[object]]::new()
$script:Deployment = @{ id = 'dpl_CorrectedFrontend'; projectId = $script:Projects.frontend.id;
    ownerId = $script:Projects.teamId; target = $null; readyState = 'READY'; url = 'corrected.vercel.app';
    meta = @{ interviewiqRun = 'reviewed-run'; interviewiqRole = 'frontend' };
    projectSettings = @{ framework = 'nextjs'; nodeVersion = '24.x' }; regions = @('fra1') }
function Invoke-VercelApi([string]$Path, [string]$Method = 'GET', $Body = $null) {
    $script:Calls.Add(@{ path = $Path; method = $Method; body = $Body })
    if ($Path -like '/v6/deployments?*') { return @{ deployments = @(@{ uid = 'old' }, @{ uid = $script:Deployment.id; meta = $script:Deployment.meta }) } }
    if ($Path -like '/v13/deployments/*') { return $script:Deployment }
    return @{}
}
function Invoke-Vercel($Arguments, $InputJson = '', $ProjectId = '', $Timeout = 60) {
    $script:DeployCalls.Add(@{ arguments = $Arguments; projectId = $ProjectId })
    return 'CLI output is not a bare URL'
}
$inputs = @{ BACKEND_PROTECTION_BYPASS_SECRET = 'synthetic-backend-bypass'; FRONTEND_PROTECTION_BYPASS_SECRET = 'synthetic-frontend-bypass' }
Rejects { Sync-FrontendRecoveryBypass $inputs }
Rejects { Publish-FrontendRecovery $plan '' }
Check ($script:Calls.Count -eq 0 -and $script:DeployCalls.Count -eq 0) 'Read-only operations never mutate.'
$script:ApplyAllowed = $true
Sync-FrontendRecoveryBypass $inputs
Check ($script:Calls.Count -eq 1) 'Exactly one environment creation.'
$call = $script:Calls[0]
Check ($call.path -eq "/v10/projects/$($script:Projects.frontend.id)/env" -and $call.method -eq 'POST') 'Frontend-only environment mutation.'
Check ($call.body.key -eq 'BACKEND_PROTECTION_BYPASS_SECRET' -and ($call.body.target -join ',') -eq 'preview' -and $call.body.type -eq 'sensitive') 'Dedicated sensitive Preview key only.'
Check ($call.body.value -ceq $inputs.BACKEND_PROTECTION_BYPASS_SECRET) 'Reuse backend token; frontend own credential stays separate.'
Check (!(Get-Content $script:StateFile -Raw).Contains($inputs.BACKEND_PROTECTION_BYPASS_SECRET)) 'No credential in receipt.'
$script:Snapshot.frontend.envs = @(@{ key = 'BACKEND_PROTECTION_BYPASS_SECRET'; target = @('preview') })
Sync-FrontendRecoveryBypass $inputs
Check ($script:Calls.Count -eq 1) 'Completed secret creation is not repeated.'
$script:State.env.dedicatedBackendBypass = 'pending'
Rejects { Sync-FrontendRecoveryBypass $inputs }
$script:State.env.dedicatedBackendBypass = 'complete'
$url = Publish-FrontendRecovery $plan ''
Check ($url -eq 'https://corrected.vercel.app') 'Correct deployment recovered from unique metadata.'
Check ($script:DeployCalls.Count -eq 1 -and $script:DeployCalls[0].projectId -eq $script:Projects.frontend.id) 'Exactly one frontend deployment; no backend deployment.'
$argsUsed = $script:DeployCalls[0].arguments
Check ('--environment=preview' -in $argsUsed -and '--prod' -notin $argsUsed -and '--force' -notin $argsUsed) 'Protected Preview target; no promotion.'
Check ($argsUsed[$argsUsed.IndexOf('--cwd') + 1] -eq "$Work/frontend") 'Monorepo context preserves web root.'
$null = Publish-FrontendRecovery $plan ''
Check ($script:DeployCalls.Count -eq 1) 'Saved deployment is reused.'
$script:State.deployments.frontend = @{ pending = $true }
Rejects { Publish-FrontendRecovery $plan '' }
Check ($script:DeployCalls.Count -eq 1) 'Uncertain launch cannot redeploy.'
$script:Deployment.target = 'production'
Rejects { Publish-FrontendRecovery $plan 'dpl_CorrectedFrontend' }
Check ($script:DeployCalls.Count -eq 1) 'Production identity rejected.'
if ($IsWindows) {
    $legacy = @{ BACKEND_API_SECRET = 'a' * 64; BACKEND_VISITOR_SIGNING_KEY = 'b' * 64;
        UPSTASH_REDIS_REST_URL = 'https://synthetic.upstash.io'; UPSTASH_REDIS_REST_TOKEN = 'redis-canary';
        VERCEL_AUTOMATION_BYPASS_SECRET = 'legacy-backend-canary'; FRONTEND_PROTECTION_BYPASS_SECRET = 'frontend-canary' }
    $stored = @{}
    foreach ($name in $legacy.Keys) { $stored[$name] = ConvertTo-SecureString $legacy[$name] -AsPlainText -Force }
    $stored | Export-Clixml "$Work/legacy.clixml"
    $before = (Get-FileHash "$Work/legacy.clixml").Hash
    $read = Read-SecretInputs "$Work/legacy.clixml"
    Check ($read.BACKEND_PROTECTION_BYPASS_SECRET -ceq $legacy.VERCEL_AUTOMATION_BYPASS_SECRET) 'Legacy DPAPI backend label safely mapped.'
    Check ($read.FRONTEND_PROTECTION_BYPASS_SECRET -cne $read.BACKEND_PROTECTION_BYPASS_SECRET) 'Frontend automation stays separate.'
    Check ((Get-FileHash "$Work/legacy.clixml").Hash -ceq $before) 'Original DPAPI file is not rewritten.'
    $read.Clear()
}
Write-Host "Verified $script:Checks frontend-only recovery assertions."
