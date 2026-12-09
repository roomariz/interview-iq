# Documentation consistency matrix

Snapshot: `1b4bde7dd1079cf4fd814312245eec39d48cfeec`; 4 December 2026.

Every one of 99 tracked Markdown documents receives a disposition below. Status is at document/claim-family level; it does not certify every sentence. Material discrepancies have finding IDs in `repository-audit-report.md`; all original FR/NFR clauses are addressed in the traceability matrix. Historical labels are credited. Current runtime claims were traced; old numeric results remain recorded evidence, not fresh passes.

Classification vocabulary: Verified; Partially verified; Inaccurate; Outdated; Historical; Planned but not implemented; Unsupported claim; Broken reference; Requires runtime verification. An unexecuted outcome is [Needs Verification]; absent support is [Not Found]; external assertions are [Unverified]. Multiple statuses can apply; the table uses the dominant disposition.

## Document register

| Repository-relative document | Classification | Evidence / qualification |
|---|---|---|
| `AGENTS.md` | Partially verified | Current roots/rules agree with api/index.py and web/; decision rows are history; F12 size-rule violations exist elsewhere. |
| `README.md` | Outdated | F01/F13: Node 24, trusted-origin opt-in and providers endpoint; web/package.json; web/lib/proxy.ts:backendConfig; api/interview.py. |
| `agents/general_rules.md` | Verified | Applicable policy, not implementation evidence; F12 checks the size rule. |
| `agents/project_rules.md` | Verified | Current architecture and runtime pins traced to api/configuration.py, pyproject.toml and proxy.ts. |
| `agents/prompts/sr-backend-engineer.md` | Planned but not implemented | Agent role/template guidance, not evidence that databases/migrations or all listed expertise exist in this app. |
| `agents/prompts/sr-frontend-engineer.md` | Planned but not implemented | Agent role/template guidance, not evidence that databases/migrations or all listed expertise exist in this app. |
| `doc/anonymous-access-controls-report.md` | Historical | api/admission.py/admission_scripts.py/rate_limit.py; tests/test_distributed_admission*.py and test_lease*.py; current runtime needs separate Redis proof. |
| `doc/anonymous-access-preview-proposal.md` | Historical | api/admission.py/admission_scripts.py/rate_limit.py; tests/test_distributed_admission*.py and test_lease*.py; current runtime needs separate Redis proof. |
| `doc/anonymous-access-verification.md` | Historical | api/admission.py/admission_scripts.py/rate_limit.py; tests/test_distributed_admission*.py and test_lease*.py; current runtime needs separate Redis proof. |
| `doc/anonymous-rate-limit-proposal.md` | Historical | api/admission.py/admission_scripts.py/rate_limit.py; tests/test_distributed_admission*.py and test_lease*.py; current runtime needs separate Redis proof. |
| `doc/backend-production-readiness.md` | Partially verified | Runtime/deploy configuration present in pyproject.toml/vercel.json; hosted readiness is not established by configuration. |
| `doc/backend-readiness-file-inventory.md` | Historical | scripts/deploy-vercel.ps1 and scripts/vercel/ helpers; corresponding tests/test_vercel_deployment_script.py, historical source/receipt scope only. |
| `doc/backend-readiness-test-results.md` | Historical | scripts/deploy-vercel.ps1 and scripts/vercel/ helpers; corresponding tests/test_vercel_deployment_script.py, historical source/receipt scope only. |
| `doc/backlog/README.md` | Partially verified | Planning/index conventions; task ticks are not current implementation evidence; inspect active UI/services. |
| `doc/backlog/advanced-evaluation.md` | Partially verified | Grounding/verdict controls exist; deterministic LLM output, rich PDF/recovery completion cannot be inferred. F06/F07. |
| `doc/backlog/growth-and-extensions.md` | Planned but not implemented | Future accounts/history/cohorts; ImprovementTracker utility not wired into API or browser session. |
| `doc/backlog/mvp.md` | Partially verified | Current core loop exists; checkboxes include historical frontend assumptions; api/interview.py and current Feedback are controlling. |
| `doc/backlog/personalisation.md` | Inaccurate | F03/F04: completed PDF upload/end-to-end personalisation/weighted allocation ticks not supported by Setup, extractor and active contracts. |
| `doc/bearer-diagnostic-preview.md` | Historical | scripts/deploy-vercel.ps1 and scripts/vercel/ helpers; corresponding tests/test_vercel_deployment_script.py, historical source/receipt scope only. |
| `doc/dependency-additional-advisories.md` | Historical | requirements-backend.txt and pyproject.toml; current manifest/pip checks pass, historical advisory counts are not a fresh security audit. |
| `doc/dependency-advisory-inventory.md` | Historical | requirements-backend.txt and pyproject.toml; current manifest/pip checks pass, historical advisory counts are not a fresh security audit. |
| `doc/dependency-security-review.md` | Historical | requirements-backend.txt and pyproject.toml; current manifest/pip checks pass, historical advisory counts are not a fresh security audit. |
| `doc/developer-manual.md` | Partially verified | Code ownership/setup/privacy traced; historical acceptance and operator instructions require original plans, not automatic replay. |
| `doc/evaluation-confidence-correction.md` | Historical | interview_app_backend/services/evaluation_pipeline.py, evaluation_grounding.py, evaluation_decisions.py and relevance_assessment.py; matching regression modules exist. |
| `doc/evaluation-reliability-fix.md` | Historical | interview_app_backend/services/evaluation_pipeline.py, evaluation_grounding.py, evaluation_decisions.py and relevance_assessment.py; matching regression modules exist. |
| `doc/final-deployment-readiness.md` | Historical | scripts/deploy-vercel.ps1 and scripts/vercel/ helpers; corresponding tests/test_vercel_deployment_script.py, historical source/receipt scope only. |
| `doc/free-model-preview-replacement-proposal.md` | Historical | deployment/free_model_transport.py/free_model_budget.py and Redis endpoint guard; recorded 429/preflight stops remain failures, not live quality passes. |
| `doc/free-model-verification-execution.md` | Historical | deployment/free_model_transport.py/free_model_budget.py and Redis endpoint guard; recorded 429/preflight stops remain failures, not live quality passes. |
| `doc/free-model-verification-proposal.md` | Historical | deployment/free_model_transport.py/free_model_budget.py and Redis endpoint guard; recorded 429/preflight stops remain failures, not live quality passes. |
| `doc/free-model-verification-results.md` | Historical | deployment/free_model_transport.py/free_model_budget.py and Redis endpoint guard; recorded 429/preflight stops remain failures, not live quality passes. |
| `doc/frontend-bypass-recovery.md` | Historical | web/lib/proxy.ts; scripts/vercel/frontend_recovery.ps1; selected local result passed=true; 18 current frontend hashes match. |
| `doc/frontend-cleanup-acceptance.md` | Historical | web/lib/use-interview.ts/session.ts; web/e2e/fastapi.spec.ts; migration/acceptance inventories. Historical totals scoped to original snapshot. |
| `doc/frontend-cleanup-files.md` | Historical | web/lib/use-interview.ts/session.ts; web/e2e/fastapi.spec.ts; migration/acceptance inventories. Historical totals scoped to original snapshot. |
| `doc/frontend-cleanup-log.md` | Historical | web/lib/use-interview.ts/session.ts; web/e2e/fastapi.spec.ts; migration/acceptance inventories. Historical totals scoped to original snapshot. |
| `doc/frontend-cleanup-report.md` | Historical | web/lib/use-interview.ts/session.ts; web/e2e/fastapi.spec.ts; migration/acceptance inventories. Historical totals scoped to original snapshot. |
| `doc/frontend-cleanup-scenarios.md` | Historical | web/lib/use-interview.ts/session.ts; web/e2e/fastapi.spec.ts; migration/acceptance inventories. Historical totals scoped to original snapshot. |
| `doc/frontend-cleanup-test-matrix.md` | Historical | web/lib/use-interview.ts/session.ts; web/e2e/fastapi.spec.ts; migration/acceptance inventories. Historical totals scoped to original snapshot. |
| `doc/hosted-workflow-recovery-results.md` | Historical | scripts/deploy-vercel.ps1 and scripts/vercel/ helpers; corresponding tests/test_vercel_deployment_script.py, historical source/receipt scope only. |
| `doc/http-backend-integration.md` | Outdated | F01/F13: Node range and missing POST providers; health public only at app layer. api/interview.py/index.py. |
| `doc/http-backend-test-results.md` | Historical | scripts/deploy-vercel.ps1 and scripts/vercel/ helpers; corresponding tests/test_vercel_deployment_script.py, historical source/receipt scope only. |
| `doc/managed-redis-setup.md` | Historical | api/admission.py/admission_scripts.py/rate_limit.py; tests/test_distributed_admission*.py and test_lease*.py; current runtime needs separate Redis proof. |
| `doc/managed-redis-verification.md` | Historical | api/admission.py/admission_scripts.py/rate_limit.py; tests/test_distributed_admission*.py and test_lease*.py; current runtime needs separate Redis proof. |
| `doc/manual.md` | Partially verified | Current state/proxy/provider behaviour traced; cloud/access/results remain dated evidence; web/lib/use-interview.ts. |
| `doc/mock-preview-update-proposal.md` | Historical | scripts/deploy-vercel.ps1 and scripts/vercel/ helpers; corresponding tests/test_vercel_deployment_script.py, historical source/receipt scope only. |
| `doc/mock-preview-update-results.md` | Historical | scripts/deploy-vercel.ps1 and scripts/vercel/ helpers; corresponding tests/test_vercel_deployment_script.py, historical source/receipt scope only. |
| `doc/mock-question-preview-proposal.md` | Historical | interview_app_backend/llm/question_contract.py; services/question_retry.py/question_sequence.py; tests/test_question_contract_regression.py and test_mock_question_progression.py. |
| `doc/mock-question-preview-results.md` | Historical | interview_app_backend/llm/question_contract.py; services/question_retry.py/question_sequence.py; tests/test_question_contract_regression.py and test_mock_question_progression.py. |
| `doc/mock-workflow-recovery-preview-proposal.md` | Historical | scripts/deploy-vercel.ps1 and scripts/vercel/ helpers; corresponding tests/test_vercel_deployment_script.py, historical source/receipt scope only. |
| `doc/preview-completion-results.md` | Historical | scripts/vercel/rotation.ps1/recovery.ps1; historical frontend 401 failure superseded by frontend-bypass-recovery.md, without erasing stop record. |
| `doc/preview-deployment-investigation.md` | Historical | scripts/deploy-vercel.ps1 and scripts/vercel/ helpers; corresponding tests/test_vercel_deployment_script.py, historical source/receipt scope only. |
| `doc/preview-publication-plan.md` | Historical | scripts/deploy-vercel.ps1 and scripts/vercel/ helpers; corresponding tests/test_vercel_deployment_script.py, historical source/receipt scope only. |
| `doc/product_requirement/PRODUCT_REQUIREMENT_DOCUMENT.md` | Partially verified | Current boundary section agrees; F07 outcome/fairness/cost/scale assertions unsupported as measured project results. |
| `doc/product_requirement/architecture-input-design.md` | Historical | Explicit original-commit/range header preserved; compare shared/api_contracts.py, cv/parser.py and web/lib/session.ts; rich schemas remain designs. |
| `doc/product_requirement/architecture-original-flow.md` | Historical | Explicit original-commit/range header preserved; compare shared/api_contracts.py, cv/parser.py and web/lib/session.ts; rich schemas remain designs. |
| `doc/product_requirement/architecture-output-design.md` | Historical | Explicit original-commit/range header preserved; compare shared/api_contracts.py, cv/parser.py and web/lib/session.ts; rich schemas remain designs. |
| `doc/product_requirement/architecture-prompt-design.md` | Historical | Explicit original-commit/range header preserved; compare shared/api_contracts.py, cv/parser.py and web/lib/session.ts; rich schemas remain designs. |
| `doc/product_requirement/architecture-rationale.md` | Historical | Explicit original-commit/range header preserved; compare shared/api_contracts.py, cv/parser.py and web/lib/session.ts; rich schemas remain designs. |
| `doc/product_requirement/architecture-session-design.md` | Historical | Explicit original-commit/range header preserved; compare shared/api_contracts.py, cv/parser.py and web/lib/session.ts; rich schemas remain designs. |
| `doc/product_requirement/architecture_&_flow_diagram/index.md` | Outdated | F08: links resolve, but five PNGs show historical Streamlit/rich CV/weighted allocation/follow-up designs; label at point of use. |
| `doc/product_requirement/edge-cases--security-considerations.md` | Partially verified | F09 50KB/key claims; semantic typing/PDF/mismatch guarantees remain planned. api/security.py and shared/api_contracts.py controls exist. |
| `doc/product_requirement/features.md` | Partially verified | Multi-phase heading is credited; F02 follow-up decision, F06 export and F07 fair/objective wording exceed demonstrated active UI. |
| `doc/product_requirement/high-level-architecture.md` | Verified | Current boundaries traced to web/lib/proxy.ts, api/security.py and api/admission.py; historic diagrams explicitly distinguished. |
| `doc/product_requirement/minimum-viable-product-mvp.md` | Planned but not implemented | Phased inclusion tables express scope; CV uploads/accounts/analytics not delivered, model selection already delivered. See traceability. |
| `doc/product_requirement/mock_ups/1-welcome screen.md` | Historical | Screen/export design compared with web/components/ and web/lib/session.ts; richer PDF/loop/trend designs are not current UI delivery. |
| `doc/product_requirement/mock_ups/2-Set up screen.md` | Historical | Screen/export design compared with web/components/ and web/lib/session.ts; richer PDF/loop/trend designs are not current UI delivery. |
| `doc/product_requirement/mock_ups/3-Question & Answer.md` | Historical | Screen/export design compared with web/components/ and web/lib/session.ts; richer PDF/loop/trend designs are not current UI delivery. |
| `doc/product_requirement/mock_ups/4-Feedback.md` | Historical | Screen/export design compared with web/components/ and web/lib/session.ts; richer PDF/loop/trend designs are not current UI delivery. |
| `doc/product_requirement/mock_ups/5-Sample Answer.md` | Historical | Screen/export design compared with web/components/ and web/lib/session.ts; richer PDF/loop/trend designs are not current UI delivery. |
| `doc/product_requirement/mock_ups/6-Follow-Base-Exit.md` | Historical | Screen/export design compared with web/components/ and web/lib/session.ts; richer PDF/loop/trend designs are not current UI delivery. |
| `doc/product_requirement/mock_ups/7-Session-Summary.md` | Historical | Screen/export design compared with web/components/ and web/lib/session.ts; richer PDF/loop/trend designs are not current UI delivery. |
| `doc/product_requirement/mock_ups/question-report-pdf.md` | Historical | Screen/export design compared with web/components/ and web/lib/session.ts; richer PDF/loop/trend designs are not current UI delivery. |
| `doc/product_requirement/mock_ups/summary-report-pdf.md` | Historical | Screen/export design compared with web/components/ and web/lib/session.ts; richer PDF/loop/trend designs are not current UI delivery. |
| `doc/product_requirement/prd-acceptance-design.md` | Historical | Explicit original-commit/range header preserved; compare shared/api_contracts.py, cv/parser.py and web/lib/session.ts; rich schemas remain designs. |
| `doc/product_requirement/prd-cv-engine-design.md` | Historical | Explicit original-commit/range header preserved; compare shared/api_contracts.py, cv/parser.py and web/lib/session.ts; rich schemas remain designs. |
| `doc/product_requirement/product-requirements.md` | Partially verified | All 35 original IDs traced separately; F02/F04–F07/F09/F12; specs are multi-phase requirements, not acceptance proof. |
| `doc/product_requirement/runtime-specifications.md` | Partially verified | Core contracts/state/scoring verified; provider catalogue added beyond its four-action summary; no new runtime certification implied. |
| `doc/product_requirement/specification-preservation.md` | Historical | Original ranges/commit preserved; runtime/schema differences agree with current source; do not treat excerpts as delivery. |
| `doc/product_requirement/success-metrics.md` | Requires runtime verification | Explicit targets, not achieved metrics. Latency/uptime/completion/return/learning effects unmeasured. |
| `doc/product_requirement/use-cases.md` | Planned but not implemented | Scenarios/audiences not user-adoption evidence; uploads, rich gaps and longitudinal results exceed active pasted-text flow. |
| `doc/product_requirement/user-interface--screens.md` | Historical | Original detailed screen design; React screens differ in follow-up, reset and recovery; F02/F05/F12. |
| `doc/product_requirement/user-pain-points.md` | Unsupported claim | Plausible product rationale; no linked empirical project/user research establishes prevalence or outcomes. |
| `doc/production-readiness-report.md` | Requires runtime verification | F10: dated GET observations and prepared release; scripts/release-production.ps1 exists; no current remote check. |
| `doc/production-release-runbook.md` | Partially verified | scripts/vercel/production.ps1 guards match plan/receipt approach; embedded reviewed hash belongs to historical source and must not authorise current HEAD. |
| `doc/project/self-preparation-sprint-1/app.md` | Broken reference | Historical sprint/Streamlit narrative; source/header is provenance, not current instructions. app.md has 36 broken local link occurrences; current source differs. |
| `doc/project/self-preparation-sprint-1/review-script.md` | Historical | Historical sprint/Streamlit narrative; source/header is provenance, not current instructions. app.md has 36 broken local link occurrences; current source differs. |
| `doc/project/self-preparation-sprint-1/reviewer-qa.md` | Historical | Historical sprint/Streamlit narrative; source/header is provenance, not current instructions. app.md has 36 broken local link occurrences; current source differs. |
| `doc/protected-mock-preview-results.md` | Historical | scripts/deploy-vercel.ps1 and scripts/vercel/ helpers; corresponding tests/test_vercel_deployment_script.py, historical source/receipt scope only. |
| `doc/protected-preview-proposal.md` | Historical | scripts/deploy-vercel.ps1 and scripts/vercel/ helpers; corresponding tests/test_vercel_deployment_script.py, historical source/receipt scope only. |
| `doc/protected-preview-readiness-report.md` | Historical | scripts/deploy-vercel.ps1 and scripts/vercel/ helpers; corresponding tests/test_vercel_deployment_script.py, historical source/receipt scope only. |
| `doc/provider-integration.md` | Historical | interview_app_backend/llm/client.py/provider_clients.py/ollama_client.py; current provider selection tests. No current live availability assertion. |
| `doc/question-progression-investigation.md` | Historical | interview_app_backend/llm/question_contract.py; services/question_retry.py/question_sequence.py; tests/test_question_contract_regression.py and test_mock_question_progression.py. |
| `doc/question-validation-fix.md` | Historical | interview_app_backend/llm/question_contract.py; services/question_retry.py/question_sequence.py; tests/test_question_contract_regression.py and test_mock_question_progression.py. |
| `doc/redis-lease-investigation.md` | Historical | api/admission.py/admission_scripts.py/rate_limit.py; tests/test_distributed_admission*.py and test_lease*.py; current runtime needs separate Redis proof. |
| `doc/relevance-evaluation-fix.md` | Historical | interview_app_backend/services/evaluation_pipeline.py, evaluation_grounding.py, evaluation_decisions.py and relevance_assessment.py; matching regression modules exist. |
| `doc/test-failure-assessment.md` | Historical | scripts/deploy-vercel.ps1 and scripts/vercel/ helpers; corresponding tests/test_vercel_deployment_script.py, historical source/receipt scope only. |
| `doc/test-manual.md` | Requires runtime verification | Manual procedures are test instructions, not completed tests; web/e2e/ and deployment regression fixtures support portions. |
| `doc/vercel-frontend.md` | Partially verified | Deployment helpers/source examined; historical recovery/result chain supports protected Preview, not current Production. |
| `doc/vercel-preparation-verification.md` | Historical | scripts/deploy-vercel.ps1 and scripts/vercel/ helpers; corresponding tests/test_vercel_deployment_script.py, historical source/receipt scope only. |
| `web/AGENTS.md` | Verified | Generated Next.js instruction block; no frontend implementation changed, so no guide-driven code edit required. |

