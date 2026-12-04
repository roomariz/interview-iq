function Get-ReleaseSnapshot {
    $snapshot = Get-ProjectSnapshot
    foreach ($role in @('backend', 'frontend')) {
        if (@($snapshot[$role].envs | Where-Object { 'production' -in $_.target }).Count) {
            throw '[Blocked] Existing Production variables require a new review; nothing will be overwritten.'
        }
        $domains = Invoke-VercelApi "/v9/projects/$($script:Projects[$role].id)/domains"
        $expected = if ($role -eq 'backend') { 'interviewiq-api.vercel.app' } else { 'interviewiq-lemon.vercel.app' }
        if ($domains.domains.Count -ne 1 -or $domains.domains[0].name -cne $expected -or
            !$domains.domains[0].verified -or $domains.domains[0].redirect) { throw '[Blocked] Production domain drift.' }
        $snapshot[$role].domain = $expected
    }
    return $snapshot
}

function Get-ReleaseEvidence {
    $paths = @('.verification-local/frontend-bypass-recovery/result.json',
        '.verification-local/frontend-bypass-recovery/plan.json',
        '.verification-local/frontend-bypass-recovery/frontend-catalogue.json',
        '.verification-local/frontend-bypass-recovery/frontend-browser.json',
        '.verification-local/preview-completion/run/backend-controls.json')
    $result = [ordered]@{}
    foreach ($path in $paths) { $result[$path] = (Get-FileHash -LiteralPath "$script:Root/$path").Hash }
    $accepted = Get-Content "$script:Root/$($paths[0])" -Raw | ConvertFrom-Json -AsHashtable
    if (!$accepted.passed -or $accepted.backendId -ne 'dpl_ExwfmpBsD7b4hwP5t6g6WXDmZXA5' -or
        $accepted.frontendId -ne 'dpl_AJ4HkxZGADrtDTJ5JzZXgWmY35Xj') { throw '[Blocked] Accepted Preview evidence missing.' }
    $preview = Get-Content "$script:Root/$($paths[1])" -Raw | ConvertFrom-Json -AsHashtable
    foreach ($file in $preview.source.manifest) {
        if ($file.path -match '^web/(app/|components/|lib/|package(-lock)?\.json$|next.config.ts$|vercel.json$)') {
            if ((Get-FileHash -LiteralPath "$script:Root/$($file.path)").Hash -cne $file.hash) {
                throw '[Blocked] Frontend application differs from accepted Preview.'
            }
        }
    }
    & git -C $script:Root diff --quiet $preview.source.baseCommit HEAD -- api config interview_app_backend shared vercel.json pyproject.toml requirements-backend.txt
    if ($LASTEXITCODE -ne 0) { throw '[Blocked] Backend application differs from accepted Preview.' }
    $dirty = @(& git -C $script:Root status --porcelain -- api config interview_app_backend shared web vercel.json pyproject.toml requirements-backend.txt)
    if ($LASTEXITCODE -ne 0 -or $dirty.Count) { throw '[Blocked] Release application source must match committed HEAD.' }
    return $result
}

function Get-ProductionConfig([string]$Role, [string]$BackendOrigin = '') {
    if ($Role -eq 'backend') {
        return [ordered]@{ APP_ENV = 'production'; BACKEND_ALLOW_SESSION_API_KEYS = 'true';
            BACKEND_RATE_BACKEND = 'redis'; BACKEND_RATE_NAMESPACE = 'interviewiq-personal-production';
            BACKEND_RATE_LIMIT = '30'; BACKEND_VISITOR_RATE_LIMIT = '10'; BACKEND_VISITOR_DAILY_LIMIT = '100';
            BACKEND_GLOBAL_DAILY_LIMIT = '1000'; BACKEND_INGRESS_RATE_LIMIT = '300'; BACKEND_MAX_CONCURRENT = '4';
            BACKEND_REQUEST_DEADLINE = '150'; LLM_TIMEOUT = '60'; LLM_PROVIDER = 'open-router' }
    }
    return [ordered]@{ BACKEND_ALLOW_SESSION_API_KEYS = 'true'; BACKEND_API_URL = $BackendOrigin;
        BACKEND_TRUSTED_ORIGIN = $BackendOrigin }
}

function Set-ReleaseProtection([string]$Role, [string]$Protection) {
    $script:State.operation = "protection/$Role/$Protection"
    Save-Json $script:State $script:StateFile
    $null = Invoke-VercelApi "/v9/projects/$($script:Projects[$Role].id)" 'PATCH' @{ ssoProtection = @{ deploymentType = $Protection } }
    $p = Invoke-VercelApi "/v9/projects/$($script:Projects[$Role].id)"
    if ($p.ssoProtection.deploymentType -cne $Protection) { throw '[Blocked] Protection update not confirmed.' }
}

