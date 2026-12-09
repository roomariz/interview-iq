# Requirements traceability matrix

7 December portfolio supplement: [final route/source coverage](../../documentation-portal/portfolio/final-documentation-coverage-matrix.md)
and [claim-level verification](../../documentation-portal/portfolio/engineering-case-study-verification-matrix.md)
extend publication evidence to 75 approved routes. Original requirement clauses and
their historical implementation statuses below are retained; case studies do not
convert unmet requirements or external gates into passes.

7 December documentation supplement: the advanced route/requirement/source/test
projection is maintained in [advanced coverage](../../documentation-portal/advanced/advanced-documentation-coverage-matrix.md).
AI evaluation references FR-4.1; security/API references NFR-4; testing/operations
references NFR-2. These associations do not change original requirement status or
establish external acceptance. Historical audit dispositions below remain preserved.

Snapshot: `1b4bde7dd1079cf4fd814312245eec39d48cfeec`; 4 December 2026.
Primary source for every original ID below: `doc/product_requirement/product-requirements.md` (FR/NFR headings). All **30 FR and five NFR IDs** are retained. Individual clauses are addressed within each row; a partial status must not be interpreted as whole-requirement acceptance.

Verification: **S** = directly source-traced; **T** = associated test exists/read, not rerun here; **E** = relevant cases executed in this audit (52-case selection in verification log); **H** = historical acceptance only; **U** = [Needs Verification] runtime/empirical result. “Not found” concerns the active routed application, not proof that no utility implements any related operation.

Path abbreviations expand to repository-relative directories: **W**=`web/`; **A**=`api/`; **S**=`shared/`; **B**=`interview_app_backend/`; **T**=`tests/`; **P**=`doc/product_requirement/`. Tests named after `::` are test cases; other references denote files/symbols. Original specifications are requirements, not false statements merely because a clause is unmet.

