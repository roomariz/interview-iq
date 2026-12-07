## Purpose and access

**POST /api/interview/context**

Infers technology/competency hints, question type and gap information from role,
CV and job description with local heuristics. It does not invoke an LLM. Missing
contexts default to empty strings. The session question limit is distinct from
`question_list_count`, which is one. The response identifies the selected model,
provider and free/mock modes; it does not return the supplied key.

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

Backend fields are projected from `ContextRequest`. Strings are stripped;
unknown fields are forbidden. [Shared rules](/docs/api/types-and-validation) describe
collection defaults, injection checks and browser/backend differences.

| Field | Type / allowed values | Required | Backend default / constraints |
| --- | --- | --- | --- |
| `provider` | empty string, google, open-router, ollama, grok | no | {"default": ""} |
| `model` | string | no | {"default": "", "maxLength": 300} |
| `role` | string | yes | {"maxLength": 300, "minLength": 1} |
| `cv_context` | string | no | {"default": "", "maxLength": 20000} |
| `jd_context` | string | no | {"default": "", "maxLength": 20000} |
| `question_type` | string | no | {"default": "auto", "maxLength": 300} |

## Request example

Inert synthetic JSON, accepted by both request schemas; does not invoke a provider:

```json
{
  "role": "Backend Engineer",
  "cv_context": "Python",
  "jd_context": "Python and SQL"
}
```

## Response fields

Successful status: **200**. Projected from `ContextResponse`:

| Field | Type / allowed values | Required | Backend default / constraints |
| --- | --- | --- | --- |
| `mock_mode` | boolean | no | {"default": false} |
| `tech_stack` | array of string | yes | See type and shared rules |
| `competencies` | array of string | yes | See type and shared rules |
| `question_type` | string | yes | See type and shared rules |
| `gap_analysis` | object | yes | See type and shared rules |
| `model` | string | yes | See type and shared rules |
| `provider` | string | yes | See type and shared rules |
| `free_mode` | boolean | yes | See type and shared rules |
| `session_question_limit` | integer | yes | {"maximum": 10, "minimum": 1} |
| `question_list_count` | integer | yes | {"maximum": 5, "minimum": 1} |

## Response example

Synthetic contract fixture, not a new live-service observation:

```json
{
  "mock_mode": true,
  "tech_stack": [
    "python"
  ],
  "competencies": [
    "API design"
  ],
  "question_type": "cv_based",
  "gap_analysis": {
    "missing_skills": [
      "sql"
    ]
  },
  "model": "synthetic-model",
  "provider": "open-router",
  "free_mode": false,
  "session_question_limit": 5,
  "question_list_count": 1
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
