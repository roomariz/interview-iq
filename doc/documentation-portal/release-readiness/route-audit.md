# 75-route source verification register

7 December 2026, Europe/Berlin. `frontend-update`, source base `1b4bde7dd1079cf4fd814312245eec39d48cfeec`. Unreleased working tree; assisted self-review, not independent certification. Raw evidence: `.verification-local/release-readiness/` (excluded from publication).

Full source/symbol/test/requirement arrays and content hashes are in the typed manifest and
private `route-audit.json`; first references below keep this projection readable. Each route
was reviewed for material implemented/planned/historical distinctions; associated tests do not
prove every semantic claim. See the audit report for corrections and classification meanings.

| Route | Implementation reference | Associated test | Disposition |
| --- | --- | --- | --- |
| /docs | `web/components/interview-app.tsx` | `web/tests/session.test.ts` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/introduction | `web/components/setup.tsx` | `web/e2e/interview.spec.ts` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/introduction/problem-and-purpose | `web/components/interview-app.tsx` | `web/tests/session.test.ts` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/introduction/capabilities | `web/components/setup.tsx` | `web/tests/session.test.ts` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/introduction/quickstart | `web/components/setup.tsx` | `web/e2e/interview.spec.ts` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/guides | `web/lib/use-interview.ts` | `web/e2e/interview.spec.ts` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/guides/configuration | `web/components/setup.tsx` | `web/tests/provider-selection.test.ts` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/guides/cv-and-job-description | `web/components/setup.tsx` | `tests/test_cv_parsing.py` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/guides/questions | `web/lib/use-interview.ts` | `tests/test_single_question_steps.py` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/guides/interview-workflow | `web/lib/use-interview.ts` | `web/e2e/interview.spec.ts` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/guides/evaluation-and-feedback | `web/components/feedback.tsx` | `tests/test_evaluation_pipeline.py` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/guides/summaries-and-exports | `web/components/summary.tsx` | `web/tests/session.test.ts` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/guides/troubleshooting | `web/lib/proxy.ts` | `web/tests/proxy.test.ts` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/architecture | `web/lib/proxy.ts` | `web/tests/proxy.test.ts` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/architecture/frontend | `web/components/interview-app.tsx` | `web/tests/session.test.ts` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/architecture/backend | `api/index.py` | `tests/test_interview_api.py` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/architecture/request-lifecycle | `web/lib/proxy.ts` | `tests/test_interview_api.py` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/architecture/contracts | `web/lib/contracts.ts` | `web/tests/backend-contract.test.ts` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/architecture/decisions-and-trade-offs | `web/package.json` | `web/tests/backend-contract.test.ts` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/ai | `api/interview.py` | `tests/test_question_contract_regression.py` | Verified source mechanisms; Partially verified semantic quality; configuration-dependent providers |
| /docs/ai/providers | `config/provider_selection.py` | `tests/test_provider_selection.py` | Verified source mechanisms; Partially verified semantic quality; configuration-dependent providers |
| /docs/ai/prompts | `interview_app_backend/llm/prompts/question_generation_prompt.py` | `tests/test_question_generation_contract.py` | Verified source mechanisms; Partially verified semantic quality; configuration-dependent providers |
| /docs/ai/contextual-and-adaptive-questions | `interview_app_backend/services/question_session_requests.py` | `tests/test_single_question_steps.py` | Verified source mechanisms; Partially verified semantic quality; configuration-dependent providers |
| /docs/ai/relevance | `interview_app_backend/services/relevance_assessment.py` | `tests/test_relevance_regression.py` | Verified source mechanisms; Partially verified semantic quality; configuration-dependent providers |
| /docs/ai/evaluation-and-scoring | `shared/scoring.py` | `tests/test_documentation_examples.py` | Verified source mechanisms; Partially verified semantic quality; configuration-dependent providers |
| /docs/ai/grounding-confidence-and-integrity | `interview_app_backend/services/evaluation_signals.py` | `tests/test_feedback_integrity_regression.py` | Verified source mechanisms; Partially verified semantic quality; configuration-dependent providers |
| /docs/ai/failures-and-limitations | `interview_app_backend/services/evaluation_pipeline.py` | `tests/test_api_error_handling.py` | Verified source mechanisms; Partially verified semantic quality; configuration-dependent providers |
| /docs/security | `web/lib/proxy.ts` | `web/tests/proxy.test.ts` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/security/authentication-and-identities | `web/lib/proxy.ts` | `tests/test_anonymous_identity_logging.py` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/security/validation-and-origins | `web/lib/contracts.ts` | `tests/test_interview_api.py` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/security/resource-protection | `api/configuration.py` | `tests/test_distributed_admission.py` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/security/redis-and-concurrency | `api/admission.py` | `tests/test_distributed_admission.py` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/security/privacy-and-data-lifecycle | `web/lib/use-interview.ts` | `web/tests/provider-selection.test.ts` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/security/errors-and-operational-limits | `api/security.py` | `tests/test_backend_deadlines.py` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/api | `api/interview.py` | `web/tests/backend-contract.test.ts` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/api/providers | `api/interview.py` | `tests/test_documentation_examples.py` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/api/context | `api/interview.py` | `tests/test_documentation_examples.py` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/api/question | `api/interview.py` | `tests/test_documentation_examples.py` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/api/evaluate | `api/interview.py` | `tests/test_documentation_examples.py` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/api/example-answer | `api/interview.py` | `tests/test_documentation_examples.py` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/api/health | `api/index.py` | `tests/test_fastapi_health.py` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/api/types-and-validation | `shared/api_contracts.py` | `tests/test_documentation_examples.py` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/api/errors-and-authentication | `api/security.py` | `tests/test_api_error_handling.py` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/development | `web/package.json` | `tests/test_fastapi_health.py` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/development/installation | `web/package.json` | `tests/test_mock_preview_artifact.py` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/development/environment | `web/lib/proxy.ts` | `web/tests/proxy.test.ts` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/development/repository | `api/index.py` | `web/tests/backend-contract.test.ts` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/development/frontend-and-backend | `api/index.py` | `web/e2e/fastapi.spec.ts` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/development/testing | `web/package.json` | `web/tests/backend-contract.test.ts` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/development/conventions-and-contributing | `web/lib/docs/content.ts` | `web/tests/docs-publication.test.ts` | Verified source mechanisms; planned aspirations and external outcomes remain qualified |
| /docs/testing | `tests/conftest.py` | `tests/test_documentation_examples.py` | Verified source mechanisms; Local source/test evidence; remote/live gates external |
| /docs/testing/unit-and-regression | `tests/conftest.py` | `tests/test_documentation_examples.py` | Verified source mechanisms; Local source/test evidence; remote/live gates external |
| /docs/testing/integration-and-contracts | `tests/conftest.py` | `tests/test_documentation_examples.py` | Verified source mechanisms; Local source/test evidence; remote/live gates external |
| /docs/testing/browser-and-manual | `tests/conftest.py` | `tests/test_documentation_examples.py` | Verified source mechanisms; Local source/test evidence; remote/live gates external |
| /docs/testing/ci-and-acceptance | `tests/conftest.py` | `tests/test_documentation_examples.py` | Verified source mechanisms; Local source/test evidence; remote/live gates external |
| /docs/testing/evidence-and-gaps | `tests/conftest.py` | `tests/test_documentation_examples.py` | Verified source mechanisms; Local source/test evidence; remote/live gates external |
| /docs/operations | `vercel.json` | `tests/test_vercel_deployment_script.py` | Verified source mechanisms; Configuration-dependent; current hosted state requires external verification |
| /docs/operations/configuration-and-environments | `vercel.json` | `tests/test_vercel_deployment_script.py` | Verified source mechanisms; Configuration-dependent; current hosted state requires external verification |
| /docs/operations/releases-and-drift | `vercel.json` | `tests/test_vercel_deployment_script.py` | Verified source mechanisms; Configuration-dependent; current hosted state requires external verification |
| /docs/operations/safeguards-and-recovery | `vercel.json` | `tests/test_vercel_deployment_script.py` | Verified source mechanisms; Configuration-dependent; current hosted state requires external verification |
| /docs/operations/troubleshooting | `vercel.json` | `tests/test_vercel_deployment_script.py` | Verified source mechanisms; Configuration-dependent; current hosted state requires external verification |
| /docs/engineering | `web/lib/proxy.ts` | `web/tests/proxy.test.ts` | Verified source mechanisms; Historical evidence/project-level attribution; outcomes require external verification |
| /docs/engineering/history-and-skills | `web/lib/proxy.ts` | `web/tests/docs-portfolio.test.ts` | Verified source mechanisms; Historical evidence/project-level attribution; outcomes require external verification |
| /docs/engineering/contributions | `web/lib/docs/manifest.ts` | `web/tests/docs-traceability.test.ts` | Verified source mechanisms; Historical evidence/project-level attribution; outcomes require external verification |
| /docs/engineering/evaluation-integrity | `interview_app_backend/services/evaluation_pipeline.py` | `tests/test_relevance_regression.py` | Verified source mechanisms; Historical evidence/project-level attribution; outcomes require external verification |
| /docs/engineering/frontend-contract-migration | `web/lib/use-interview.ts` | `web/tests/session.test.ts` | Verified source mechanisms; Historical evidence/project-level attribution; outcomes require external verification |
| /docs/engineering/distributed-admission | `api/admission.py` | `tests/test_distributed_admission.py` | Verified source mechanisms; Historical evidence/project-level attribution; outcomes require external verification |
| /docs/engineering/deployment-recovery | `scripts/recover-vercel-frontend.ps1` | `tests/test_frontend_bypass_recovery.py` | Verified source mechanisms; Historical evidence/project-level attribution; outcomes require external verification |
| /docs/engineering/applications-and-future | `web/lib/session.ts` | `web/tests/session.test.ts` | Verified source mechanisms; Historical evidence/project-level attribution; outcomes require external verification |
| /docs/resources | `web/lib/docs/manifest.ts` | `web/tests/docs-publication.test.ts` | Verified source mechanisms; Historical/planned items explicitly qualified |
| /docs/resources/changelog | `web/lib/docs/manifest.ts` | `web/tests/docs-publication.test.ts` | Verified source mechanisms; Historical/planned items explicitly qualified |
| /docs/resources/roadmap | `web/lib/use-interview.ts` | `web/tests/session.test.ts` | Verified source mechanisms; Historical/planned items explicitly qualified |
| /docs/resources/glossary | `shared/scoring.py` | `web/tests/docs-traceability.test.ts` | Verified source mechanisms; Historical/planned items explicitly qualified |
| /docs/resources/references | `web/lib/docs/content.ts` | `web/tests/docs-publication.test.ts` | Verified source mechanisms; Historical/planned items explicitly qualified |
| /docs/resources/revisions | `web/lib/docs/manifest.ts` | `web/tests/docs-publication.test.ts` | Verified source mechanisms; Historical/planned items explicitly qualified |
