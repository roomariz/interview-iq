function Test-LocalConfiguration {
    $node = (& node --version).Trim()
    if ($LASTEXITCODE -ne 0 -or $node -notmatch '^v24\.') { throw '[Blocked] Node.js 24.x is required for this workflow.' }
    $backend = Get-Content "$script:Root/vercel.json" -Raw | ConvertFrom-Json -AsHashtable
    $front = Get-Content "$script:Root/web/vercel.json" -Raw | ConvertFrom-Json -AsHashtable
    $package = Get-Content "$script:Root/web/package.json" -Raw | ConvertFrom-Json -AsHashtable
    $lock = Get-Content "$script:Root/web/package-lock.json" -Raw | ConvertFrom-Json -AsHashtable
    if ($backend.framework -ne 'fastapi' -or $front.framework -ne 'nextjs' -or
        !$backend.fluid -or !$front.fluid -or $front.installCommand -ne 'npm ci' -or $front.buildCommand -ne 'npm run build' -or
        $backend.functions['api/index.py'].maxDuration -ne 300 -or
        ($backend.regions -join ',') -ne 'fra1' -or ($front.regions -join ',') -ne 'fra1' -or
        $backend.git.deploymentEnabled -ne $false -or $front.git.deploymentEnabled -ne $false -or
        $package.engines.node -ne '24.x' -or $lock.packages[''].engines.node -ne '24.x') { throw 'Invalid independent application configuration.' }
    foreach ($config in @($backend, $front)) {
        foreach ($key in @('rootDirectory', 'nodeVersion', 'builds', 'routes', 'rewrites', 'env', 'build')) {
            if ($config.ContainsKey($key)) { throw "Unexpected conflicting/unsupported configuration: $key" }
        }
    }
    if ((Get-Content "$script:Root/.python-version" -Raw).Trim() -ne '3.12' -or
        (Get-Content "$script:Root/pyproject.toml" -Raw) -notmatch 'entrypoint = "api.index:app"' -or
        (Get-Content "$script:Root/pyproject.toml" -Raw) -notmatch 'requires-python = ">=3.12,<3.13"') { throw 'Invalid Python runtime/entrypoint.' }
    $script:Source = @(& git -C $script:Root ls-files --cached --others --exclude-standard)
    if ($LASTEXITCODE -ne 0) { throw 'Cannot inventory repository source.' }
    $inventory = foreach ($name in ($script:Source | Sort-Object -Unique)) {
        $path = Join-Path $script:Root $name
        if (Test-Path -LiteralPath $path -PathType Leaf) { "$name`:$((Get-FileHash -LiteralPath $path -Algorithm SHA256).Hash)" }
    }
    $script:SourceHash = Get-Digest ($inventory -join "`n")
}

function Get-ProjectSnapshot {
    $team = Invoke-VercelApi "/v2/teams/$($script:Projects.teamId)"
    if ($team.id -ne $script:Projects.teamId -or $team.slug -ne 'roomas-projects' -or $team.billing.plan -ne 'hobby') {
        throw '[Blocked] Expected personal roomas-projects Hobby owner.'
    }
    $user = Invoke-VercelApi '/v2/user'
    if (!$user.user.id) { throw '[Blocked] CLI authentication not confirmed.' }
    $result = [ordered]@{}
    foreach ($role in @('backend', 'frontend')) {
        $expected = $script:Projects[$role]
        $project = Invoke-VercelApi "/v9/projects/$($expected.id)"
        if ($project.id -ne $expected.id -or $project.name -ne $expected.name -or $project.accountId -ne $script:Projects.teamId) {
            throw '[Blocked] Project identity mismatch; no project will be created.'
        }
        if ($project.ssoProtection.deploymentType -notin @('all_except_custom_domains', 'all', 'preview')) {
            throw '[Blocked] Preview protection is missing or unrecognised; enable it separately.'
        }
        if (!$project.targets.production.id) { throw '[Blocked] Existing Production bootstrap missing; Preview-first creation is forbidden.' }
        $variables = Invoke-VercelApi "/v10/projects/$($expected.id)/env"
        $envs = @($variables.envs | ForEach-Object {
            [ordered]@{ id = $_.id; key = $_.key; type = $_.type; target = @($_.target); gitBranch = $_['gitBranch'] }
        })
        foreach ($variable in $envs) {
            if ('preview' -in $variable.target -and ($variable.gitBranch -or $variable.target.Count -ne 1)) {
                throw '[Blocked] Branch-specific or multi-target Preview variables require separate review.'
            }
            if ('preview' -in $variable.target -and $variable.key -in @('OPENROUTER_API_KEY', 'GOOGLE_API_KEY', 'XAI_API_KEY', 'OLLAMA_API_KEY')) {
                throw '[Blocked] Shared provider credentials are forbidden in personal-key Preview.'
            }
        }
        $settings = [ordered]@{}
        foreach ($key in $expected.settings.Keys) { $settings[$key] = $project[$key] }
        $result[$role] = [ordered]@{ settings = $settings; envs = $envs; productionId = $project.targets.production.id;
            protection = $project.ssoProtection.deploymentType }
    }
    return $result
}

function New-DeploymentPlan($Snapshot) {
    $changes = [ordered]@{}
    foreach ($role in @('backend', 'frontend')) {
        $patch = [ordered]@{}
        foreach ($key in $script:Projects[$role].settings.Keys) {
            $value = $script:Projects[$role].settings[$key]
            if ($null -eq $Snapshot -or $Snapshot[$role].settings[$key] -cne $value) {
                $patch[$key] = [ordered]@{ before = $(if ($Snapshot) { $Snapshot[$role].settings[$key] } else { '[Unverified]' }); after = $value }
            }
        }
        $secretKeys = if ($role -eq 'backend') { @('BACKEND_API_SECRET', 'BACKEND_VISITOR_SIGNING_KEY', 'UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN') }
                      else { @('BACKEND_API_SECRET', 'BACKEND_VISITOR_SIGNING_KEY', 'BACKEND_PROTECTION_BYPASS_SECRET') }
        $preserve = @(); $add = @()
        foreach ($key in $secretKeys) {
            $existing = @(if ($Snapshot) { $Snapshot[$role].envs | Where-Object { $_.key -eq $key -and 'preview' -in $_.target } })
            if ($existing.Count -gt 1) { throw '[Blocked] Duplicate Preview secret records.' }
            if ($existing.Count) { $preserve += $key } else { $add += $key }
        }
        $config = if ($role -eq 'backend') { [ordered]@{ BACKEND_ALLOW_SESSION_API_KEYS = 'true'; BACKEND_RATE_NAMESPACE = $script:Projects.namespace } }
                  else { [ordered]@{ BACKEND_ALLOW_SESSION_API_KEYS = 'true'; BACKEND_API_URL = '<new protected backend Preview URL>'; BACKEND_TRUSTED_ORIGIN = '<same exact origin>' } }
        $changes[$role] = [ordered]@{ settings = $patch; addSecrets = $add; preserveSecrets = $preserve; setPreviewConfig = $config }
    }
    return [ordered]@{ version = 1; sourceHash = $script:SourceHash; teamId = $script:Projects.teamId;
        projects = $script:Projects; hostedVerified = ($null -ne $Snapshot); snapshot = $Snapshot; changes = $changes;
        operations = 'Preview only; backend then frontend; GET health and one authenticated catalogue per application; no inference' }
}
