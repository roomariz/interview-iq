## Project narrative

InterviewIQ provides structured technical interview practice with temporary session state and AI-assisted feedback. Its engineering challenge is to connect probabilistic providers to deterministic contracts, privacy boundaries and shared-resource controls. The [purpose](/docs/introduction/problem-and-purpose), [requirements status](/docs/introduction/capabilities) and [architecture](/docs/architecture) connect motivation to implemented behaviour.

The portfolio describes source-supported mechanisms and measured local results. It does not claim scientifically validated assessment, commercial adoption or exclusive individual authorship. Read [contribution evidence](/docs/engineering/contributions) before drawing personal-attribution conclusions.

## Case study directory

Ten topic families are consolidated into four approved pages. This avoids repeating the detailed AI, API, security and operations references.

| Case-study family | Evidence-led reading | Demonstrated problem-solving |
| --- | --- | --- |
| 1. Reliable AI-assisted evaluation | [Evaluation integrity](/docs/engineering/evaluation-integrity) | Separate relevance, evidence, scores and uncertainty |
| 2. Multiple provider architecture | [Provider companion](/docs/engineering/evaluation-integrity#companion-case-study-multiple-providers) | Normalise transports while retaining capability limits |
| 3. Distributed admission | [Distributed admission](/docs/engineering/distributed-admission) | Atomically coordinate quotas and owned work |
| 4. Secure application architecture | [Trust boundaries](/docs/engineering/distributed-admission#companion-case-study-secure-trust-boundaries) | Isolate credentials and validate independent boundaries |
| 5. Frontend migration | [Frontend migration](/docs/engineering/frontend-contract-migration) | Replace session/presentation ownership without replacing Python services |
| 6. Cross-language contracts | [Contract companion](/docs/engineering/frontend-contract-migration#companion-case-study-cross-language-contracts) | Verify Python/TypeScript compatibility without assuming equivalence |
| 7. Deployment and operational recovery | [Deployment recovery](/docs/engineering/deployment-recovery) | Diagnose protection/configuration with bounded source-bound actions |
| 8. Software quality | [Regression engineering](/docs/engineering/deployment-recovery#companion-case-study-regression-engineering) | Test each boundary and recover reliable fixtures |
| 9. Documentation platform | [Documentation subsystem](/docs/engineering/deployment-recovery#companion-case-study-documentation-as-a-subsystem) | Publish only reviewed static content with searchable evidence |
| 10. Performance remediation | [Measured remediation](/docs/engineering/deployment-recovery#companion-case-study-measured-performance-remediation) | Diagnose failed budgets, optimise representation and preserve assertions |

The original inventory split relevance from grounding and release safeguards from recovery; those pairs are consolidated here. Documentation and measured performance extend that inventory using later implementation evidence, without adding routes.

## Source-bound development timeline

Dates below are recorded commit dates, not inferred project start dates or durations. Working-tree milestones are dated review records, not commits or deployments.

| Date / revision | Objective and material change | Evidence and verification status |
| --- | --- | --- |
| 12 November 2026 / [c84cd1e](https://github.com/roomariz/interview-iq/commit/c84cd1ec8ce8934596d65d7a067bc59290b4d03e) | Initial recorded application and product/design material | Earliest reachable snapshot; not proof of when design began |
| 16 November / [27f6bf6](https://github.com/roomariz/interview-iq/commit/27f6bf6b13557f1fa663d425c33d6406c393a064) | Grounded feedback and confidence/verdict separation | Historical correction plus retained regressions |
| 16 November / [83c43f6](https://github.com/roomariz/interview-iq/commit/83c43f68715171f63183ae7c5727fde21a5be48a) | Authenticated FastAPI separation from Streamlit | Historical HTTP boundary; Streamlit subsequently retired |
| 17 November / [53e5428](https://github.com/roomariz/interview-iq/commit/53e54283d2ea42bc7cb544a24f6fecaef230989c) | Signed anonymous quotas and distributed leases | Implemented scripts/control tests; no current load claim |
| 18 November / [e247aba](https://github.com/roomariz/interview-iq/commit/e247aba79a9166e26cb30c9287287d9563d4e83c) | Lease expiry and mocked workflow recovery | Historical bounded verification, not new Redis execution |
| 30 November / [a6447e1](https://github.com/roomariz/interview-iq/commit/a6447e1bcfd8b69d286c4fb4ecc9af4c5b4bbfc3) | Next.js frontend and adaptive request corrections | Source migration and regression evidence |
| 3 December / [9ee6810](https://github.com/roomariz/interview-iq/commit/9ee68105f50946dd2926706eb6a574280e02d288) | Remove retired frontend; retain sole Next.js/FastAPI roots | Historical cleanup acceptance; preserved specifications |
| 3 December / [c80cb7a](https://github.com/roomariz/interview-iq/commit/c80cb7a2150471d930c5d01b43cd9a552e025dc3) | Session-only provider/model/key selection | Source and mocked isolation tests; no provider availability inference |
| 4 December / [b879da8](https://github.com/roomariz/interview-iq/commit/b879da871c88715aeb4ff376904cf024ece9d398) | Protected Preview deployment recovery | Historical source-matched acceptance; current cloud state unverified |
| 4 December / [1b4bde7](https://github.com/roomariz/interview-iq/commit/1b4bde7dd1079cf4fd814312245eec39d48cfeec) | Hidden-file recovery fixture correction | Current committed base; fresh Linux CI remains open |
| 4–7 December / working tree | Documentation foundation, user/developer expansion and advanced references | Local review milestones: seven, then 35, then 65 eligible pages; not releases |
| 7 December / working tree | Performance failure remediation and engineering portfolio | Historical 65-page measurements in the case study; current 75-route acceptance is separately recorded |

## Technical skillset matrix

The original 19 discipline groups are retained. React/Next.js, FastAPI, Redis/Lua and CI tooling are grouped with their engineering use rather than counted as separate specialisations. Documentation accessibility and performance extend the existing product/reliability groups. Each source reference is repository-relative; test references identify coverage, not an assertion that every file ran in this revision.

Status S means source-traced; T means associated test coverage; H means historical results; L means local documentation checks. Attribution P means project-level evidence with individual responsibility unverified. No row proves exclusive authorship. Case numbers refer to the directory above.

| Discipline | Specific capability | Problem | Technology | Implementation reference | Test evidence | Case | Status | Attribution | Limit |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Architecture/system design | Independent trust/service boundaries | Cross-runtime ownership | Next.js/FastAPI | `web/lib/proxy.ts:proxyInterview` | `web/tests/proxy.test.ts` | 4,5 | S/T/H | P | No capacity proof |
| Full-stack engineering | State-to-service orchestration | Safe question progression | React/HTTP/Python | `web/lib/use-interview.ts:useInterview` | `web/e2e/fastapi.spec.ts` | 5 | S/T/H | P | Synthetic inference |
| Python/backend | Validated ingress and safe errors | Untrusted requests | FastAPI/Pydantic | `api/security.py:InterviewSecurity` | `tests/test_interview_api.py` | 4 | S/T/H | P | No live readiness proof |
| TypeScript/frontend | Derived session and recap state | Cancellation/stale response | React/Next.js | `web/lib/session.ts:applyFeedback` | `web/tests/session.test.ts` | 5 | S/T/H | P | Refresh loss |
| API/validation | Independent strict schemas | Language mismatch | Zod/Pydantic | `shared/api_contracts.py:QuestionRequest` | `web/tests/backend-contract.test.ts` | 6 | S/T/H | P | Defaults differ |
| Applied AI integration | Adapter selection | Transport differences | Provider SDK/adapters | `interview_app_backend/llm/client.py:call_llm` | `tests/test_google_provider.py` | 2 | S/T/H | P | No novel model |
| LLM orchestration/prompts | Count/schema correction | Invalid generated bundles | JSON/prompt constraints | `interview_app_backend/llm/question_contract.py:validate_question_response` | `tests/test_question_contract_regression.py` | 1,2 | S/T/H | P | No prompt superiority study |
| Structured evaluation | Relevance-to-score pipeline | Uncontrolled judgement | Python/services | `interview_app_backend/services/evaluation_pipeline.py:EvaluationPipeline` | `tests/test_evaluation_pipeline.py` | 1 | S/T/H | P | No human benchmark |
| Grounding/confidence | Supported feedback and separate verdict | Unsupported coaching | Evidence heuristics | `interview_app_backend/services/evaluation_grounding.py:ground_evaluation_result` | `tests/test_performance_reliability_separation.py` | 1 | S/T/H | P | Not statistical calibration |
| Cybersecurity | Independent identity/authentication | Unauthorised work | HMAC/strict origin | `shared/visitor_identity.py:validate` | `tests/test_distributed_admission.py` | 4 | S/T/H | P | Not certification |
| Privacy engineering | Request-local key lifecycle | Cross-session leakage | ContextVar/no-store | `config/provider_selection.py:Selection` | `tests/test_provider_selection.py` | 2,4 | S/T/H | P | Provider retention unaudited |
| Distributed systems | Retain capacity for active transports | Response/work mismatch | Deadlines/async cleanup | `api/admission.py:Admission` | `tests/test_lease_lifecycle.py` | 3 | S/T/H/L | P | Hosted service remains separate |
| Redis/atomic coordination | Owned leases and counters | Races across instances | Redis/Lua | `api/admission_scripts.py:ADMIT` | `tests/test_distributed_admission_real_redis.py` | 3 | S/T/H | P | Identity can reset |
| Cloud/serverless | Separate deployment roots | Runtime/environment drift | Vercel/configuration | `vercel.json`, `web/vercel.json` | `tests/test_preview_configuration.py` | 7 | S/T/H | P | Current cloud unverified |
| DevOps/automation | Source-bound recovery | Wrong project/source | PowerShell/manifests | `scripts/recover-vercel-frontend.ps1` | `tests/test_frontend_bypass_recovery.py` | 7 | S/T/H | P | Windows operator inputs |
| CI/CD | Isolated quality/release gates | Unsafe repeat writes | Ubuntu jobs/receipts | `.github/workflows/ci.yml` | `tests/test_production_release.py` | 7,8 | S/T/H | P | Fresh Linux gate open |
| Testing/regression | Real boundary plus mocked providers | Fixture and contract regressions | pytest/Node/Playwright | `web/tests/browser-servers.ts:stopOwnedServer` | `web/tests/browser-lifecycle.test.ts` | 8 | S/T/H | P | No live quality inference |
| Reliability/performance | Measure and compact representation | Failed corpus budgets | Static HTML/gzip/codec | `web/lib/docs/markup.ts:packMarkup` | `web/tests/docs-performance.test.ts` | 10 | S/T/H/L | P | Local bytes, not production speed |
| Product/documentation/accessibility | Traceable approved reader | Evidence drift and publication | Markdown/AST/SSR/axe | `web/lib/docs/content.ts:loadCatalogue` | `web/tests/docs-traceability.test.ts`, `web/e2e/docs-portfolio.spec.ts` | 9 | S/T/L | P | Manual conformance open |

## Independent verification and outcomes

Use the [source directory](/docs/resources/references), [reproducible checks](/docs/development/testing) and [gate register](/docs/testing/evidence-and-gaps). The performance case reports actual recorded local bytes. Other results are implemented behaviour and scoped regression evidence, not invented adoption, fairness, educational or employment outcomes. [Future work](/docs/resources/roadmap) separates missing evidence and proposed functionality from completed engineering.
