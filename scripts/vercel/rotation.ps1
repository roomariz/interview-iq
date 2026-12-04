function Invoke-ApprovedSigningRotation([string]$InputsFile) {
    if (!$script:ApplyAllowed) { throw '[Blocked] Signing-key rotation requires an approved Apply plan.' }
    $backup = "$script:StateRoot/inputs-before-rotation.clixml"
    $prepared = "$script:StateRoot/inputs-rotated.clixml"
    if (!(Test-Path -LiteralPath $prepared)) {
        if (Test-Path -LiteralPath $backup) { throw '[Blocked] Interrupted key preparation requires inspection; do not generate another key.' }
        Copy-Item -LiteralPath $InputsFile -Destination $backup
        $stored = Import-Clixml -LiteralPath $InputsFile
        $newValue = [Convert]::ToHexString([Security.Cryptography.RandomNumberGenerator]::GetBytes(32))
        $stored['BACKEND_VISITOR_SIGNING_KEY'] = ConvertTo-SecureString $newValue -AsPlainText -Force
        $stored | Export-Clixml -LiteralPath $prepared
        $newValue = $null
    }
    $values = Read-SecretInputs $prepared
    try {
        foreach ($role in @('backend', 'frontend')) {
            $step = "rotation-$role"
            if ($script:State['rotation'] -and $script:State.rotation[$step] -eq 'complete') { continue }
            if ($script:State['rotation'] -and $script:State.rotation[$step] -eq 'pending') {
                throw '[Blocked] Signing rotation outcome is uncertain; inspect the saved operation before continuing.'
            }
            $records = @($script:Snapshot[$role].envs | Where-Object { $_.key -eq 'BACKEND_VISITOR_SIGNING_KEY' -and 'preview' -in $_.target })
            if ($records.Count -gt 1 -or ($records.Count -and ($records[0].target.Count -ne 1 -or $records[0].gitBranch))) {
                throw '[Blocked] Signing-key scope is ambiguous; no credentials will be overwritten.'
            }
            if (!$script:State['rotation']) { $script:State.rotation = @{} }
            $script:State.rotation[$step] = 'pending'
            Save-Json $script:State $script:StateFile
            $id = $script:Projects[$role].id
            if ($records.Count) {
                $null = Invoke-VercelApi "/v9/projects/$id/env/$($records[0].id)" 'PATCH' @{ value = $values.BACKEND_VISITOR_SIGNING_KEY }
            } else {
                $null = Invoke-VercelApi "/v10/projects/$id/env" 'POST' @{ key = 'BACKEND_VISITOR_SIGNING_KEY';
                    value = $values.BACKEND_VISITOR_SIGNING_KEY; type = 'sensitive'; target = @('preview') }
            }
            $script:State.rotation[$step] = 'complete'
            Save-Json $script:State $script:StateFile
        }
        $temporary = "$InputsFile.rotating"
        Copy-Item -LiteralPath $prepared -Destination $temporary
        Move-Item -LiteralPath $temporary -Destination $InputsFile -Force
        Write-Host 'Identical 32-byte signing key synchronised to both Preview environments and DPAPI inputs; unrelated credentials preserved.'
    } finally { $values.Clear() }
}
