## Authoritative contracts

`shared/api_contracts.py` defines strict Pydantic request models and backend response
models. `web/lib/contracts.ts` independently defines Zod request/response validators.
These are compatible for the exercised fixtures, not a single generated schema.
The proxy validates both incoming browser data and returned backend JSON.

| Shared field family | Constraints after trimming |
| --- | --- |
| Short text / selected model | At most 300 characters |
| Question | 1–6,000 characters |
| CV and JD context | At most 20,000 characters each |
| Answer for evaluation | 50–2,000 characters |
| Answer for example | 1–2,000 characters |
| Topics, technology and competencies | At most 30 short strings |
| Previous questions | At most 10 question strings |
| Question index / list count | Integers 1–10 / 1–5; route imposes an additional exact-count rule |
| Temperature | Finite number 0–1 |
| Core scores | Five required integers 0–10 |

Request fields are optional only where declared/defaulted. Omitted values and JSON
null are different: these request schemas do not generally accept null for optional
strings/lists. Empty strings can be allowed where a non-empty bound is absent.
`gap_analysis` is a string-keyed arbitrary object but recursive safety limits apply.
Output records such as feedback permit variable fields; they are not fully typed
proof of every rich evaluation invariant.

## Enumerations and defaults

Provider names are empty/unselected, `google`, `open-router`, `ollama` or `grok`.
Question options: Easy/Medium/Hard, Friendly/Neutral/Strict and Concise/Detailed.
Evaluation decisions accept pass, fail and the legacy borderline spellings
`borderline pass`, `borderline_pass`, `borderline`. Output finalisation/presentation
normalises those aliases; consumers must not invent additional decisions.

Backend question defaults include Medium, Neutral, Detailed, temperature 0.7,
index one and count one. List/object default factories create empty values.
Context defaults to empty CV/JD and question type `auto`. Per-action tables give
the backend's field-required status; this does not imply the browser omits the same
fields successfully.

## Nested response fields

| Model / field | Structure and bounds |
| --- | --- |
| ProviderOption.provider | One of four non-empty provider names |
| ProviderOption.models | Backend array of short strings; browser requires non-empty strings/list |
| QuestionItem.question | Required trimmed question, 1–6,000 characters; other item fields allowed |
| Scores | All five named core integers required, 0–10; extra backend scores also bounded integers |
| QuestionResponse.meta | Required arbitrary object; route rebuilds total/count distribution |
| QuestionResponse.llm_metadata | Defaults empty; backend values string, integer or null |
| EvaluationResponse.feedback / follow_up | Required arbitrary objects; rich invariants are service responsibilities |
| ErrorResponse.error | Required object with string code and message |

An arbitrary object is not proof of complete coaching. Minimal response examples
illustrate the accepted HTTP schema; branch-specific output processing supplies
richer support, trust and pipeline fields.

## Verified differences

| Difference | Consequence |
| --- | --- |
| Backend question settings have defaults; Zod requires difficulty/persona/style/temperature/index/count | Minimal backend payloads are not necessarily valid browser submissions |
| Backend `RequestModel` accepts provider/model; browser catalogue request is strict empty object | Catalogue discovery uses `{}` at the browser boundary |
| Python scores permit extra bounded integer dimensions; Zod core-score object strips extras | Legacy extra scores do not enter the five-dimension browser calculation |
| Python provider option model list permits empty; Zod requires at least one model and non-empty names | An allowed backend response can still be rejected by the proxy |
| Backend `llm_metadata` limits values to string/int/null; Zod accepts arbitrary values there | Frontend validation alone cannot prove backend response compatibility |
| Browser injection pattern accepts extra optional wording; Python uses specific marker strings | Deny sets overlap but are not mathematically identical |
| Most backend response models are non-strict; Zod response types do not generally coerce | Some Pydantic-coercible fixture values would fail at the proxy |

These are documented compatibility limits. No production schema or AI behaviour was
changed to make the prose match. HTTP request models forbid unknown fields; several
output models allow/preserve extras while Zod strips extras in ordinary objects.
The evaluation top-level response preserves unknown rich fields on both sides.

## Evolution and verification

Change both language contracts deliberately, update source-derived field tables and
run schema/example and real-ASGI bridge tests. Additive response fields can still
be lost by a stripping validator; changing a default can alter admitted behaviour.
Avoid claiming full equivalence merely because one happy path passes.

The documentation verifier compares request/response field inventories and request
constraints with current Pydantic metadata, validates all JSON fixtures, checks
OpenAPI path/method inventory and exercises negative mismatches. Frontend tests
validate the same fixtures through Zod and the real proxy/FastAPI bridge uses
synthetic provider services. Live Redis/provider guarantees remain separate.
