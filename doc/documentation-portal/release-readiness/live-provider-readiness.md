# Live-provider verification readiness

7 December 2026, Europe/Berlin. `frontend-update`, source base `1b4bde7dd1079cf4fd814312245eec39d48cfeec`. Unreleased working tree; assisted self-review, not independent certification. Raw evidence: `.verification-local/release-readiness/` (excluded from publication).

**No live inference performed.** Existing OpenRouter/direct Google/xAI/Ollama integrations
are retained; unit fixtures exercise adapters/selection without current availability proof.
Do not assume universal schema compatibility, free availability or equivalent model behaviour.

Future separately authorised protocol: select one existing exact provider/model revision,
confirm account route/cost/retention and free-only restrictions where required; agree a hard
attempt budget including retries, rate limits and stop conditions before installing credentials.
Use only synthetic role/CV/JD/question/answer data. Never use Production credentials or paid
fallback. Record model/date/settings/prompt version/raw sanitised outputs and each attempt.

| Scenario | Offline reference | Live acceptance proposal |
| --- | --- | --- |
| One adaptive question | question_contract/count/duplicate tests | Exact requested schema/count, actual novelty assessed by reviewers |
| Strong/weak/hypothetical technical answers | evaluation calibration examples | Blind rubric scoring and documented reviewer disagreement, no STAR requirement for hypotheticals |
| Off-topic and uncertain relevance | relevance/grounding regressions | Supported question-bound decision, no invented quote/evidence |
| Unsupported evidence/conflicting confidence | trust/performance separation tests | Quotes grounded, aliases reconciled, verdict separate from uncertainty |
| Malformed/refusal/timeout/provider failure | parser, retry, deadline/provider tests | Bounded correction, safe stable error and no hidden paid fallback |
| Repeatability | repeated fixed synthetic cases | Record variance and limits; pre-agree tolerances with human raters |

Existing reproducible offline harness is `pytest` with network guards and synthetic provider
fixtures, plus15documentation examples and mocked real proxy/FastAPI browser workflows.
It establishes software branch behaviour, not empirical relevance/score accuracy or confidence
calibration. A human-labelled, blinded, repeated benchmark with agreed sample size and scoring
criteria remains necessary before any quality claim. Live gate requires separate authorisation;
a documentation-only frontend release need not change the already operating AI service.