## Material defaults and configuration claims

| Claim / source | Current source-defined value | Assessment |
|---|---|---|
| Python/Node runtime | `.python-version`=3.12; `pyproject.toml` >=3.12,<3.13; `web/package.json` 24.x; CI Node 24 | F01: README/integration Node 22+ is outdated. |
| Quotas | `api/configuration.py:BackendConfig.load`: visitor 10/minute,100/day; global30/minute,1000/day; ingress300/minute; concurrency4 | Verified source defaults; env overrides and workload consumption matter. |
| Time budgets | `BackendConfig.load`:150s; `config/settings.py:LLM_TIMEOUT`:60s; proxy180s; root Vercel300s; lease330s/renew30s | Verified guards, not latency benchmarks. |
| Input/output caps | `api/security.py`:131072 request bytes; proxy65536 inbound/1048576 response bytes; `ContextText`:20000 characters each; HTTP answer50–2000 (internal validation helper defaults to40) | F09: characters and bytes differ; frontend may reject before backend. |
| Defaults | `config/settings.py`:open-router; Gemma free default;0.7 temperature; Google/Grok/Ollama separate model defaults | Source defaults only, not current vendor availability/free eligibility. Environment example comments agree. |
| Session count | `config/model_profiles.py:get_question_count`:free3/non-free5; `api/interview.py:context` returns request count1 | Five-question-only requirements are partial. |
| Provider fallback | `llm/client.py:call_llm` pins explicit Selection; configured-service chains retained in settings/model profiles; overlays separately guarded | No universal zero-spend guarantee inferred from free naming; paid-model string exists in configured chains. |
| Health/docs | `api/index.py:app` creates default FastAPI docs/schema; middleware covers /api/interview/ only | App-layer public routes differ from deployment protection; F10/F13. |
| No persistence | Active React/API path does not invoke `ImprovementTracker`; utility writes session_history.json if instantiated | Scope privacy claim to actual routed workflow; provider retention is unverified. |
| Reports/CV | `report_service.py:build_pdf_report` exists but no PDF API action; `cv/extractor.py` returns input | Utility presence is not end-to-end feature proof. |

