function Set-ProjectConfiguration([string]$Role, $Plan, [switch]$ValidateOnly) {
    $patch = @{}
    foreach ($key in $Plan.changes[$Role].settings.Keys) {
        $current = $script:Snapshot[$Role].settings[$key]
        $change = $Plan.changes[$Role].settings[$key]
        if ($current -cne $change.before -and $current -cne $change.after) { throw "[Blocked] Hosted $Role setting drift: $key" }
        if ($current -cne $change.after) { $patch[$key] = $change.after }
    }
    # Also detect changes to settings that required no correction when the plan was made.
    foreach ($key in $script:Projects[$Role].settings.Keys) {
        if (!$Plan.changes[$Role].settings.Contains($key) -and
            $script:Snapshot[$Role].settings[$key] -cne $script:Projects[$Role].settings[$key]) { throw "[Blocked] Hosted setting drift: $key" }
    }
    if ($ValidateOnly) { return }
    if ($patch.Count) {
        $null = Invoke-VercelApi "/v9/projects/$($script:Projects[$Role].id)" 'PATCH' $patch
        Write-Host "Corrected approved $Role settings: $($patch.Keys -join ', ')."
    }
}

function New-ProjectContext([string]$Role) {
    $path = Join-Path $script:StateRoot $Role
    $commit = (& git -C $script:Root rev-parse HEAD).Trim()
    if ($LASTEXITCODE -ne 0) { throw 'Cannot resolve reviewed commit.' }
    $zip = Join-Path $script:StateRoot "$Role.zip"
    $arguments = @('-C', $script:Root, 'archive', '--format=zip', "--output=$zip", 'HEAD')
    if ($Role -eq 'frontend') { $arguments += 'web' }
    & git @arguments
    if ($LASTEXITCODE -ne 0) { throw 'Source archive failed.' }
    if (!(Test-Path -LiteralPath $path)) {
        Expand-Archive -LiteralPath $zip -DestinationPath $path
        New-Item -ItemType Directory -Path "$path/.vercel" -Force | Out-Null
        Save-Json @{ orgId = $script:Projects.teamId; projectId = $script:Projects[$Role].id } "$path/.vercel/project.json"
        Set-Content -LiteralPath "$path/.vercel/source-commit" -Value $commit
    }
    $link = Get-Content "$path/.vercel/project.json" -Raw | ConvertFrom-Json -AsHashtable
    if ($link.orgId -ne $script:Projects.teamId -or $link.projectId -ne $script:Projects[$Role].id -or
        (Get-Content "$path/.vercel/source-commit" -Raw).Trim() -ne $commit) { throw '[Blocked] Staged context mismatch; use a new StateDirectory.' }
    if ($Role -eq 'frontend' -and (Test-Path "$path/api/index.py")) { throw 'Backend source must not enter the frontend context.' }
    $archive = [IO.Compression.ZipFile]::OpenRead($zip)
    try {
        $entries = @($archive.Entries | Where-Object { !$_.FullName.EndsWith('/') })
        $files = @(Get-ChildItem -LiteralPath $path -File -Recurse -Force | Where-Object {
            !$_.FullName.StartsWith([IO.Path]::GetFullPath("$path/.vercel") + [IO.Path]::DirectorySeparatorChar, [StringComparison]::OrdinalIgnoreCase)
        })
        if ($files.Count -ne $entries.Count) { throw '[Blocked] Staged context has unexpected files; preserve it for inspection.' }
        foreach ($entry in $entries) {
            $stream = $entry.Open()
            try { $expectedHash = [Convert]::ToHexString([Security.Cryptography.SHA256]::HashData($stream)) }
            finally { $stream.Dispose() }
            if ((Get-FileHash -LiteralPath (Join-Path $path $entry.FullName) -Algorithm SHA256).Hash -cne $expectedHash) {
                throw '[Blocked] Staged source differs from the reviewed commit; no deployment will run.'
            }
        }
    } finally { $archive.Dispose() }
    return $path
}

