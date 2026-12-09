# Final documentation coverage and traceability

7 December 2026, Europe/Berlin. Local `frontend-update` working tree; source base `1b4bde7dd1079cf4fd814312245eec39d48cfeec`. Technical/publication self-review, not independent certification.

The typed manifest is authoritative; this is a generated review projection.
65 previously approved pages are retained; ten formerly planned/draft routes now
have reviewed complete content. Total 75 tracked/75 approved/zero unpublished.
Local approval is not hosted publication. No additional route was introduced.

| Group | Approved | Tracked |
| --- | --- | --- |
| ai | 8 | 8 |
| api | 9 | 9 |
| architecture | 6 | 6 |
| development | 7 | 7 |
| engineering | 8 | 8 |
| guides | 8 | 8 |
| introduction | 5 | 5 |
| operations | 5 | 5 |
| resources | 6 | 6 |
| security | 7 | 7 |
| testing | 6 | 6 |

## New route evidence

| Route | Source / symbol | Requirements | Tests | Verification / attribution / limit |
| --- | --- | --- | --- | --- |
| /docs/engineering/history-and-skills | web/lib/proxy.ts; web/lib/session.ts; api/admission.py; web/lib/docs/content.ts; web/lib/proxy.ts#proxyInterview; web/lib/docs/content.ts#loadCatalogue | NFR-2 | web/tests/docs-portfolio.test.ts; web/e2e/docs-portfolio.spec.ts | Source self-reviewed; project-level; No exclusive authorship, empirical assessment accuracy, adoption, fresh Redis/load/live-provider or hosted-release certification |
| /docs/engineering/contributions | web/lib/docs/manifest.ts; web/lib/docs/traceability.ts; web/lib/docs/traceability.ts#validateTraceability | NFR-2 | web/tests/docs-traceability.test.ts; web/tests/docs-portfolio.test.ts | Source self-reviewed; project-level; No exclusive authorship, empirical assessment accuracy, adoption, fresh Redis/load/live-provider or hosted-release certification |
| /docs/engineering/evaluation-integrity | interview_app_backend/services/evaluation_pipeline.py; interview_app_backend/services/relevance_assessment.py; interview_app_backend/services/evaluation_grounding.py; interview_app_backend/services/evaluation_decisions.py; shared/scoring.py; config/provider_selection.py; interview_app_backend/llm/client.py; interview_app_backend/services/evaluation_pipeline.py#EvaluationPipeline; interview_app_backend/services/relevance_assessment.py#parse_relevance; shared/scoring.py#derive_overall_decision; interview_app_backend/llm/client.py#call_llm | FR-4.1 | tests/test_relevance_regression.py; tests/test_performance_reliability_separation.py; tests/test_negative_hallucination.py; tests/test_trust_consistency.py; tests/test_provider_selection.py; tests/test_google_provider.py; tests/test_ollama_provider.py | Source self-reviewed; project-level; No exclusive authorship, empirical assessment accuracy, adoption, fresh Redis/load/live-provider or hosted-release certification |
| /docs/engineering/frontend-contract-migration | web/lib/use-interview.ts; web/lib/proxy.ts; web/lib/contracts.ts; shared/api_contracts.py; interview_app_backend/llm/question_contract.py; web/lib/use-interview.ts#useInterview; web/lib/proxy.ts#proxyInterview; shared/api_contracts.py#RequestModel; interview_app_backend/llm/question_contract.py#validate_question_response | FR-2.1, NFR-2 | web/tests/session.test.ts; web/tests/proxy.test.ts; web/tests/backend-contract.test.ts; web/e2e/fastapi.spec.ts | Source self-reviewed; project-level; No exclusive authorship, empirical assessment accuracy, adoption, fresh Redis/load/live-provider or hosted-release certification |
| /docs/engineering/distributed-admission | api/admission.py; api/admission_scripts.py; api/security.py; shared/visitor_identity.py; web/lib/proxy.ts; interview_app_backend/llm/deadline.py; api/admission.py#Admission; api/security.py#InterviewSecurity; shared/visitor_identity.py#validate | NFR-4 | tests/test_distributed_admission.py; tests/test_distributed_admission_real_redis.py; tests/test_lease_lifecycle.py; tests/test_lease_process_recovery.py; tests/test_anonymous_identity_logging.py; web/tests/proxy.test.ts | Source self-reviewed; project-level; No exclusive authorship, empirical assessment accuracy, adoption, fresh Redis/load/live-provider or hosted-release certification |
| /docs/engineering/deployment-recovery | scripts/recover-vercel-frontend.ps1; scripts/vercel/production.ps1; web/tests/browser-servers.ts; web/lib/docs/content.ts; web/lib/docs/markup.ts; web/lib/docs/render.tsx; web/scripts/docs/generate.ts; web/tests/browser-servers.ts#stopOwnedServer; web/lib/docs/content.ts#loadCatalogue; web/lib/docs/markup.ts#packMarkup | NFR-2 | tests/test_frontend_bypass_recovery.py; tests/test_production_release.py; web/tests/docs-performance.test.ts; web/tests/docs-portfolio.test.ts; web/e2e/docs-portfolio.spec.ts | Source self-reviewed; project-level; No exclusive authorship, empirical assessment accuracy, adoption, fresh Redis/load/live-provider or hosted-release certification |
| /docs/engineering/applications-and-future | web/lib/session.ts; web/components/setup.tsx; web/lib/use-interview.ts; web/lib/session.ts#applyFeedback; web/lib/use-interview.ts#useInterview | FR-2.1, NFR-2 | web/tests/session.test.ts; web/e2e/interview.spec.ts | Source self-reviewed; project-level; No exclusive authorship, empirical assessment accuracy, adoption, fresh Redis/load/live-provider or hosted-release certification |
| /docs/resources/roadmap | web/lib/use-interview.ts; web/lib/contracts.ts; api/admission.py; web/lib/use-interview.ts#useInterview; api/admission.py#Admission | NFR-2 | web/tests/session.test.ts; web/tests/backend-contract.test.ts; web/e2e/docs-portfolio.spec.ts | Source self-reviewed; project-level; No exclusive authorship, empirical assessment accuracy, adoption, fresh Redis/load/live-provider or hosted-release certification |
| /docs/resources/glossary | shared/scoring.py; api/admission.py; web/lib/docs/content.ts; shared/scoring.py#derive_overall_decision; api/admission.py#Admission | NFR-2 | web/tests/docs-traceability.test.ts; tests/test_documentation_examples.py | Source self-reviewed; project-level; No exclusive authorship, empirical assessment accuracy, adoption, fresh Redis/load/live-provider or hosted-release certification |
| /docs/resources/references | web/lib/docs/content.ts; web/lib/docs/traceability.ts; web/lib/docs/content.ts#loadCatalogue; web/lib/docs/traceability.ts#validateTraceability | NFR-2 | web/tests/docs-publication.test.ts; web/tests/docs-traceability.test.ts | Source self-reviewed; project-level; No exclusive authorship, empirical assessment accuracy, adoption, fresh Redis/load/live-provider or hosted-release certification |

Claim-level detail is in the case-study verification matrix; source links in public pages expose no internal reports.