## Broken local Markdown references

Scanner checked 468 Markdown link/image occurrences in tracked documents; excluded external URLs and same-page anchors from path existence checks. **36 broken occurrences, 32 distinct target strings, one source document.** Three fragment links to existing local files were additionally checked; no mismatches found. No external HTTP checks were performed. Backtick paths, code-block pseudo-links and GitHub line anchors require separate contextual review; these counts describe the scanner, not every possible navigation failure.

| Source path and line | Destination as written |
|---|---|
| `doc/project/self-preparation-sprint-1/app.md:11` | `../../app.py#L1` |
| `doc/project/self-preparation-sprint-1/app.md:12` | `../../interview_app_frontend/app.py#L80` |
| `doc/project/self-preparation-sprint-1/app.md:13` | `../../interview_app_frontend` |
| `doc/project/self-preparation-sprint-1/app.md:14` | `../../interview_app_backend` |
| `doc/project/self-preparation-sprint-1/app.md:15` | `../../config` |
| `doc/project/self-preparation-sprint-1/app.md:16` | `../../shared` |
| `doc/project/self-preparation-sprint-1/app.md:18` | `../../tests` |
| `doc/project/self-preparation-sprint-1/app.md:22` | `../../interview_app_backend/llm/client.py#L45` |
| `doc/project/self-preparation-sprint-1/app.md:23` | `../../interview_app_backend/llm/provider_clients.py` |
| `doc/project/self-preparation-sprint-1/app.md:24` | `../../interview_app_backend/llm/parser.py` |
| `doc/project/self-preparation-sprint-1/app.md:25` | `../../interview_app_backend/services/report_service.py#L54` |
| `doc/project/self-preparation-sprint-1/app.md:29` | `../../interview_app_frontend/ui/screens.py` |
| `doc/project/self-preparation-sprint-1/app.md:30` | `../../interview_app_frontend/components/shell.py#L155` |
| `doc/project/self-preparation-sprint-1/app.md:31` | `../../interview_app_backend/services/question_generation_job.py#L288` |
| `doc/project/self-preparation-sprint-1/app.md:32` | `../../interview_app_backend/services/question_sequence.py` |
| `doc/project/self-preparation-sprint-1/app.md:33` | `../../interview_app_backend/utils/validation.py#L4` |
| `doc/project/self-preparation-sprint-1/app.md:34` | `../../interview_app_backend/services/evaluation_pipeline.py#L18` |
| `doc/project/self-preparation-sprint-1/app.md:35` | `../../interview_app_frontend/components/feedback_screen.py#L87` |
| `doc/project/self-preparation-sprint-1/app.md:36` | `../../interview_app_frontend/components/session_summary_screen.py#L8` |
| `doc/project/self-preparation-sprint-1/app.md:39` | `../../interview_app_backend/services/question_service.py#L1357` |
| `doc/project/self-preparation-sprint-1/app.md:39` | `../../interview_app_backend/llm/prompts/question_generation.py#L190` |
| `doc/project/self-preparation-sprint-1/app.md:40` | `../../interview_app_backend/llm/prompts/question_generation.py#L212` |
| `doc/project/self-preparation-sprint-1/app.md:41` | `../../interview_app_backend/llm/prompts/question_guardrails.py#L27` |
| `doc/project/self-preparation-sprint-1/app.md:42` | `../../interview_app_backend/services/evaluation_service.py#L33` |
| `doc/project/self-preparation-sprint-1/app.md:42` | `../../interview_app_backend/services/evaluation_service.py#L59` |
| `doc/project/self-preparation-sprint-1/app.md:43` | `../../interview_app_backend/llm/prompts/interview.py#L3` |
| `doc/project/self-preparation-sprint-1/app.md:48` | `../../interview_app_frontend/components/shell.py#L195` |
| `doc/project/self-preparation-sprint-1/app.md:49` | `../../interview_app_frontend/app.py#L80` |
| `doc/project/self-preparation-sprint-1/app.md:50` | `../../README.md#L19` |
| `doc/project/self-preparation-sprint-1/app.md:54` | `../../interview_app_backend/utils/validation.py#L20` |
| `doc/project/self-preparation-sprint-1/app.md:55` | `../../interview_app_backend/services/evaluation_pipeline.py#L66` |
| `doc/project/self-preparation-sprint-1/app.md:56` | `../../interview_app_backend/services/evaluation_pipeline.py#L111` |
| `doc/project/self-preparation-sprint-1/app.md:57` | `../../interview_app_backend/llm/parser.py` |
| `doc/project/self-preparation-sprint-1/app.md:58` | `../../interview_app_backend/services/question_generation_job.py#L318` |
| `doc/project/self-preparation-sprint-1/app.md:77` | `../../app.py#L1` |
| `doc/project/self-preparation-sprint-1/app.md:77` | `../../interview_app_frontend/app.py#L80` |

