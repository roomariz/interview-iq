function New-SecretInputs($Plan, [string]$Path) {
    if (!$IsWindows) { throw '[Blocked] Secret persistence requires Windows DPAPI.' }
    if (Test-Path -LiteralPath $Path) { throw 'Existing secret input file preserved; supply it with -SecretsFile.' }
    $values = @{}
    foreach ($key in @('BACKEND_API_SECRET', 'BACKEND_VISITOR_SIGNING_KEY')) {
        $existing = $key -in $Plan.changes.backend.preserveSecrets -or $key -in $Plan.changes.frontend.preserveSecrets
        if ($existing) { $values[$key] = Read-Host "Original $key (existing records will be preserved)" -AsSecureString }
        else {
            $generated = [Convert]::ToHexString([Security.Cryptography.RandomNumberGenerator]::GetBytes(32))
            $values[$key] = ConvertTo-SecureString $generated -AsPlainText -Force
        }
    }
    foreach ($key in @('UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN',
                       'BACKEND_PROTECTION_BYPASS_SECRET', 'FRONTEND_PROTECTION_BYPASS_SECRET')) {
        $values[$key] = Read-Host "Existing approved $key" -AsSecureString
    }
    $values | Export-Clixml -LiteralPath $Path
    Write-Host 'Saved user/machine-bound DPAPI inputs; no values were printed.'
}

function Read-SecretInputs([string]$Path) {
    if (!$IsWindows) { throw '[Blocked] Secret persistence requires Windows DPAPI.' }
    $stored = Import-Clixml -LiteralPath $Path
    # Earlier DPAPI inputs used this label for the backend token; never rewrite them.
    if (!$stored['BACKEND_PROTECTION_BYPASS_SECRET']) {
        $stored['BACKEND_PROTECTION_BYPASS_SECRET'] = $stored['VERCEL_AUTOMATION_BYPASS_SECRET']
    }
    $result = @{}
    foreach ($key in @('BACKEND_API_SECRET', 'BACKEND_VISITOR_SIGNING_KEY', 'UPSTASH_REDIS_REST_URL',
                       'UPSTASH_REDIS_REST_TOKEN', 'BACKEND_PROTECTION_BYPASS_SECRET', 'FRONTEND_PROTECTION_BYPASS_SECRET')) {
        if ($stored[$key] -isnot [Security.SecureString]) { throw "[Blocked] Missing protected input: $key" }
        $result[$key] = [Net.NetworkCredential]::new('', $stored[$key]).Password
        if (!$result[$key] -or $result[$key] -notmatch '^[\x21-\x7e]+$') { throw "[Blocked] Invalid input: $key" }
    }
    $auth = $result.BACKEND_API_SECRET; $signing = $result.BACKEND_VISITOR_SIGNING_KEY
    if ($auth.Length -lt 32 -or $signing.Length -lt 32 -or $auth -ceq $signing) { throw '[Blocked] Independent strong auth/signing values required.' }
    $redis = [Uri]$result.UPSTASH_REDIS_REST_URL
    if ($redis.Scheme -ne 'https' -or !$redis.Host.EndsWith('.upstash.io') -or $redis.UserInfo -or
        $redis.Query -or $redis.Fragment -or $redis.AbsolutePath -ne '/' -or $redis.Port -ne 443) {
        throw '[Blocked] Supply the existing approved HTTPS Upstash REST origin.'
    }
    return $result
}

function Set-PreviewVariable([string]$Role, [string]$Key, [string]$Value, [bool]$Secret) {
    $id = $script:Projects[$Role].id
    $matches = @($script:Snapshot[$Role].envs | Where-Object { $_.key -eq $Key -and 'preview' -in $_.target })
    if ($matches.Count -gt 1) { throw '[Blocked] Duplicate Preview environment records.' }
    $receiptKey = "$Role/$Key"
    $digest = if ($Secret) { '' } else { Get-Digest $Value }
    if ($matches.Count -and $Secret) { return } # Write-only existing secrets are NEVER overwritten.
    if ($script:State.env[$receiptKey] -eq $digest -and $matches.Count) { return }
    if ($matches.Count) {
        $record = $matches[0]
        if ($record.target.Count -ne 1 -or $record.gitBranch) { throw '[Blocked] Refusing to edit a multi-target or branch variable.' }
        $null = Invoke-VercelApi "/v9/projects/$id/env/$($record.id)" 'PATCH' @{ value = $Value }
    } else {
        $body = @{ key = $Key; value = $Value; type = $(if ($Secret) { 'sensitive' } else { 'encrypted' }); target = @('preview') }
        $null = Invoke-VercelApi "/v10/projects/$id/env" 'POST' $body
    }
    $script:State.env[$receiptKey] = if ($Secret) { 'created-secret-value-withheld' } else { $digest }
    Save-Json $script:State $script:StateFile
    Write-Host "Synchronised $Role Preview variable $Key (value withheld)."
}

function Sync-PreviewVariables([string]$Role, $Inputs, [string]$BackendOrigin = '') {
    $keys = if ($Role -eq 'backend') { @('BACKEND_API_SECRET', 'BACKEND_VISITOR_SIGNING_KEY', 'UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN') }
            else { @('BACKEND_API_SECRET', 'BACKEND_VISITOR_SIGNING_KEY', 'BACKEND_PROTECTION_BYPASS_SECRET') }
    foreach ($key in $keys) { Set-PreviewVariable $Role $key $Inputs[$key] $true }
    Set-PreviewVariable $Role 'BACKEND_ALLOW_SESSION_API_KEYS' 'true' $false
    if ($Role -eq 'backend') { Set-PreviewVariable $Role 'BACKEND_RATE_NAMESPACE' $script:Projects.namespace $false }
    else {
        if (!$BackendOrigin.StartsWith('https://') -or ([Uri]$BackendOrigin).Host -notmatch '\.vercel\.app$') { throw 'Invalid protected backend origin.' }
        Set-PreviewVariable $Role 'BACKEND_API_URL' $BackendOrigin $false
        Set-PreviewVariable $Role 'BACKEND_TRUSTED_ORIGIN' $BackendOrigin $false
    }
}
