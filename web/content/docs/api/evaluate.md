## Purpose and access

**POST /api/interview/evaluate**

Evaluates the current question/answer after request validation. The answer must
contain 50–2,000 characters after stripping. Relevance can exit early as off-topic;
free mode skips reference/similarity calls; other branches extract evidence, score,
validate/repair feedback and reconcile reliability. The schema illustration below
is a minimal contract-valid assessment, not a recorded or complete rich pipeline
result. Optional rich fields include trust, grounding, reliability issues and
pipeline metadata; their presence depends on the branch.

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

Backend fields are projected from `EvaluationRequest`. Strings are stripped;
unknown fields are forbidden. [Shared rules](/docs/api/types-and-validation) describe
collection defaults, injection checks and browser/backend differences.

| Field | Type / allowed values | Required | Backend default / constraints |
| --- | --- | --- | --- |
| `provider` | empty string, google, open-router, ollama, grok | no | {"default": ""} |
| `model` | string | no | {"default": "", "maxLength": 300} |
| `question` | string | yes | {"maxLength": 6000, "minLength": 1} |
| `answer` | string | yes | {"maxLength": 2000, "minLength": 50} |

## Request example

Inert synthetic JSON, accepted by both request schemas; does not invoke a provider:

```json
{
  "question": "How would you diagnose a slow backend request?",
  "answer": "I would measure latency, inspect the query plan and verify the change with representative traffic."
}
```

## Response fields

Successful status: **200**. Projected from `EvaluationResponse`:

| Field | Type / allowed values | Required | Backend default / constraints |
| --- | --- | --- | --- |
| `question` | string | yes | {"maxLength": 6000, "minLength": 1} |
| `answer` | string | yes | See type and shared rules |
| `scores` | Scores | yes | See type and shared rules |
| `overall_decision` | pass, borderline pass, borderline_pass, borderline, fail | yes | See type and shared rules |
| `feedback` | object | yes | See type and shared rules |
| `follow_up` | object | yes | See type and shared rules |

## Response example

Synthetic contract fixture, not a new live-service observation:

```json
{
  "question": "How would you diagnose a slow backend request?",
  "answer": "I would measure latency, inspect the query plan and verify the change with representative traffic.",
  "scores": {
    "relevance": 7,
    "structure": 7,
    "specificity": 7,
    "communication": 8,
    "problem_solving_approach": 6
  },
  "overall_decision": "pass",
  "feedback": {
    "summary": "Synthetic schema illustration."
  },
  "follow_up": {
    "question": "Which measurement would change your decision?"
  }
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