function Assert-PreviewDeployment($Deployment, [string]$Role) {
    if ($Deployment.projectId -ne $script:Projects[$Role].id -or $Deployment.ownerId -ne $script:Projects.teamId -or
        $Deployment.target -notin @($null, 'preview') -or $Deployment.readyState -ne 'READY' -or
        $Deployment.meta.interviewiqRun -ne $script:State.planHash -or $Deployment.meta.interviewiqRole -ne $Role -or
        $Deployment.projectSettings.framework -ne $script:Projects[$Role].settings.framework -or
        ($Deployment.regions -join ',') -ne 'fra1') { throw '[Blocked] Deployment identity, Preview target, runtime or region mismatch.' }
    if ($Role -eq 'frontend' -and $Deployment.projectSettings.nodeVersion -ne '24.x') { throw '[Blocked] Frontend Node runtime mismatch.' }
    if ($Deployment.url -notmatch '^[a-zA-Z0-9-]+\.vercel\.app$') { throw 'Unexpected deployment hostname.' }
}

function Assert-BackendCredentialSnapshot($Deployment) {
    $created = [long]$Deployment.createdAt
    if ($created -le 0) { throw '[Blocked] Existing backend deployment creation time is unavailable.' }
    $metadata = Invoke-VercelApi "/v10/projects/$($script:Projects.backend.id)/env"
    foreach ($variable in $metadata.envs) {
        if ($variable.key -in @('BACKEND_API_SECRET', 'BACKEND_VISITOR_SIGNING_KEY') -and
            'preview' -in $variable.target -and !$variable['gitBranch'] -and [long]$variable.updatedAt -gt $created) {
            throw "[Blocked] Existing backend Preview predates the $($variable.key) update. It retains its earlier environment snapshot; a new Preview requires separate approval."
        }
    }
}

function Publish-Preview([string]$Role, [string]$ResumeId) {
    if (!$script:ApplyAllowed) { throw 'Deployment is disabled in dry-run mode.' }
    $saved = $script:State.deployments[$Role]
    if ($saved -and $saved['id']) { $ResumeId = $saved['id'] }
    if ($ResumeId) {
        $deployment = Invoke-VercelApi "/v13/deployments/$ResumeId"
        Assert-PreviewDeployment $deployment $Role
        if ($Role -eq 'backend') { Assert-BackendCredentialSnapshot $deployment }
    } else {
        if ($saved -and $saved['pending']) { throw "[Blocked] Prior $Role launch is uncertain. Inspect existing deployments and supply -Resume${Role}Id; no duplicate will be launched." }
        $context = New-ProjectContext $Role
        $script:State.deployments[$Role] = @{ pending = $true }
        Save-Json $script:State $script:StateFile
        $config = if ($Role -eq 'frontend') { "$context/web/vercel.json" } else { "$context/vercel.json" }
        $null = Invoke-Vercel @('deploy', '--cwd', $context, '--local-config', $config, '--environment=preview',
            '--scope', $script:Projects.scope, '--yes', '--meta', "interviewiqRun=$($script:State.planHash)",
            '--meta', "interviewiqRole=$Role") '' $script:Projects[$Role].id 900
        $list = Invoke-VercelApi "/v6/deployments?projectId=$($script:Projects[$Role].id)&limit=10"
        $matches = @($list.deployments | Where-Object {
            $_['meta'] -and $_['meta']['interviewiqRun'] -eq $script:State.planHash -and $_['meta']['interviewiqRole'] -eq $Role
        })
        if ($matches.Count -ne 1) { throw '[Blocked] Deployment receipt is uncertain; inspect the saved attempt without deploying again.' }
        $deployment = Invoke-VercelApi "/v13/deployments/$($matches[0].uid)"
        Assert-PreviewDeployment $deployment $Role
    }
    $script:State.deployments[$Role] = @{ id = $deployment.id; origin = "https://$($deployment.url)"; pending = $false }
    Save-Json $script:State $script:StateFile
    return $script:State.deployments[$Role].origin
}

function Assert-ProductionUnchanged($Plan) {
    foreach ($role in @('backend', 'frontend')) {
        $project = Invoke-VercelApi "/v9/projects/$($script:Projects[$role].id)"
        if ($project.targets.production.id -ne $Plan.snapshot[$role].productionId -or
            $project.ssoProtection.deploymentType -ne $Plan.snapshot[$role].protection) {
            throw '[Blocked] Production target or protection changed; stop and investigate without rollback.'
        }
    }
}
