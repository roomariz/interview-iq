## Layer-specific errors

Both application layers use `{"error":{"code":"…","message":"…"}}` for their
sanitised interview failures. Framework/hosting errors outside the protected
interview middleware may use different responses. Do not parse raw provider text.

Inert backend validation example, checked against `ErrorResponse`:

```json
{
  "error": {
    "code": "validation",
    "message": "Please check the interview inputs and their lengths."
  }
}
```

## Backend status and code reference

| Status | Code | Trigger / retry semantics |
| --- | --- | --- |
| 400 | `request_size` | Malformed declared content length; correct the request |
| 401 | `unauthorised` | Missing/incorrect bearer; WWW-Authenticate Bearer |
| 401 | `visitor_identity` | Invalid, absent or expired required visitor identity |
| 413 | `request_size` | Declared or streamed backend body exceeds 131,072 bytes |
| 415 | `encoding` | Non-identity content encoding |
| 422 | `validation` | Request schema or instruction-marker rejection |
| 422 | `request_failed` | Route count or provider-selection HTTPException |
| 429 | `rate_limit` | Ingress/admitted quota; Retry-After from limiter/admission |
| 429 | `busy` | Distributed lease capacity; Retry-After from earliest lease |
| 503 | `busy` | Unsigned local concurrency guard; Retry-After 5 |
| 503 | `configuration` | Invalid/missing service configuration |
| 503 | `rate_service` | Redis I/O or malformed admission reply; Retry-After 5 |
| 503 | `provider_busy` | Recognised provider RateLimitError; no universal retry header |
| 504 | `timeout` | Aggregate/provider timeout |
| 502 | `provider_failure` | Other provider/schema/service exception |
| 502 | `request_failed` | Explicit invalid provider result HTTPException |
| 404 / 405 | `request_failed` | Backend endpoint/method HTTPException handler |

Error handling follows chained causes for timeout and recognised rate-limit classes.
Arbitrary exceptions sanitise to 502; do not assume every upstream 429 becomes a
specific provider-busy class. Configuration loading can precede bearer checking.

## Browser proxy mapping

The Next.js route returns `error.code=request_failed` for its handled failures.
It rejects Origin/fetch-site at 403, unknown action 404, non-JSON content type 415,
oversized request 413 and invalid JSON/schema/key selection 422. Invalid server
configuration becomes 503. It retains a sanitised status for upstream 401, 413,
422, 429, 503 and 504; other upstream statuses become 502. Invalid/oversized
response JSON and transport exceptions also become 502, including some timeout
exceptions that do not arrive as a backend HTTP 504.

The proxy does **not** forward upstream `Retry-After`, WWW-Authenticate or raw error
codes. Unsupported HTTP methods at Next's route framework are distinct from these
handled POST failures. Both layers set no-store for their interview responses.

## Authentication prerequisites and retries

Browser examples must stay same-origin and use the server-managed cookie. Protected
backend calls need a server-held bearer and production signed visitor, plus any
hosting edge credentials. No browser example should mint visitor signatures or
embed bypass credentials. See [identities](/docs/security/authentication-and-identities).

There is no general automatic HTTP retry policy. The UI offers explicit retries;
model transports have separate bounded internal retry paths. Retrying admitted
failures may consume additional quota and provider work. A timeout does not prove
upstream work ceased. Correct validation/authentication/configuration faults before
retrying; never treat an error as a valid evaluation or attempt to evade quotas.

Source: `api/security.py#error_response`, `api/errors.py#provider_error`, exception
handlers in `api/index.py`, `web/lib/proxy.ts` and the Next.js POST handler.
