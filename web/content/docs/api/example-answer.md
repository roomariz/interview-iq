## Purpose and access

**POST /api/interview/example-answer**

Generates improved wording from the submitted answer only. There is no question
field in this request, so do not imply this endpoint independently assesses the
question. In free mode it returns the text “Example answers are unavailable in
free mode.” without a generation call. A missing client may return the stripped
answer in the service helper. Other provider failures use the safe error path.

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

Backend fields are projected from `ExampleRequest`. Strings are stripped;
unknown fields are forbidden. [Shared rules](/docs/api/types-and-validation) describe
collection defaults, injection checks and browser/backend differences.

| Field | Type / allowed values | Required | Backend default / constraints |
| --- | --- | --- | --- |
| `provider` | empty string, google, open-router, ollama, grok | no | {"default": ""} |
| `model` | string | no | {"default": "", "maxLength": 300} |
| `answer` | string | yes | {"maxLength": 2000, "minLength": 1} |

## Request example

Inert synthetic JSON, accepted by both request schemas; does not invoke a provider:

```json
{
  "answer": "I would measure latency, inspect the query plan and verify the change with representative traffic."
}
```

## Response fields

Successful status: **200**. Projected from `ExampleResponse`:

| Field | Type / allowed values | Required | Backend default / constraints |
| --- | --- | --- | --- |
| `text` | string | yes | {"maxLength": 12000} |

## Response example

Synthetic contract fixture, not a new live-service observation:

```json
{
  "text": "Synthetic improved answer for schema verification."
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