| Original ID / requirement | Implementation files and symbols | Associated tests/cases | Implementation / verification | Inconsistency, limitation and recommended action |
|---|---|---|---|---|
| FR-1.1 Role | W/components/setup.tsx:Setup; W/lib/session.ts:defaultSettings; B/services/question_sequence.py:build_question_prompt_context | T/test_role_based_question_generation.py; W/tests/session.test.ts | Implemented core; S/T/H | Validated template fallbacks exist, so “no static question bank” must not imply every result is a live generation. Document mode/fallback. |
| FR-1.2 Difficulty | W/components/setup.tsx:Setup; B/services/question_sequence.py:QUESTION_SEQUENCE; S/scoring.py:derive_overall_decision | T/test_question_control_layer.py::TestQuestionControlLayer::test_prompt_context_exposes_internal_focus_area | Partial; S/T | Enum/configuration and prompt shifts exist; verdict thresholds do not depend on selected difficulty. Reconcile promised scoring thresholds. |
| FR-1.3 Persona | W/components/setup.tsx:Setup; B/llm/prompts/question_generation_prompt.py:build_question_generation_prompt | T/test_question_generation.py::TestQuestionGeneration::test_build_question_generation_prompt_includes_structured_fields | Partial; S/T/U | Persona informs generation; evaluate receives no persona. Stable evaluation tone per persona is not proved. |
| FR-1.4 JD | W/components/setup.tsx:Setup; A/interview.py:context/question; B/cv/job_description.py:parse_job_description | T/test_job_description_parsing.py; T/test_gap_analysis.py | Partial; S/T/H | Pasted text exists; upload absent; evaluation envelope lacks JD. State supported input and propagation. |
| FR-1.5 Response style | W/lib/contracts.ts:questionRequest; B/llm/prompts/question_generation_prompt.py:build_question_generation_prompt | T/test_question_generation.py; W/tests/session.test.ts | Partial; S/T | Generation receives style; evaluate accepts question/answer/selection only. Do not claim a style-specific evaluation rubric. |
| FR-1.6 Temperature | W/components/setup.tsx:Setup; W/lib/contracts.ts:questionRequest; S/api_contracts.py:QuestionRequest | T/test_interview_api.py::test_invalid_question_inputs | Partial; S/T | 0.7 default and bounded input exist; settings may be changed via Back to Setup, without a new-session-only policy. Clarify lifecycle. |
| FR-1.7 CV | W/components/setup.tsx:Setup; B/cv/parser.py:parse_cv; B/cv/extractor.py:extract_cv_text | T/test_cv_parsing.py; T/test_validation.py | Partial; S/T/H | Pasted text/regex skills and contacts only. PDF/LLM projects/impact/certifications/review editor not delivered. Preserve as planned; correct backlog ticks. |
| FR-2.1 Initial/adaptive questions | A/interview.py:question; B/services/question_session_requests.py:get_next_question_for_session; W/lib/session.ts:applyFeedback | T/test_single_question_steps.py::test_five_question_session_generates_one_question_per_step; T/test_question_control_layer.py | Partial; S/E/T | One adaptive request per step and focus changes verified; continuous performance-controlled difficulty is not demonstrated. Fall back only through validation. |
| FR-2.2 Question presentation | W/components/interview-app.tsx:InterviewApp; W/sidebar configuration; B/services/question_quality.py:validate_question | T/test_question_generation_scenarios.py; W/e2e/interview.spec.ts | Implemented core; S/T/H | Scenario constraints and metadata exist; live question realism/quality U. Keep quality claims bounded. |
| FR-2.3 Follow-up loop | B/services/evaluation_pipeline.py:_ground_follow_up; S/question_followup.py:question_bound_followup; W/components/feedback.tsx:Feedback | T/test_performance_reliability_separation.py::test_live_followup_probes_a_specific_decision | Partial; S/T | Grounded probe displayed; no UI action to answer it or three-follow-up counter. F02; mark loop planned. |
| FR-2.4 Five base questions | config/model_profiles.py:get_question_count; W/lib/use-interview.ts:next | T/test_single_question_steps.py; W/e2e/interview.spec.ts | Partial; S/E/T/H | Free model sessions are three; non-free five. No separate follow-up count. Document variable session length. |
| FR-2.5 40/30/20/10 allocation | B/llm/question_contract.py:distribution_for; B/services/question_distribution.py:get_weighted_distribution | T/test_question_contract_regression.py::test_schema_enforces_requested_count_and_distribution; T/test_question_distribution.py | Partial; S/T | Utilities are not proof of mandated session allocation; enforced bundle cycles five categories. F04; distinguish algorithm paths. |
| FR-3.1 Submit/validate/preserve | W/components/interview-app.tsx:InterviewApp; W/lib/use-interview.ts:submit; S/api_contracts.py:EvaluationRequest | T/test_interview_api.py::test_invalid_answer_does_not_reach_evaluator; W/e2e/interview.spec.ts | Partial; S/T/H | 50–2,000 trimmed characters, counter and retry preservation exist; no refresh recovery/full metadata evaluation envelope. |
| FR-3.2 Inline relevance guard | B/services/relevance_assessment.py:assess_relevance; B/services/relevance_preclassifier.py:classify_relevance; W/lib/contracts.ts:safeInput | T/test_relevance_regression.py; T/test_out_of_scope_evaluation.py | Partial; S/T/H | Semantic relevance runs after submit; typing guards length/injection, not live semantic classification or progressive guidance. |
| FR-3.3 Injection/spam | S/api_contracts.py:RequestModel.reject_instructions; W/lib/contracts.ts:safeInput; B/utils/validation.py:block_prompt_injection | T/test_validation.py; W/tests/proxy.test.ts | Partial; S/T | Bounded inputs/pattern guards exist; no demonstrated entropy classifier or repeated-attempt session reset. Avoid prevention guarantees. |
| FR-3.4 Submitted answer visible | W/components/feedback.tsx:Feedback; W/components/interview-app.tsx example view; W/lib/session.ts:Session | W/e2e/scenarios.spec.ts; W/tests/presentation.test.ts | Partial; S/T/H | Read-only original is available in JSON and example view; not persistently rendered as a dedicated original-answer panel across feedback/follow-up screens. |
| FR-4.1 Five scores | S/api_contracts.py:Scores; B/llm/parser.py:ScoreSchema; W/lib/contracts.ts:scoresSchema | T/test_evaluation_parser.py::TestEvaluationParser::test_parse_json_response_rejects_missing_dimensions; W/tests/acceptance.test.ts | Implemented; S/T/H | Schema enforcement proves score shape/range, not accuracy or fairness. |
| FR-4.2 Verdict | S/scoring.py:derive_overall_decision; B/services/evaluation_decisions.py:apply_decision_adjustments | T/test_performance_reliability_separation.py::test_low_confidence_never_changes_candidate_verdict | Implemented deterministic rule; S/E | Five-score mean plus reasoning floor; no separate relevance weighting. State exact rule rather than informal weighting. |
| FR-4.3 Diagnostic feedback | B/services/evaluation_service.py:evaluate_answer; B/services/feedback_integrity.py:clean_feedback; W/components/feedback.tsx:Feedback | T/test_feedback_integrity_regression.py; T/test_negative_hallucination.py | Partial; S/T/H | Unsupported coaching withheld; 2–4 items not guaranteed; examples disabled free mode. Explain conservative empty results. |
| FR-4.4 Prompt strategies | config/prompts_config.py; B/llm/prompts/evaluation.py; B/llm/prompts/question_generation_prompt.py | T/test_question_contract_regression.py::test_prompt_has_one_unambiguous_exact_count | Partial; S/T | Structured prompts/schema demonstrated; no proof of rotating strategies, production few-shot default or explicit chain-of-thought experiment. |
| FR-4.5 Persona feedback tone | A/interview.py:evaluate; S/api_contracts.py:EvaluationRequest | T/test_backend_llm_integration.py::test_evaluation_runs_existing_pipeline_with_mocked_llm_json | Planned tone propagation; S/T/U | Persona not in evaluation request. Do not infer tone support from question-generation persona alone. |
| FR-4.6 Reasoning | B/services/evaluation_signals.py:classify_reasoning_depth; B/services/evaluation_service.py:evaluate_answer | T/test_evaluation_calibration_levels.py::TestCalibrationLevels::test_reasoning_depth_affects_trust_level | Implemented heuristic/model assessment; S/T | No independent human-agreement benchmark. Document limitations. |
| FR-4.7 Why feedback | B/services/feedback_repair.py:criteria_for_type; W/components/feedback.tsx:Feedback | T/test_performance_reliability_separation.py; W/tests/presentation.test.ts | Implemented core; S/E/T | Display depends on supported available fields, not guaranteed advice. |
| FR-4.8 CV/JD gaps | B/services/gap_analysis_service.py:analyse_gaps; A/interview.py:context/question | T/test_gap_analysis.py; T/test_followup_generator.py | Partial; S/T | Matching/missing skills and generation context exist; active evaluation follow-up receives Q/A, browser summary omits dedicated gap/CV summary. |
| FR-5.1 Per-answer report | W/components/feedback.tsx:Feedback; W/lib/session.ts:downloadJSON; B/services/report_service.py:build_pdf_report | T/test_report_service.py::TestReportService::test_build_report_returns_downloadable_json_report; W/e2e/interview.spec.ts | Partial; S/T/H | Browser JSON only, fixed filename, no guaranteed CV/gap profile. PDF helper is not browser export. |
| FR-5.2 Summary | W/lib/session.ts:buildSummary; W/components/summary.tsx:Summary | W/tests/session.test.ts; W/tests/presentation.test.ts; T/test_session_summary.py | Partial; S/T/H | Current averages/notes/recap/JSON exist; no validated readiness rating, PDF or prioritised gap roadmap. |
| FR-5.3 Visual reports | W/components/feedback.tsx:Feedback; W/components/summary.tsx:Summary | W/tests/presentation.test.ts; W/e2e/interview.spec.ts | Partial; S/T | Meters/progress exist; radar, multi-session trends and advanced chart reports planned. |
| FR-6.1 Session persistence | W/lib/session.ts:initialSession; W/lib/use-interview.ts:useInterview; W/lib/visitor.ts | W/e2e/interview.spec.ts mobile/tab/refresh case | Partial; S/T/H | Ephemeral isolated React state; no inactivity expiry/recovery store. Cookie one-day expiry is not interview-state expiry. |
| FR-6.2 Sidebar | W/components/interview-app.tsx:InterviewApp; W/app/globals.css | W/e2e/interview.spec.ts | Implemented current screens; S/T/H | Hidden on welcome; stability/accessibility beyond available tests U. |
| FR-6.3 Restart | W/lib/use-interview.ts:reset; W/lib/session.ts:initialSession | W/e2e/interview.spec.ts restart cancellation; W/e2e/provider-selection.spec.ts | Partial; S/T/H | Clears settings/key/state without confirmation; Back to Setup is the preserving action. F05. |
| NFR-1 Performance | B/llm/deadline.py:Deadline; A/configuration.py:BackendConfig.load; W/lib/use-interview.ts busy state | T/test_backend_deadlines.py | Partial controls; S/T/U | 150-second application budget is not <8/<10-second latency evidence; 200 ms UI/<2-second load unmeasured. Design reproducible benchmarks. |
| NFR-2 Reliability | W/lib/use-interview.ts:run/cancel; A/errors.py:provider_error; A/admission.py:Admission | T/test_backend_deadlines.py; T/test_lease_lifecycle.py; W/e2e/fastapi.spec.ts | Partial; S/T/H/U | Retries/cancellation/fail-closed paths exist; 99% uptime and refresh recovery not proved. Distinguish resilience from SLA. |
| NFR-3 Scalability | A/admission_scripts.py:ADMIT; A/admission.py:Admission; vercel.json | T/test_distributed_admission_real_redis.py; T/test_lease_process_recovery.py | Partial architecture; S/T/H/U | Four active leases and rate ceilings are guards, not 1,000-session capacity proof or predictable monetary cost. |
| NFR-4 Security/privacy | A/security.py:InterviewSecurity; S/visitor_identity.py:validate; W/lib/proxy.ts:proxyInterview; B/utils/private_logging.py | T/test_hosted_provider_selection.py; T/test_network_isolation.py; W/tests/proxy.test.ts | Implemented controls / partial assurance; S/E/T/H/U | Personal keys necessarily enter client tab memory; no universal jailbreak prevention/provider retention guarantee. Unwired tracker utility writes disk if invoked. Explain active path. |
| NFR-5 Accessibility | W/components/*.tsx labelled controls/ARIA; W/app/globals.css | W/e2e/interview.spec.ts mobile layout; W/e2e/scenarios.spec.ts | Partial; S/T/U | No WCAG 2.1 AA conformance audit or screen-reader assessment found. Perform dedicated keyboard/contrast/assistive-technology review. |

## Additional requirements without original IDs

Audit IDs below are local trace identifiers, not replacements for original specifications. Their sources are `agents/project_rules.md`, current manuals, deployment records and `.github/workflows/ci.yml`.

| Audit ID | Requirement/source | Code / associated test | Status, limitation and action |
|---|---|---|---|
| AX-01 | Signed visitor/global quotas, production Redis | A/configuration.py:BackendConfig.load; A/admission_scripts.py:ADMIT; T/test_distributed_admission.py | S/T/H; fail closed; real Redis not executed today. Preserve separate runtime gate. |
| AX-02 | Owned distributed leases | A/admission.py:Admission; T/test_lease_lifecycle.py; T/test_lease_process_recovery.py | S/T/H; 330-second lease/30-second renew; uncertain in-flight sync work retains capacity. |
| AX-03 | Personal provider/model/key selection | config/provider_selection.py:Selection; A/provider_selection.py:use_provider_selection; W/components/provider-settings.tsx:ProviderSettings | S/E/T/H; allowed existing models, header-only key forwarding, restricted overlays deny selection. Model availability U. |
| AX-04 | Backend-owned demonstration metadata | A/runtime_mode.py:mock_mode; W/lib/session.ts:buildSummary; T/test_runtime_mode.py; W/tests/runtime-mode.test.ts | S/T/H; ordinary mode label is not proof of real provider success. |
| AX-05 | Approval/receipt-bound deployment | scripts/deploy-vercel.ps1; scripts/vercel/deployment.ps1; T/test_vercel_deployment_script.py | S/T/H; local static evidence and historical protected Preview only. |
| AX-06 | Production safeguards/rollback | scripts/release-production.ps1; scripts/vercel/production.ps1:Get-ReleaseEvidence; T/test_production_release.py | S/T/H; prepared, not executed; public smoke and usable rollback pair unproved. |
| AX-07 | Isolated free-model budgets | deployment/free_model_budget.py:reserve; deployment/free_model_transport.py:install; T/test_free_model_isolation.py | S/T/H; historical route failed 429; free naming is not permanent billing assurance. |
| AX-08 | Two-job reproducible CI | .github/workflows/ci.yml; web/package-lock.json; scripts/check_dependency_manifests.py | S/current manifests; Linux job result U; no remote CI queried. |

Coverage is complete at original-ID level. Subclauses with missing delivery remain explicitly partial/planned; no nonexistent acceptance test is represented as passing.

## Edge-case requirements without original formal IDs

Source: `doc/product_requirement/edge-cases--security-considerations.md`, original numbered headings retained below. References use the directory legend above. These add clause-level coverage, not new product scope.

| Original edge-case heading | Active implementation / associated test | Assessment and action |
|---|---|---|
| 1 Off-Topic Input | B/services/relevance_assessment.py; T/test_relevance_regression.py | Post-submit semantic gate exists; live typing warning/prevention remains partial. |
| 2 Prompt Injection Attempt | S/api_contracts.py:RequestModel.reject_instructions; T/test_validation.py | Pattern filtering exists; classifiers and prevention guarantees not demonstrated. |
| 3 Extremely Short Answer | S/api_contracts.py:EvaluationRequest; T/test_interview_api.py | HTTP min50; B/utils/validation.py helper min40. Document public boundary. |
| 4 Extremely Long Answer | W/components/interview-app.tsx; T/test_interview_api.py | UI/HTTP max2000; current counter/error copy may differ from design. |
| 5 API Timeout | A/security.py:InterviewSecurity; T/test_backend_deadlines.py | Controlled deadlines/errors/retry exist; no <10s provider SLA. |
| 6 API Error Response | A/errors.py:provider_error; W/lib/proxy.ts; T/test_interview_api.py | Sanitised errors; exact UI wording differs, no upstream details. |
| 7 Network Disconnection | W/lib/use-interview.ts:run; W/e2e/interview.spec.ts | Mounted state/retry preservation; no refresh recovery. |
| 8 Browser Close / Tab Refresh | W/lib/session.ts:initialSession; W/e2e/interview.spec.ts | State clears as documented in current edge-case text. |
| 9 Identical Consecutive Answers | EvaluationRequest has no previous answer; question_similarity guards questions | Answer-history similarity warning [Not Found] in active evaluation path; do not substitute question-duplicate tests. |
| 10 Model Non-Compliance | B/llm/parser.py; B/services/question_retry.py; T/test_evaluation_parser_repair.py | JSON validation/repair and bounded retries exist; exact attempt count varies by task/profile. |
| 11 CV Extraction Failure | B/cv/extractor.py identity; B/cv/parser.py; T/test_cv_parsing.py | Text parsing exists; LLM/upload extraction error flow planned. |
| 12 CV-JD Mismatch | B/services/gap_analysis_service.py:analyse_gaps; T/test_gap_analysis.py | Missing skills found; 80% teaching allocation/career-pivot guidance [Not Found] in active route. |
| 13 CV Claims Unverifiable | Active evaluate receives question/answer/selection only | Seniority mismatch coaching [Not Found]; no test proving this combined CV/answer inference. |
| 14 PDF Encoding Issues | No browser upload/PDF extraction action | Planned; no current encoding/OCR acceptance evidence. |
| 15 Reasoning on Obvious Answers | B/services/evaluation_service.py; T/test_evaluation_calibration_levels.py | Reasoning criteria exist; example exact2/10 is illustrative, not universal deterministic scoring. |

Feature-list coverage: `features.md` items1–9 map to FR-1/2/3/4/5/6 above;10–14 to FR-1.4/1.7/2.5/4.8;15–18 to FR-4.6/4.7/5;19–21 and23–24 (accounts/database/dashboard/history/team) are planned/unwired;22 model selection maps to AX-03 and is implemented. Use-case stories and growth targets do not create evidence of actual users or impact.


## Final release verification — 7 December 2026

The75-route [final source audit](../../documentation-portal/release-readiness/documentation-code-audit.md)
rechecks source/symbol/test/requirement links and preserves every implemented/planned distinction
above. RealRedis/localLinux evidence now exists for named scenarios; uploads/PDF/history,
human score validation and current hosted configuration are not promoted to implemented/pass.
See the [release gates](../../documentation-portal/release-readiness/release-gates.md).
