# Engineering case-study inventory

Snapshot: `1b4bde7dd1079cf4fd814312245eec39d48cfeec`; 4 December 2026.
Each entry is a candidate technical narrative, not a claim of research originality. Historical test totals must retain their original scope; tests listed below were not all rerun. Individual responsibility requires separate corroboration.

## CS-01 — Evaluation reliability and off-topic handling

**Problem:** A relevant hypothetical technical answer could be treated as off-topic or penalised for lacking STAR/history/metrics. **Constraints:** Preserve score/report/provider contracts and avoid fabricated fallback scores. **Approach:** Semantic assessment of the actual question/answer, uncertain status instead of premature rejection, and question-specific criteria before evidence/scoring.

**Implementation:** `interview_app_backend/services/relevance_assessment.py:assess_relevance/validate_scoring_relevance`, `evaluation_pipeline.py:EvaluationPipeline.run`, `relevance_gate.py:build_relevance_gate_evaluation`. **Rationale/trade-off:** Distinguish relevance from answer quality; extra assessment adds latency and another uncertain model output. Conservative failures can reduce useful feedback.

**Evidence:** `doc/relevance-evaluation-fix.md` records 24 new regressions and 164 affected checks; `tests/test_relevance_regression.py::test_verbatim_release_regression_survives_pipeline_without_metrics_or_star`. **Limitation:** No independent labelled relevance benchmark or fairness evaluation. Recover exact original source attribution through `git log -- <paths>` before publishing a personal case study.

## CS-02 — Evidence grounding and confidence versus candidate verdict

**Problem:** Unsupported coaching, conflicting trust aliases and uncertain evaluations could alter the apparent performance decision. **Constraints:** Preserve supported advice and score rules. **Approach:** Evidence-first consistency checks, feedback support/repair without rescoring, canonical trust and separate confidence display.

**Implementation:** `services/evaluation_grounding.py:ground_evaluation_result`, `feedback_integrity.py:clean_feedback`, `feedback_support.py:validate_feedback_support`, `evaluation_decisions.py:apply_decision_adjustments` under `interview_app_backend/`; `shared/scoring.py:derive_overall_decision`; `web/components/feedback.tsx:Feedback`. **Trade-off:** Withholding unsupported claims may leave sparse coaching; lexical/structured evidence matching remains imperfect.

**Evidence:** `doc/evaluation-reliability-fix.md` (274 affected tests), `doc/evaluation-confidence-correction.md` (294 affected tests), `tests/test_negative_hallucination.py`, fresh `tests/test_performance_reliability_separation.py`. **Limitation:** Confidence values are not statistically calibrated probabilities; no user-outcome effect measured.

## CS-03 — Multi-provider routing and request-scoped personal keys

**Problem:** Allow existing providers/models and a user's own key without mutating global configuration or leaking keys across concurrent sessions. **Constraints:** No arbitrary destinations/new integrations; restricted overlays must stay pinned. **Approach:** Validated provider/model pairs, ContextVar binding/reset, private header forwarding, explicit hosted opt-in and trusted HTTPS origin.

**Implementation:** `config/provider_selection.py:Selection/CURRENT/create_selected_client`; `api/provider_selection.py:use_provider_selection`; `web/lib/proxy.ts:backendConfig/proxyInterview`; `interview_app_backend/llm/client.py:call_llm`. **Trade-off:** Deliberately limited catalogue requires configuration maintenance; user-selected routes suppress automatic switching while configured service paths retain their existing policy.

**Evidence:** `c80cb7a` and `411763f`; fresh `tests/test_provider_selection.py`, `tests/test_hosted_provider_selection.py`; `web/e2e/provider-selection.spec.ts`; `doc/frontend-bypass-recovery.md`. **Limitation:** No new live inference here; provider availability/billing and permanent free eligibility unproved.

## CS-04 — Legacy frontend migration with behavioural acceptance