Several surviving implementation targets would resolve from one additional `../`; retired frontend/job targets instead need historical commit links. Repairing only relative depth would not fix every reference.

## Diagram assessment

Five architecture PNGs were visually inspected: high-level architecture shows Streamlit/OpenRouter rather than Next.js/FastAPI/Redis; CV flow promises uploads and LLM extraction; distribution promises 40/30/20/10; gap flow adds priority/seniority/reporting beyond the skill-set comparator; navigation shows an actionable follow-up loop absent from the current UI. Their historical purpose is documented elsewhere, but the local index should state it. Ten mock-up PNGs were also visually reviewed against their nine Markdown companions; they are design artefacts, not current acceptance screenshots.

External references and vendor terms are [Unverified]. No 404 or vendor fact is inferred without a remote check.

## Visual and structured evidence details

All paths below are under `doc/product_requirement/mock_ups/` unless specified otherwise.

| Artefact | Direct visual/content comparison | Status |
|---|---|---|
| `1-welcome screen.png` | Former product name, estimated 15–20-minute flow; current brand is InterviewIQ. | Historical design; duration not measured. |
| `2-Set up screen.png`; `2-Set up screen 2.png` | PDF upload controls; current Setup has pasted text and provider selection instead. | Planned upload / historical layout. |
| `3-Question & Answer.png` | Inline relevance warning, five questions, CV uploaded; typing semantics/current three-question free mode differ. | Partially implemented design. |
| `4-Feedback.png` | PASS with scores7/4/4/7/5 (mean5.4): current deterministic verdict would be borderline pass. Original-answer panel differs. | Historical illustrative inconsistency; F06. |
| `5-Sample Answer.png` | Reference view exists, but free mode disables it; example numerical improvements are fictional interview content. | Historical example, not project performance. |
| `6-Follow-Base-Exit.png` | Follow-up/new-base selection absent from current Feedback actions. | Planned loop; F02. |
| `7-Session-Summary.png` | Scores7/4.4/4.2/6.8/5 average5.48, while headline68%; rich gap/common-issue roadmap differs from current JSON summary. | Historical illustrative inconsistency; F06. |
| `question-report-pdf.png` | PDF/CV/gap report layout and PASS example do not prove browser PDF support or a passing current verdict. | Planned export; F06. |
| `summary-report-pdf.png` | Repeats68% mismatch and readiness/trend assertions; no corresponding validated browser PDF/readiness feature. | Planned export; illustrative values. |
| `doc/evaluation-corrected-replay.json` | 29 top-level fields; scores9/8/8/9/8 and pass agree with current score rule. | Historical synthetic replay; not new inference/quality evidence. |
| `doc/frontend-cleanup-assertions.json` | 163 entries:91 replaced,65 obsolete,7 redundant. Old file/node references deliberately include removed tests. | Historical assertion migration ledger; do not treat removed paths as current executable tests. |

Potential anchor scanner limitations: generated GitHub slugs and explicit HTML anchors can require contextual review. The three checked fragments had ordinary headings; broken-path fragments were not counted again as separate anchor failures. Internal helper minimum40 versus public HTTP minimum50 is a boundary distinction, not proof that the public route accepts short answers.