function Add-ProductionVariables([string]$Role, $Inputs, [string]$BackendOrigin = '') {
    $variables = Get-ProductionConfig $Role $BackendOrigin
    $keys = if ($Role -eq 'backend') { @('BACKEND_API_SECRET', 'BACKEND_VISITOR_SIGNING_KEY', 'UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN') }
            else { @('BACKEND_API_SECRET', 'BACKEND_VISITOR_SIGNING_KEY', 'BACKEND_PROTECTION_BYPASS_SECRET') }
    foreach ($key in $keys) { $variables[$key] = $Inputs[$key] }
    foreach ($key in $variables.Keys) {
        $script:State.operation = "create-production-variable/$Role/$key"
        Save-Json $script:State $script:StateFile
        $null = Invoke-VercelApi "/v10/projects/$($script:Projects[$Role].id)/env" 'POST' @{
            key = $key; value = $variables[$key]; type = $(if ($key -in $keys) { 'sensitive' } else { 'encrypted' }); target = @('production') }
        $script:State.variables += "$Role/$key"
        Save-Json $script:State $script:StateFile
    }
}

function Publish-ProductionCandidate([string]$Role) {
    $context = New-ProjectContext $Role
    $config = if ($Role -eq 'frontend') { "$context/web/vercel.json" } else { "$context/vercel.json" }
    $script:State.operation = "deploy/$Role/uncertain-until-receipt"
    Save-Json $script:State $script:StateFile
    $null = Invoke-Vercel @('deploy', '--cwd', $context, '--local-config', $config, '--prod', '--skip-domain',
        '--scope', 'roomas-projects', '--yes', '--meta', "interviewiqRun=$($script:State.planHash)",
        '--meta', "interviewiqRole=$Role") '' $script:Projects[$Role].id 900
    $list = Invoke-VercelApi "/v6/deployments?projectId=$($script:Projects[$Role].id)&limit=10"
    $matches = @($list.deployments | Where-Object { $_['meta'] -and
        $_['meta']['interviewiqRun'] -eq $script:State.planHash -and $_['meta']['interviewiqRole'] -eq $Role })
    if ($matches.Count -ne 1) { throw '[Blocked] Uncertain deployment; inspect run metadata, never redeploy automatically.' }
    $d = Invoke-VercelApi "/v13/deployments/$($matches[0].uid)"
    if ($d.projectId -cne $script:Projects[$Role].id -or $d.ownerId -cne $script:Projects.teamId -or
        $d.target -cne 'production' -or $d.readyState -cne 'READY' -or ($d.regions -join ',') -cne 'fra1' -or
        $d.projectSettings.framework -cne $script:Projects[$Role].settings.framework -or
        $d.url -notmatch '^[a-zA-Z0-9-]+\.vercel\.app$') { throw '[Blocked] Candidate identity/runtime/region mismatch.' }
    if ($Role -eq 'frontend' -and $d.projectSettings.nodeVersion -ne '24.x') { throw '[Blocked] Node runtime mismatch.' }
    $script:State.deployments[$Role] = @{ id = $d.id; origin = "https://$($d.url)" }
    Save-Json $script:State $script:StateFile
    return "https://$($d.url)"
}

function Assert-ProtectedOrigin([string]$Origin) {
    foreach ($path in @('/api/health', '/docs', '/redoc', '/openapi.json')) {
        $r = Invoke-PrivateCheck $Origin $path 'GET' @{}
        if ($r.StatusCode -notin @(401, 403) -and !($r.StatusCode -eq 302 -and
            ($r.Headers['Location'] -join '') -match '^https://vercel.com/')) { throw '[Blocked] Backend URL is publicly accessible.' }
    }
}

function Test-PublicFrontend([string]$Origin, $Inputs) {
    $page = Invoke-PrivateCheck $Origin '/' 'GET' @{}
    if ($page.StatusCode -ne 200 -or ($page.Headers['Content-Type'] -join '') -notmatch 'text/html' -or
        $page.Content -notmatch 'InterviewIQ') { throw '[Blocked] Anonymous frontend HTML failed.' }
    foreach ($value in $Inputs.Values) { if ($page.Content.Contains($value)) { throw '[Blocked] HTML privacy failed.' } }
    $catalogue = Invoke-PrivateCheck $Origin '/api/interview/providers' 'POST' @{ Origin = $Origin } '{}'
    if ($catalogue.StatusCode -ne 200) { throw '[Blocked] Anonymous same-origin catalogue failed.' }
    Test-Catalogue $catalogue.Content $Inputs
    $cookie = $catalogue.Headers['Set-Cookie'] -join ';'
    if ($cookie -notmatch 'HttpOnly' -or $cookie -notmatch 'Secure' -or $cookie -notmatch 'SameSite=Strict') {
        throw '[Blocked] Public visitor cookie attributes failed.'
    }
    foreach ($path in @('/docs', '/redoc', '/openapi.json', '/api/health')) {
        $r = Invoke-PrivateCheck $Origin $path 'GET' @{}
        if ($r.StatusCode -ne 404) { throw '[Blocked] Retired backend endpoint remains on frontend.' }
    }
}