**Problem:** Replace Streamlit with independently deployable Next.js while preserving questions, evaluations, reports and privacy. **Constraints:** Retain FastAPI/services/contracts/security; avoid resurrecting legacy state/imports. **Approach:** React session ownership, same-origin authenticated proxy, assertion migration and actual FastAPI browser fixture.

**Implementation:** `web/lib/use-interview.ts:useInterview`, `web/lib/session.ts`, `web/components/`, `web/e2e/fastapi.spec.ts`. **Trade-off:** Browser memory loses state on refresh; some old follow-up/copy/PDF designs are deferred rather than faithfully reproduced.

**Evidence:** `a6447e1`, `9ee6810`; `doc/frontend-cleanup-test-matrix.md` and `frontend-cleanup-scenarios.md`; historical closure 574 passed/30 skipped/3 deselected and 18 browser cases. **Limitation:** Reduced Python test count reflects removed framework-specific tests, not automatic quality improvement. No measured migration speed/cost benefit.

## CS-05 — Distributed admission, quotas and resource lifecycle

**Problem:** A shared bearer quota/per-process counter did not give visitor fairness or global concurrency; cancellation can outlive an HTTP response. **Constraints:** Redis failure must close access; no interview content persisted; bounded free-resource use. **Approach:** Signed opaque identity, atomic visitor/global minute/day counters and owned renewable leases using Redis time.

**Implementation:** `api/admission_scripts.py:ADMIT/RENEW/RELEASE`, `api/admission.py:Admission`, `shared/visitor_identity.py:validate`, `interview_app_backend/llm/deadline.py:provider_call`. **Trade-off:** Conservative retained leases protect concurrency but reduce temporary capacity; heartbeat/cleanup consumes Redis operations; new identities can evade per-cookie fairness.

**Evidence:** `53e5428`; `doc/anonymous-access-controls-report.md`; `doc/redis-lease-investigation.md`; `tests/test_distributed_admission_real_redis.py`, `test_lease_lifecycle.py`, `test_lease_process_recovery.py`; prior hosted `backend-controls.json`. **Limitation:** No fresh Redis process/load test; historical uncertain lease was investigated rather than assumed defective.

## CS-06 — Security and privacy across browser/server/provider boundaries

**Problem:** Prevent secret exposure and untrusted model/input data crossing trust boundaries unchecked. **Constraints:** User keys intentionally originate in the browser; content may contain CV PII. **Approach:** Zod/Pydantic bounds, origin and destination checks, no-store responses, server-owned bearer/signature/bypass, request-scoped keys and allow-listed private logging.

**Implementation:** `web/lib/proxy.ts`, `web/app/api/interview/[action]/route.ts:POST`, `api/security.py:InterviewSecurity`, `interview_app_backend/utils/private_logging.py:PrivateFields`. **Trade-off:** Pattern filters are incomplete; providers process submitted content; ephemeral state prevents recovery.

**Evidence:** Fresh provider/network tests; `tests/test_anonymous_identity_logging.py`, `tests/test_uvicorn_private_logging.py`, `web/tests/proxy.test.ts`, historical 22-response hosted privacy check. **Limitation:** No formal threat-model review, penetration test or provider-retention audit. “Keys never in client” applies to service credentials, not personal-key input.

## CS-07 — Cross-language schema/count consistency

**Problem:** Prompt, model output and frontend/backend expectations could disagree on number/shape of questions. **Constraints:** Preserve supported batch clients and one-step adaptive flow; reject partial/invalid bundles and unsafe fallbacks. **Approach:** Explicit request count, contract header/schema, exact-count validation and corrective retry reasons; Zod validates actual FastAPI responses.

**Implementation:** `shared/api_contracts.py:QuestionRequest`, `interview_app_backend/llm/question_contract.py:validate_question_response`, `services/question_retry.py:_generate_with_retry`, `web/lib/contracts.ts`, `api/interview.py:question`. **Trade-off:** Duplicated Python/TypeScript schemas require regression checks; permissive response metadata remains intentionally flexible.

