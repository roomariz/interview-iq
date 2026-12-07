## Purpose and access

**POST /api/interview/providers**

Reports allowed existing provider/model choices and service mode. Does not call a
provider. The browser sends an empty object, although backend `RequestModel` also
declares optional provider/model fields. Custom selection is disabled by pinned
mock/free overlays; the catalogue can therefore be empty. `allow_api_key` and
`api_key_required` are different flags. Defaults are configuration-derived, not
availability or pricing checks.

This path exists at two boundaries: the browser's same-origin application handler
and the protected FastAPI service. It is not an unrestricted public developer API.
All interview actions traverse admission controls, even when no provider is called.

## Headers and prerequisites

Browser callers use `Content-Type: application/json` and the application's exact
Origin; a cross-site fetch marker is rejected. The HttpOnly visitor cookie is
managed by the server. An optional `X-Interview-Provider-Key` is accepted only under
the selection policy; provider/model fields must agree with the configured catalogue.

Trusted server-to-backend calls additionally require `Authorization: Bearer <service-token>`
and a valid `X-Interview-Visitor` in production. Hosting edge protection may require
a server-held bypass credential. Placeholders are descriptive only: never put these
service credentials in browser code. No runnable credential-substitution example
or live playground is provided.

## Request fields

Backend fields are projected from `RequestModel`. Strings are stripped;
unknown fields are forbidden. [Shared rules](/docs/api/types-and-validation) describe
collection defaults, injection checks and browser/backend differences.

| Field | Type / allowed values | Required | Backend default / constraints |
| --- | --- | --- | --- |
| `provider` | empty string, google, open-router, ollama, grok | no | {"default": ""} |
| `model` | string | no | {"default": "", "maxLength": 300} |

## Request example

Inert synthetic JSON, accepted by both request schemas; does not invoke a provider:

```json
{}
```

## Response fields

Successful status: **200**. Projected from `ProviderOptionsResponse`:

| Field | Type / allowed values | Required | Backend default / constraints |
| --- | --- | --- | --- |
| `mock_mode` | boolean | no | {"default": false} |
| `api_key_required` | boolean | no | {"default": false} |
| `providers` | array of ProviderOption | yes | See type and shared rules |
| `allow_api_key` | boolean | yes | See type and shared rules |
| `default_provider` | string | yes | See type and shared rules |
| `default_model` | string | yes | See type and shared rules |

## Response example

Synthetic contract fixture, not a new live-service observation:

```json
{
  "mock_mode": true,
  "api_key_required": false,
  "providers": [],
  "allow_api_key": false,
  "default_provider": "open-router",
  "default_model": "synthetic-model"
}
```

## Errors and usage limits

Authentication/visitor rejection 401, oversized content 413, validation/selection
422, quotas or distributed concurrency 429, provider/invalid output 502,
configuration/Redis/provider-busy 503 and timeout 504 can apply. The proxy also
rejects origin 403 or content type 415. Backend encoding 415 and malformed declared
size 400 have distinct codes. Framework method/path failures are separate.
See [error mapping](/docs/api/errors-and-authentication) before interpreting retries.
No error response should be treated as a valid scored answer.

Implementation: `api/interview.py`, `shared/api_contracts.py`, `api/security.py`,
`web/lib/contracts.ts`, `web/lib/proxy.ts` and the Next.js action route.
Examples are checked locally against both schema implementations; mocked HTTP
verification establishes adapter behaviour, not live model output or Redis capacity.
