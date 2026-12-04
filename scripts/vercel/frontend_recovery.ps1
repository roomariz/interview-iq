function Get-FrontendInventory([string]$Directory) {
    $files = @(Get-ChildItem -LiteralPath "$Directory/web" -File -Recurse -Force)
    $result = foreach ($file in ($files | Sort-Object FullName)) {
        $relative = [IO.Path]::GetRelativePath($Directory, $file.FullName).Replace('\', '/')
        if ($file.Name -like '.env*' -and $file.Name -ne '.env.example') { throw '[Blocked] Private environment file in deployment source.' }
        [ordered]@{ path = $relative; hash = (Get-FileHash -LiteralPath $file.FullName).Hash }
    }
    return @($result)
}

function Get-WorkspaceFrontendHash {
    $files = @(& git -C $script:Root ls-files -- web)
    if ($LASTEXITCODE -ne 0) { throw '[Blocked] Cannot inventory frontend source.' }
    $entries = foreach ($name in ($files | Sort-Object)) { "$name`:$((Get-FileHash -LiteralPath "$script:Root/$name").Hash)" }
    return Get-Digest ($entries -join "`n")
}

function New-FrontendRecoveryContext {
    $allowed = @('web/lib/proxy.ts', 'web/.env.example', 'web/tests/acceptance.test.ts',
        'web/tests/provider-selection.test.ts', 'web/tests/proxy.test.ts', 'web/tests/runtime-mode.test.ts', 'web/tests/browser-servers.ts')
    $changed = @(& git -C $script:Root diff --name-only HEAD -- web)
    if ($LASTEXITCODE -ne 0 -or @($changed | Where-Object { $_ -notin $allowed }).Count) { throw '[Blocked] Frontend source changes exceed the dedicated-bypass correction.' }
    $untracked = @(& git -C $script:Root ls-files --others --exclude-standard -- web)
    if ($LASTEXITCODE -ne 0 -or $untracked.Count) { throw '[Blocked] Review untracked frontend files before preparing a deployment.' }
    $backendChanges = @(& git -C $script:Root diff --name-only HEAD -- api config shared interview_app_backend)
    if ($LASTEXITCODE -ne 0 -or $backendChanges.Count) { throw '[Blocked] Backend application source must remain unchanged.' }
    $context = "$script:StateRoot/frontend"
    if (Test-Path -LiteralPath $context) { throw '[Blocked] Prepared source already exists; preserve it and use its reviewed plan.' }
    & git -C $script:Root archive --format=zip "--output=$script:StateRoot/frontend-base.zip" HEAD web
    if ($LASTEXITCODE -ne 0) { throw '[Blocked] Cannot archive the committed frontend base.' }
    Expand-Archive -LiteralPath "$script:StateRoot/frontend-base.zip" -DestinationPath $context
    foreach ($name in $changed) { Copy-Item -LiteralPath "$script:Root/$name" -Destination "$context/$name" }
    New-Item -ItemType Directory -Path "$context/.vercel" | Out-Null
    Save-Json @{ orgId = $script:Projects.teamId; projectId = $script:Projects.frontend.id } "$context/.vercel/project.json"
    return @{ baseCommit = (& git -C $script:Root rev-parse HEAD).Trim(); changedFiles = $changed;
        manifest = @(Get-FrontendInventory $context); workspaceHash = Get-WorkspaceFrontendHash }
}

function Assert-FrontendRecoveryContext($Plan) {
    $context = "$script:StateRoot/frontend"
    $actual = @(Get-FrontendInventory $context) | ConvertTo-Json -Depth 5 -Compress
    if ((Get-Digest $actual) -cne $Plan.sourceHash -or (Get-WorkspaceFrontendHash) -cne $Plan.source.workspaceHash) {
        throw '[Blocked] Reviewed frontend source or staged context changed.'
    }
    $link = Get-Content "$context/.vercel/project.json" -Raw | ConvertFrom-Json -AsHashtable
    if ($link.orgId -ne $script:Projects.teamId -or $link.projectId -ne $script:Projects.frontend.id -or
        (Test-Path "$context/api") -or (Test-Path "$context/vercel.json")) { throw '[Blocked] Frontend project/root isolation failed.' }
    $extras = @(Get-ChildItem -LiteralPath $context -Force | Where-Object { $_.Name -notin @('web', '.vercel') })
    $metadata = @(Get-ChildItem -LiteralPath "$context/.vercel" -Force | Where-Object { $_.Name -ne 'project.json' })
    if ($extras.Count -or $metadata.Count) { throw '[Blocked] Unexpected deployment context files.' }
}

function Get-VerifiedBackendEvidence([string]$Directory) {
    $plan = Get-Content "$Directory/plan.json" -Raw | ConvertFrom-Json -AsHashtable
    $receipt = Get-Content "$Directory/receipt.json" -Raw | ConvertFrom-Json -AsHashtable
    $controls = Get-Content "$Directory/backend-controls.json" -Raw | ConvertFrom-Json -AsHashtable
    $catalogue = Get-Content "$Directory/backend-catalogue.json" -Raw | ConvertFrom-Json -AsHashtable
    if ((Get-Digest ($plan | ConvertTo-Json -Depth 30 -Compress)) -cne $receipt.planHash -or
        !$controls.result.passed -or $catalogue.bearerAndVisitor -ne 'passed') { throw '[Blocked] Prior backend verification evidence is incomplete or inconsistent.' }
    $deployment = Invoke-VercelApi "/v13/deployments/$($receipt.deployments.backend.id)"
    $previous = $script:State
    try { $script:State = @{ planHash = $receipt.planHash }; Assert-PreviewDeployment $deployment 'backend' }
    finally { $script:State = $previous }
    Assert-BackendCredentialSnapshot $deployment
    Assert-ProductionUnchanged $plan
    if ($receipt.deployments.backend.origin -cne "https://$($deployment.url)") { throw '[Blocked] Backend origin differs from verified evidence.' }
    return @{ id = $deployment.id; origin = $receipt.deployments.backend.origin; planHash = $receipt.planHash;
        controlsHash = (Get-FileHash "$Directory/backend-controls.json").Hash;
        receiptHash = (Get-FileHash "$Directory/receipt.json").Hash }
}

function Publish-FrontendRecovery($Plan, [string]$ResumeId) {
    Assert-FrontendRecoveryContext $Plan
    if (!$script:ApplyAllowed) { throw '[Blocked] Deployment requires reviewed Apply approval.' }
    $saved = $script:State.deployments['frontend']
    if ($saved -and $saved['id']) { $ResumeId = $saved['id'] }
    if (!$ResumeId) {
        if ($saved -and $saved['pending']) { throw '[Blocked] Frontend launch outcome is uncertain; recover its existing ID without deploying again.' }
        $script:State.deployments.frontend = @{ pending = $true }
        Save-Json $script:State $script:StateFile
        $context = "$script:StateRoot/frontend"
        $null = Invoke-Vercel @('deploy', '--cwd', $context, '--local-config', "$context/web/vercel.json", '--environment=preview',
            '--scope', $script:Projects.scope, '--yes', '--meta', "interviewiqRun=$($script:State.planHash)",
            '--meta', 'interviewiqRole=frontend') '' $script:Projects.frontend.id 900
        $list = Invoke-VercelApi "/v6/deployments?projectId=$($script:Projects.frontend.id)&limit=10"
        $matches = @($list.deployments | Where-Object { $_['meta'] -and $_['meta']['interviewiqRun'] -eq $script:State.planHash -and $_['meta']['interviewiqRole'] -eq 'frontend' })
        if ($matches.Count -ne 1) { throw '[Blocked] Frontend receipt is uncertain; recover the existing launch without deploying again.' }
        $ResumeId = $matches[0].uid
    }
    $deployment = Invoke-VercelApi "/v13/deployments/$ResumeId"
    Assert-PreviewDeployment $deployment 'frontend'
    $script:State.deployments.frontend = @{ id = $deployment.id; origin = "https://$($deployment.url)"; pending = $false }
    Save-Json $script:State $script:StateFile
    return "https://$($deployment.url)"
}

function Sync-FrontendRecoveryBypass($Inputs) {
    if (!$script:ApplyAllowed) { throw '[Blocked] Dedicated secret creation requires reviewed Apply approval.' }
    $step = $script:State.env['dedicatedBackendBypass']
    $records = @($script:Snapshot.frontend.envs | Where-Object { $_.key -eq 'BACKEND_PROTECTION_BYPASS_SECRET' -and 'preview' -in $_.target })
    if ($step -eq 'pending' -or ($records.Count -and $step -ne 'complete') -or ($step -eq 'complete' -and $records.Count -ne 1)) {
        throw '[Blocked] Dedicated secret write is uncertain or external; inspect without overwriting it.'
    }
    if ($step -eq 'complete') { return }
    $script:State.env.dedicatedBackendBypass = 'pending'
    Save-Json $script:State $script:StateFile
    $null = Invoke-VercelApi "/v10/projects/$($script:Projects.frontend.id)/env" 'POST' @{
        key = 'BACKEND_PROTECTION_BYPASS_SECRET'; value = $Inputs.BACKEND_PROTECTION_BYPASS_SECRET;
        target = @('preview'); type = 'sensitive' }
    $script:State.env.dedicatedBackendBypass = 'complete'
    Save-Json $script:State $script:StateFile
    Write-Host 'Added dedicated frontend Preview backend bypass input; credentials unchanged.'
}
