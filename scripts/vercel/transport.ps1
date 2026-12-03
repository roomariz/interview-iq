# PowerShell 7; call Node directly so Windows .cmd shims cannot interpret '&' in API URLs.
function Resolve-VercelCli([string]$Path) {
    if ($Path) { $candidate = (Resolve-Path -LiteralPath $Path).Path }
    else {
        $command = Get-Command vercel -ErrorAction SilentlyContinue
        if (!$command) { throw '[Blocked] Vercel CLI unavailable. Install it or supply -VercelCliPath pointing to vc.js.' }
        $candidate = $command.Source
        if ([IO.Path]::GetExtension($candidate) -in @('.cmd', '.ps1')) {
            $parent = Split-Path $candidate
            $candidate = @("$parent/node_modules/vercel/dist/vc.js", "$parent/../vercel/dist/vc.js") |
                Where-Object { Test-Path -LiteralPath $_ } | Select-Object -First 1
        }
    }
    if (!$candidate -or !(Test-Path -LiteralPath $candidate) -or [IO.Path]::GetExtension($candidate) -notin @('.js', '.exe')) {
        throw '[Blocked] Resolve the installed Vercel vc.js or native executable; shell shims are not executed.'
    }
    return [IO.Path]::GetFullPath($candidate)
}

function Invoke-Vercel([string[]]$Arguments, [string]$InputJson = '', [string]$ProjectId = '', [int]$Timeout = 60) {
    $start = [Diagnostics.ProcessStartInfo]::new()
    $start.FileName = $script:Cli
    if ([IO.Path]::GetExtension($script:Cli) -eq '.js') {
        $start.FileName = (Get-Command node -ErrorAction Stop).Source
        $start.ArgumentList.Add($script:Cli)
    }
    foreach ($arg in $Arguments) { $start.ArgumentList.Add($arg) }
    $start.WorkingDirectory = $script:Root
    $start.UseShellExecute = $false
    $start.CreateNoWindow = $true
    $start.RedirectStandardInput = $true
    $start.RedirectStandardOutput = $true
    $start.RedirectStandardError = $true
    $start.Environment.Remove('VERCEL_PROJECT_ID') | Out-Null
    $start.Environment.Remove('VERCEL_ORG_ID') | Out-Null
    if ($ProjectId) {
        $start.Environment['VERCEL_PROJECT_ID'] = $ProjectId
        $start.Environment['VERCEL_ORG_ID'] = $script:Projects.teamId
    }
    $process = [Diagnostics.Process]::Start($start)
    try {
        $out = $process.StandardOutput.ReadToEndAsync()
        $err = $process.StandardError.ReadToEndAsync()
        if ($InputJson) { $process.StandardInput.Write($InputJson) }
        $process.StandardInput.Close()
        if (!$process.WaitForExit($Timeout * 1000)) {
            $process.Kill($true)
            throw '[Blocked] CLI timed out; deployment outcome may be uncertain. Use the recovery receipt.'
        }
        $output = $out.GetAwaiter().GetResult()
        $null = $err.GetAwaiter().GetResult()
        if ($process.ExitCode -ne 0) { throw "[Blocked] CLI operation failed (exit $($process.ExitCode)); output withheld to protect secrets." }
        return $output.Trim()
    } finally { $process.Dispose() }
}

function Invoke-VercelApi([string]$Path, [string]$Method = 'GET', $Body = $null) {
    if ($Method -ne 'GET') {
        if (!$script:ApplyAllowed) { throw 'Remote mutation is disabled in dry-run mode.' }
        $ids = @($script:Projects.backend.id, $script:Projects.frontend.id)
        $allowed = $false
        foreach ($id in $ids) {
            if (($Method -eq 'PATCH' -and $Path -eq "/v9/projects/$id") -or
                ($Method -eq 'POST' -and $Path -eq "/v10/projects/$id/env") -or
                ($Method -eq 'PATCH' -and $Path -match "^/v9/projects/$id/env/[A-Za-z0-9_]+$")) { $allowed = $true }
        }
        if (!$allowed) { throw 'Remote operation is outside the two approved project contexts.' }
    }
    $separator = if ($Path.Contains('?')) { '&' } else { '?' }
    $arguments = @('api', "$Path${separator}teamId=$($script:Projects.teamId)", '--method', $Method)
    $json = ''
    if ($null -ne $Body) { $arguments += @('--input', '-'); $json = $Body | ConvertTo-Json -Depth 20 -Compress }
    $raw = Invoke-Vercel $arguments $json
    try { return ConvertFrom-Json -InputObject $raw -AsHashtable }
    catch { throw '[Blocked] CLI returned invalid JSON; response withheld.' }
}

function Get-Digest([string]$Text) {
    return [Convert]::ToHexString([Security.Cryptography.SHA256]::HashData([Text.Encoding]::UTF8.GetBytes($Text))).ToLowerInvariant()
}

function Save-Json($Value, [string]$Path) {
    $temporary = "$Path.tmp"
    $Value | ConvertTo-Json -Depth 30 | Set-Content -LiteralPath $temporary -Encoding utf8
    Move-Item -LiteralPath $temporary -Destination $Path -Force
}
