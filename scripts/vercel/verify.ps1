function New-VisitorToken([string]$SigningKey) {
    $time = [DateTimeOffset]::UtcNow.ToUnixTimeSeconds()
    $nonce = [Convert]::ToHexString([Security.Cryptography.RandomNumberGenerator]::GetBytes(32)).ToLowerInvariant()
    $payload = "v1.$time.$nonce"
    $signature = [Security.Cryptography.HMACSHA256]::HashData([Text.Encoding]::UTF8.GetBytes($SigningKey),
        [Text.Encoding]::UTF8.GetBytes($payload))
    return "$payload.$([Convert]::ToHexString($signature).ToLowerInvariant())"
}

function Invoke-PrivateCheck([string]$Origin, [string]$Path, [string]$Method, $Headers, [string]$Body = '') {
    $handler = [Net.Http.HttpClientHandler]::new()
    $handler.AllowAutoRedirect = $false
    $client = [Net.Http.HttpClient]::new($handler)
    $client.Timeout = [TimeSpan]::FromSeconds(30)
    $request = [Net.Http.HttpRequestMessage]::new([Net.Http.HttpMethod]::new($Method), "$Origin$Path")
    try {
        foreach ($name in $Headers.Keys) { $null = $request.Headers.TryAddWithoutValidation($name, [string]$Headers[$name]) }
        if ($Body) { $request.Content = [Net.Http.StringContent]::new($Body, [Text.Encoding]::UTF8, 'application/json') }
        $response = $client.SendAsync($request).GetAwaiter().GetResult()
        try {
            $values = @{}
            foreach ($header in $response.Headers) { $values[$header.Key] = @($header.Value) }
            foreach ($header in $response.Content.Headers) { $values[$header.Key] = @($header.Value) }
            return @{ StatusCode = [int]$response.StatusCode; Headers = $values;
                Content = $response.Content.ReadAsStringAsync().GetAwaiter().GetResult() }
        } finally { $response.Dispose() }
    } catch { throw '[Blocked] Hosted verification transport failed; response details withheld.' }
    finally { $request.Dispose(); $client.Dispose(); $handler.Dispose() }
}

function Get-CheckCategory($Response) {
    $known = @('unauthorised', 'visitor_identity', 'configuration', 'rate_service', 'rate_limit', 'busy',
        'timeout', 'validation', 'request_failed', 'provider_failure', 'provider_busy', 'encoding', 'request_size')
    try {
        $content = [string]$Response.Content
        if ($content.Length -gt 65536) { return 'unrecognised' }
        $data = ConvertFrom-Json -InputObject $content -AsHashtable -ErrorAction Stop
        if ($data -is [Collections.IDictionary] -and $data['error'] -is [Collections.IDictionary]) {
            $code = $data['error']['code']
            if ($code -is [string] -and $code -cin $known) { return $code }
        }
    } catch { }
    return 'unrecognised'
}

function Get-CheckFailure($Response, [ValidateSet('Backend health', 'Backend authentication rejection',
    'Backend catalogue', 'Frontend page', 'Frontend catalogue')][string]$Step) {
    $status = 0
    try { $number = [int]$Response.StatusCode; if ($number -ge 100 -and $number -le 599) { $status = $number } } catch { }
    return "[Blocked] $Step failed: HTTP $status; category=$(Get-CheckCategory $Response)."
}

function Test-BackendPreview([string]$Origin, $Inputs) {
    $headers = @{ 'x-vercel-protection-bypass' = $Inputs.BACKEND_PROTECTION_BYPASS_SECRET }
    $health = Invoke-PrivateCheck $Origin '/api/health' 'GET' $headers
    if ($health.StatusCode -ne 200 -or ($health.Content | ConvertFrom-Json).status -ne 'ok') { throw (Get-CheckFailure $health 'Backend health') }
    $unauthorised = Invoke-PrivateCheck $Origin '/api/interview/providers' 'POST' $headers '{}'
    if ($unauthorised.StatusCode -ne 401 -or (Get-CheckCategory $unauthorised) -ne 'unauthorised') {
        throw (Get-CheckFailure $unauthorised 'Backend authentication rejection')
    }
    $headers.Authorization = "Bearer $($Inputs.BACKEND_API_SECRET)"
    $headers['X-Interview-Visitor'] = New-VisitorToken $Inputs.BACKEND_VISITOR_SIGNING_KEY
    $catalogue = Invoke-PrivateCheck $Origin '/api/interview/providers' 'POST' $headers '{}'
    if ($catalogue.StatusCode -ne 200) { throw (Get-CheckFailure $catalogue 'Backend catalogue') }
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
        throw (Get-CheckFailure $page 'Frontend page')
    }
    foreach ($value in $Inputs.Values) {
        if ($value -and $page.Content.Contains($value)) { throw '[Blocked] A private input appeared in frontend HTML.' }
    }
    $headers.Origin = $Origin
    $catalogue = Invoke-PrivateCheck $Origin '/api/interview/providers' 'POST' $headers '{}'
    if ($catalogue.StatusCode -ne 200) { throw (Get-CheckFailure $catalogue 'Frontend catalogue') }
    Test-Catalogue $catalogue.Content $Inputs
    if (($catalogue.Headers['Set-Cookie'] -join ';') -notmatch 'HttpOnly' -or
        ($catalogue.Headers['Set-Cookie'] -join ';') -notmatch 'Secure' -or
        ($catalogue.Headers['Set-Cookie'] -join ';') -notmatch 'SameSite=Strict') {
        throw '[Blocked] Secure visitor cookie attributes were not observed.'
    }
}
