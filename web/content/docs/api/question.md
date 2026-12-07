## Purpose and access

**POST /api/interview/question**

Generates one adaptive step for the current browser workflow. A legacy batch is
accepted only at the source-defined count: one for a free model, otherwise the
model profile count. Schema range 1–5 alone does not authorise an arbitrary count.
The service validates question quality and bundle completeness; templates can be
returned only through validated fallback paths. A failed/incomplete bundle is an
error, not a partially successful questionnaire.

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

Backend fields are projected from `QuestionRequest`. Strings are stripped;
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
| `difficulty` | Easy, Medium, Hard | no | {"default": "Medium"} |
| `persona` | Friendly, Neutral, Strict | no | {"default": "Neutral"} |
| `response_style` | Concise, Detailed | no | {"default": "Detailed"} |
| `focus` | string | no | {"default": "", "maxLength": 300} |
| `temperature` | number | no | {"default": 0.7, "maximum": 1.0, "minimum": 0.0} |
| `question_index` | integer | no | {"default": 1, "maximum": 10, "minimum": 1} |
| `question_list_count` | integer | no | {"default": 1, "maximum": 5, "minimum": 1} |
| `asked_topics` | array of string | no | {"maxItems": 30} |
| `tech_stack` | array of string | no | {"maxItems": 30} |
| `competencies` | array of string | no | {"maxItems": 30} |
| `previous_questions` | array of string | no | {"maxItems": 10} |
| `gap_analysis` | object | no | See type and shared rules |

## Request example

Inert synthetic JSON, accepted by both request schemas; does not invoke a provider:

```json
{
  "role": "Backend Engineer",
  "difficulty": "Medium",
  "persona": "Neutral",
  "response_style": "Detailed",
  "temperature": 0.7,
  "question_index": 1,
  "question_list_count": 1
}
```

## Response fields

Successful status: **200**. Projected from `QuestionResponse`:

| Field | Type / allowed values | Required | Backend default / constraints |
| --- | --- | --- | --- |
| `questions` | array of QuestionItem | yes | {"maxItems": 5, "minItems": 1} |
| `meta` | object | yes | See type and shared rules |
| `llm_metadata` | object | no | See type and shared rules |

## Response example

Synthetic contract fixture, not a new live-service observation:

```json
{
  "questions": [
    {
      "question": "How would you diagnose a slow backend request?"
    }
  ],
  "meta": {
    "total_questions": 1
  },
  "llm_metadata": {}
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
