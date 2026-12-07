## From setup to the next question

The browser owns session progress. The backend has no durable interview session:
each request carries configuration, question index and recent context. This keeps
service requests independent but makes caller-supplied history incomplete evidence
of what a person has already seen.

![Generation branches: Validated setup and recent history build a plan; a client invokes generation and validates the bundle, while unavailable clients use validated templates; failure returns an error.](/docs-assets/generation-branches.svg)

Text equivalent: validate request → build plan → choose available client or template
path → parse/check count, quality, grounding and duplicates → return or fail.

## Control flow and boundaries

1. `questionRequest` validates browser input; the proxy checks JSON, origin, size
   and instruction markers. FastAPI repeats schema validation after authentication
   and, for signed visitors, before distributed admission.
2. `api.interview.question` accepts one step or the configured legacy batch count.
   A free model's accepted legacy count is one, even though its session limit is three.
3. `get_next_question_for_session` builds a question plan from role, index, CV/JD,
   topics and previous questions. The sequence saturates at its last step rather
   than cycling indefinitely.
4. The prompt requests an exact bundle count. When the client is unavailable,
   validated templates are considered; a template that fails validation is rejected.
5. `_generate_with_retry` parses and filters generated items, checks context,
   unsupported technologies, quality and duplication, and may retry or use validated
   fallback. It must not pad an invalid bundle merely to satisfy count.
6. FastAPI validates `QuestionResponse`, verifies exact count and rebuilds
   distribution metadata. The proxy also rejects a response count mismatch.
7. `useInterview` accepts only the current request generation and advances tab state.
   Reset/restart invalidates stale requests, preventing late responses restoring old state.

## Implemented adaptation

`QUESTION_SEQUENCE` moves through role baseline, CV, JD alignment, gap and deep-dive
intent. `build_question_prompt_context` falls back between CV/JD/role context when
recognised keywords are missing. It retains at most three normalised previous
questions for the plan. Topic and semantic-similarity checks discourage repeats.
The declared `difficulty_shift` is planning metadata; it is not proof of a measured,
score-driven difficulty controller.

The browser sends recent questions/topics, not a comprehensive learned candidate
profile. Generated feedback includes a question-bound probe. That probe is coaching;
the normal next-question action generates another session step. There is no separate
public follow-up endpoint or implemented longitudinal reinforcement-learning policy.
Named internal follow-up services do not establish an additional routed UI workflow.

## Failure modes and trade-offs

Missing provider credentials can enter a template path; provider/schema/quality
failures can exhaust retries. Templates still need context and quality validation.
An error produces no accepted new question. Repeated wording checks are heuristics,
not guarantees of semantic diversity. Mocked numbered scenarios test progression,
not real generated variety or integration quality.

Independent per-step requests avoid storing CV/answers in a service database, but
resend context and incur request/provider latency. An admission slot applies to an
HTTP request, not to the total number of model calls within it. Cancellation may
leave a synchronous provider call running; lease release waits for tracked transports.

## Source and verification

`web/lib/session.ts#questionPayload`, `web/lib/use-interview.ts`,
`api/interview.py#question`, `question_session_requests.py`, `question_sequence.py`,
`question_retry.py`, `question_bundle.py` and `question_similarity.py` define this flow.
Service filenames are under `interview_app_backend/services/`.

`test_single_question_steps.py`, `test_question_sequence_progression.py`,
`test_question_contract_regression.py` and frontend lifecycle tests exercise step,
count, history and stale-response behaviour with mocks. Live question diversity,
provider availability and educational outcomes remain unverified here.