**Evidence:** `doc/question-validation-fix.md`; `tests/test_question_contract_regression.py`, `web/tests/backend-contract.test.ts`; fresh `tests/test_single_question_steps.py`. **Limitation:** Count/progression tests do not establish semantic question diversity; exact 40/30/20/10 session allocation is not delivered.

## CS-08 — Cloud deployment and cross-project bypass recovery

**Problem:** Monorepo root/framework errors and project-scoped bypass credentials prevented the frontend reaching an otherwise verified backend. **Constraints:** Preserve all other secrets, owner, protection, backend and exhausted deployment budgets. **Approach:** Isolated source archives, explicit project context, manifest-bound frontend-only recovery and dedicated `BACKEND_PROTECTION_BYPASS_SECRET`.

**Implementation:** `scripts/deploy-vercel.ps1`, `scripts/recover-vercel-frontend.ps1`, `scripts/vercel/frontend_recovery.ps1`, `web/lib/proxy.ts:backendConfig`. **Trade-off:** Immutable plans/receipts make recovery more deliberate and complex; DPAPI operator inputs are Windows-specific.

**Evidence:** `b879da8`; `doc/preview-completion-results.md` stopped 401 gate; `doc/frontend-bypass-recovery.md` accepted deployment `dpl_AJ4HkxZGADrtDTJ5JzZXgWmY35Xj`; local result has `passed=true`; 18 matching frontend hashes. **Limitation:** Hosted inference was intercepted; current cloud status not checked.

## CS-09 — Production safeguards and rollback design

**Problem:** Existing Production bootstraps do not form a usable rollback pair; public UI must not expose backend docs/configuration. **Constraints:** Separate approval, one deployment per app, no inference or credential rotation, preserve Preview evidence. **Approach:** Source/operator/evidence-bound plan, one-use receipt before writes, staged protected builds and bounded public smoke before acceptance; protect frontend on failure.

**Implementation:** `scripts/release-production.ps1`; `scripts/vercel/production.ps1:Get-ReleaseEvidence/Publish-ProductionCandidate/Test-PublicFrontend`. **Trade-off:** Failure protection may cause downtime; no safe automatic bootstrap rollback. **Evidence:** `977a777`; `tests/test_production_release.py`; `doc/production-readiness-report.md` and `production-release-runbook.md`. **Limitation:** Preparation/synthetic transport only; no successful public release proved.

## CS-10 — Regression infrastructure and operational recovery

**Problem:** Browser fixture parent loss, hanging cleanup, Windows ESM paths and hidden-file differences caused unreliable verification. **Constraints:** Do not kill unrelated processes or weaken source-manifest rejection/privacy checks. **Approach:** Owned cooperative cleanup and port checks, file-URL ESM loading, isolated Git fixtures, hidden-file cleanup with explicit `-Force`.

**Implementation:** `web/tests/browser-lifecycle.ts`, `web/tests/browser-frontend.ts`, `tests/vercel_frontend_recovery_checks.ps1`. **Trade-off:** More fixture lifecycle code; Windows checks do not replace Linux CI evidence. **Evidence:** `738a54f`, `1b4bde7`; `web/tests/browser-lifecycle.test.ts`, `tests/test_frontend_bypass_recovery.py`; `doc/developer-manual.md`. **Limitation:** Latest remote Linux CI result [Needs Verification].

## Recommended publication order

Start with CS-02, CS-04, CS-05 and CS-08: these have clear failure modes, implementation invariants and preserved verification. Consolidate overlapping security/contract explanations rather than making ten repetitive articles. Use full commit hashes from `git rev-parse <short-id>` in final published narratives, disclose assistance and seek independent technical review. No claimed original algorithm, controlled performance improvement or societal effect is supported solely by these case studies.
