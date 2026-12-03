function New-VisitorToken([string]$SigningKey) {
    $time = [DateTimeOffset]::UtcNow.ToUnixTimeSeconds()
    $nonce = [Convert]::ToHexString([Security.Cryptography.RandomNumberGenerator]::GetBytes(32)).ToLowerInvariant()
    $payload = "v1.$time.$nonce"
    $signature = [Security.Cryptography.HMACSHA256]::HashData([Text.Encoding]::UTF8.GetBytes($SigningKey),
        [Text.Encoding]::UTF8.GetBytes($payload))
    return "$payload.$([Convert]::ToHexString($signature).ToLowerInvariant())"
}

function Invoke-PrivateCheck([string]$Origin, [string]$Path, [string]$Method, $Headers, [string]$Body = '') {
    $parameters = @{ Uri = "$Origin$Path"; Method = $Method; Headers = $Headers; MaximumRedirection = 0;
        SkipHttpErrorCheck = $true; TimeoutSec = 30 }
    if ($Body) { $parameters.Body = $Body; $parameters.ContentType = 'application/json' }
    try { return Invoke-WebRequest @parameters }
    catch { throw '[Blocked] Hosted verification transport failed; response details withheld.' }
}

function Test-BackendPreview([string]$Origin, $Inputs) {
    $headers = @{ 'x-vercel-protection-bypass' = $Inputs.VERCEL_AUTOMATION_BYPASS_SECRET }
    $health = Invoke-PrivateCheck $Origin '/api/health' 'GET' $headers
    if ($health.StatusCode -ne 200 -or ($health.Content | ConvertFrom-Json).status -ne 'ok') { throw '[Blocked] Backend health check failed.' }
    $unauthorised = Invoke-PrivateCheck $Origin '/api/interview/providers' 'POST' $headers '{}'
    if ($unauthorised.StatusCode -ne 401) { throw '[Blocked] Backend did not enforce bearer authentication.' }
    $headers.Authorization = "Bearer $($Inputs.BACKEND_API_SECRET)"
    $headers['X-Interview-Visitor'] = New-VisitorToken $Inputs.BACKEND_VISITOR_SIGNING_KEY
    $catalogue = Invoke-PrivateCheck $Origin '/api/interview/providers' 'POST' $headers '{}'
    if ($catalogue.StatusCode -ne 200) { throw '[Blocked] Backend catalogue/auth/Redis verification failed; original secret inputs may not match.' }
    Test-Catalogue $catalogue.Content $Inputs
}

function Test-Catalogue([string]$Content, $Inputs) {
    foreach ($value in $Inputs.Values) {
        if ($value -and $Content.Contains($value)) { throw '[Blocked] A private input appeared in a response.' }
    }
    $data = $Content | ConvertFrom-Json -AsHashtable
    if ($data.mock_mode -ne $false -or $data.allow_api_key -ne $true -or $data.api_key_required -ne $true -or !$data.providers.Count) {
        throw '[Blocked] Hosted catalogue did not confirm personal-key mode.'
    }
}

function Test-FrontendPreview([string]$Origin, $Inputs) {
    $headers = @{ 'x-vercel-protection-bypass' = $Inputs.FRONTEND_PROTECTION_BYPASS_SECRET }
    $page = Invoke-PrivateCheck $Origin '/' 'GET' $headers
    if ($page.StatusCode -ne 200 -or $page.Headers['Content-Type'] -notmatch 'text/html' -or $page.Content -notmatch 'InterviewIQ') {
        throw '[Blocked] Frontend did not render the InterviewIQ HTML interface.'
    }
    foreach ($value in $Inputs.Values) {
        if ($value -and $page.Content.Contains($value)) { throw '[Blocked] A private input appeared in frontend HTML.' }
    }
    $headers.Origin = $Origin
    $catalogue = Invoke-PrivateCheck $Origin '/api/interview/providers' 'POST' $headers '{}'
    if ($catalogue.StatusCode -ne 200) { throw '[Blocked] Same-origin frontend proxy verification failed.' }
    Test-Catalogue $catalogue.Content $Inputs
    if (($catalogue.Headers['Set-Cookie'] -join ';') -notmatch 'HttpOnly' -or
        ($catalogue.Headers['Set-Cookie'] -join ';') -notmatch 'Secure' -or
        ($catalogue.Headers['Set-Cookie'] -join ';') -notmatch 'SameSite=Strict') {
        throw '[Blocked] Secure visitor cookie attributes were not observed.'
    }
}
