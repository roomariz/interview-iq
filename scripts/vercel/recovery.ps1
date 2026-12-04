function Test-ExistingBackendPreview([string]$ResumeId, [string]$PlanFile, [string]$ReceiptFile, [string]$InputsFile) {
    if ($script:ApplyAllowed) { throw '[Blocked] Backend-only recovery requires remote mutations to remain disabled.' }
    $plan = Get-Content -LiteralPath $PlanFile -Raw | ConvertFrom-Json -AsHashtable
    $script:State = Get-Content -LiteralPath $ReceiptFile -Raw | ConvertFrom-Json -AsHashtable
    if (!$plan.hostedVerified -or $plan.teamId -cne $script:Projects.teamId -or
        (Get-Digest ($plan | ConvertTo-Json -Depth 30 -Compress)) -cne $script:State.planHash -or
        $script:State.deployments.backend.id -cne $ResumeId) {
        throw '[Blocked] Existing receipt, reviewed plan or requested backend deployment does not match.'
    }
    $deployment = Invoke-VercelApi "/v13/deployments/$ResumeId"
    Assert-PreviewDeployment $deployment 'backend'
    Assert-BackendCredentialSnapshot $deployment
    $origin = "https://$($deployment.url)"
    if ($script:State.deployments.backend.origin -cne $origin) { throw '[Blocked] Receipt origin does not match the existing deployment.' }
    Assert-ProductionUnchanged $plan
    Write-Host "Recovered existing backend Preview $ResumeId; no deployment or configuration writes are enabled."
    try {
        $inputs = Read-SecretInputs $InputsFile
        Test-BackendPreview $origin $inputs
        Write-Host 'Existing backend health, bearer rejection and authenticated catalogue checks passed.'
    } finally { $inputs = $null }
}
