# Documentation information architecture

Proposal dated 4 December 2026; all routes are future routes.
Each row defines a page purpose, audience and source of truth/implementation reference.
Full URL = `/docs/` + group + `/` + slug; `index` means the group landing route.
Root `/docs`: orient all audiences with task entry links, implemented/planned status and revision;
sources: PRD, `web/components/interview-app.tsx`, current runtime specifications and audit report.

## Source key

All paths below are repository-relative. Keys are editorial references, not a publication allowlist.
Only reviewed summaries may be published; source/history files are not copied automatically.
P = `doc/product_requirement/PRODUCT_REQUIREMENT_DOCUMENT.md` (intent only).
R = `doc/product_requirement/runtime-specifications.md`; U = `doc/manual.md`.
D = `doc/developer-manual.md`; T = `doc/test-manual.md`.
A = `doc/audit/2026-12-04/repository-audit-report.md` and its finding IDs.
E = `doc/audit/2026-12-04/verification-log.md` (dated evidence only).
C = `shared/api_contracts.py` + `web/lib/contracts.ts` (HTTP truth).
W = `web/lib/use-interview.ts` + `web/lib/session.ts` (session truth).
Q = `interview_app_backend/services/question_service.py` + `question_session_requests.py` in that directory.
V = `interview_app_backend/services/evaluation_pipeline.py` + `evaluation_service.py` in that directory.
S = `api/security.py` + `web/lib/proxy.ts` (security truth).
O = `doc/production-readiness-report.md` + `doc/production-release-runbook.md` (dated operator records).
K = `doc/audit/2026-12-04/engineering-case-study-inventory.md` (case IDs).
L = `doc/audit/2026-12-04/portfolio-evidence-assessment.md` (attribution/impact limits).
Audience codes: C candidate, D developer, O operator, R reviewer; A all.

## Introduction (`introduction`)

| Slug | Purpose | Audience | Source of truth and relevant implementation |
|---|---|---|---|
| index | Project overview and routes into documentation | A | P; R; `web/components/interview-app.tsx` |
| problem-and-purpose | Problem, objectives and intended beneficiaries; intended benefits only | A | P; `doc/product_requirement/user-pain-points.md`; L; interview-app welcome view |
| capabilities | Implemented versus planned capabilities and constraints | A | R; A F02–F07; W; `web/components/setup.tsx` |
| quickstart | Safe first practice steps and costs/privacy warning | C | U; setup component; W; no executable live request |

## User guides (`guides`)

| Slug | Purpose | Audience | Source of truth and relevant implementation |
|---|---|---|---|
| index | Choose a task in the practice workflow | C | U; `web/components/interview-app.tsx` |
| configuration | Role, difficulty, persona, model and session key choices | C | U; `web/components/setup.tsx`; `config/provider_selection.py` |
| cv-and-job-description | Pasted context, parsing limits and sensitive input handling | C | R; `interview_app_backend/cv/parser.py`; C |
| questions | One adaptive question per step; limits and retry | C | Q; W; A F04 |
| interview-workflow | Answer, feedback, sample, next, back, end and reset behaviour | C | W; `web/components/feedback.tsx`; A F02/F05 |
| evaluation-and-feedback | Rubric, coaching, probe and uncertainty interpretation | C | V; `web/components/feedback.tsx`; `shared/scoring.py` |
| summaries-and-exports | Summary calculation and JSON downloads; no routed PDF | C | W; `web/components/summary.tsx`; A F06 |
| troubleshooting | Invalid inputs, retry, lost state, catalogue and service errors | C | U; `web/lib/proxy.ts`; `web/lib/use-interview.ts` |

## System architecture (`architecture`)

| Slug | Purpose | Audience | Source of truth and relevant implementation |
|---|---|---|---|
| index | Current topology, ownership and trust boundaries | D/R | R; `doc/product_requirement/high-level-architecture.md`; S |
| frontend | Routes, components, ephemeral state and responsibilities | D | W; `web/app/layout.tsx`; `web/components/interview-app.tsx` |
| backend | Routes, services, provider adapters and responsibilities | D | `api/index.py`; `api/interview.py`; Q; V |
| request-lifecycle | Data flow, validation, admission, provider and response sequence | D/R | S; `api/admission.py`; V; C |
| contracts | Cross-language contracts and evolution responsibilities | D | C; `web/tests/backend-contract.test.ts` |
| decisions-and-trade-offs | Technology rationale and recorded versus inferred decisions | D/R | `doc/product_requirement/architecture-rationale.md` (historical); K CS-04/05/07; S |

## AI engineering (`ai`)

| Slug | Purpose | Audience | Source of truth and relevant implementation |
|---|---|---|---|
| index | AI pipeline map and capability limits | D/R | Q; V; R |
| providers | Existing adapters, configured versus selected routing, restricted modes | D/O | `interview_app_backend/llm/provider_clients.py`; `config/provider_selection.py`; `api/provider_selection.py` |
| prompts | Input boundaries, prompt contracts and structured outputs | D | `config/prompts_config.py`; `interview_app_backend/llm/prompt_contract.py`; C |
| contextual-and-adaptive-questions | Contextual generation, session focus and duplicate controls | D/R | Q; W; `interview_app_backend/services/question_similarity.py` |
| relevance | Substance-based assessment and off-topic treatment | D/R | `interview_app_backend/services/relevance_gate.py`; `relevance_assessment.py` in same directory |
| evaluation-and-scoring | Evaluation stages, five dimensions and deterministic verdict rule | D/R | V; `shared/scoring.py`; `shared/trust_defaults.py` |
| grounding-confidence-and-integrity | Evidence grounding, trust, coaching support and feedback consistency | D/R | `interview_app_backend/services/evaluation_grounding.py`; `feedback_integrity.py`; `evaluation_calibration.py` in same directory |
| failures-and-limitations | Timeouts, malformed JSON, retries, model bias and unvalidated outcomes | A | `api/errors.py`; `interview_app_backend/services/question_retry.py`; A F07; L |

## Security and reliability (`security`)

| Slug | Purpose | Audience | Source of truth and relevant implementation |
|---|---|---|---|
| index | Threat model: assets, actors, boundaries and residual risk | D/R/O | S; C; K CS-06; L; proposed threat-model synthesis labelled as such |
| authentication-and-identities | Bearer, signed visitor, cookie and hosted edge protection | D/O | S; `shared/visitor_identity.py`; `web/lib/visitor.ts` |
| validation-and-origins | Request bounds, sanitisation and destination/origin restrictions | D | C; S; `interview_app_backend/utils/validation.py` |
| resource-protection | Ingress throttle versus admitted work quotas and deadlines | D/O | `api/rate_limit.py`; `api/configuration.py`; S |
| redis-and-concurrency | Atomic quota/lease operations, renewal and owned release | D/O | `api/admission.py`; `api/admission_scripts.py`; `tests/test_lease_lifecycle.py` |
| privacy-and-data-lifecycle | Browser/server/provider/Redis retention and logging limits | A | W; S; `interview_app_backend/utils/private_logging.py` |
| errors-and-operational-limits | Fail-closed dependencies, cancellation and safe error mapping | D/O | `api/errors.py`; `interview_app_backend/llm/deadline.py`; S |

## API reference (`api`)

| Slug | Purpose | Audience | Source of truth and relevant implementation |
|---|---|---|---|
| index | Endpoint catalogue and browser versus protected service scope | D | `api/interview.py`; `api/index.py`; S |
| providers | Provider options POST, request defaults and response fields | D | C RequestModel/ProviderOptionsResponse; `api/interview.py` |
| context | Context POST with parsed capabilities and session limits | D | C ContextRequest/ContextResponse; `api/interview.py` |
| question | Question POST, exact count and metadata | D | C QuestionRequest/QuestionResponse; Q |
| evaluate | Evaluation POST, five scores, trust extensions and feedback | D | C EvaluationRequest/EvaluationResponse; V |
| example-answer | Example POST and configured free-mode restriction | D | C ExampleRequest/ExampleResponse; `api/interview.py` |
| health | Backend health GET, readiness meaning and edge restrictions | D/O | `api/index.py`; `api/configuration.py` |
| types-and-validation | Field types, enums, defaults, requiredness and limits | D | C; `shared/enums.py`; `web/tests/backend-contract.test.ts` |
| errors-and-authentication | Layer-specific error codes, statuses and caller requirements | D/O | `api/errors.py`; `api/security.py`; `api/index.py`; `web/lib/proxy.ts` |

## Developer guides (`development`)

| Slug | Purpose | Audience | Source of truth and relevant implementation |
|---|---|---|---|
| index | Prerequisites and development path | D | D; `web/package.json`; `pyproject.toml`; `.python-version` |
| installation | Python 3.12/Node 24 setup and reproducible installs | D | D; `requirements-dev.txt`; `web/package-lock.json` |
| environment | Safe variable names/examples, local versus hosted configuration | D/O | Root `.env.example`; `web/.env.example`; `api/configuration.py`; S |
| repository | Runtime roots and responsibility map | D/R | D; `api/index.py`; `web/app/page.tsx`; Q; V |
| frontend-and-backend | Separate local processes and supported extension seams | D | D; `web/package.json`; `api/index.py`; C |
| testing | Mocked testing commands and prerequisites | D | D; `.github/workflows/ci.yml`; `tests/conftest.py`; `web/playwright.config.ts` |
| conventions-and-contributing | British English, file limits, review and contribution workflow | D | `AGENTS.md`; `agents/project_rules.md`; CI; no automatic commit/push |

## Testing and validation (`testing`)

| Slug | Purpose | Audience | Source of truth and relevant implementation |
|---|---|---|---|
| index | Layered strategy and meaning of each verification category | D/R | E; `tests/conftest.py`; `web/tests/acceptance.test.ts` |
| unit-and-regression | Focused invariants for progression, scoring and privacy | D | `tests/test_single_question_steps.py`; `tests/test_performance_reliability_separation.py`; `web/tests/session.test.ts` |
| integration-and-contracts | Real HTTP boundaries with mocked services and schema checks | D | `web/tests/backend-contract.test.ts`; `web/e2e/fastapi.spec.ts`; C |
| browser-and-manual | Browser flow and manual acceptance protocol | D/R | T; `web/e2e/scenarios.spec.ts`; `web/playwright.config.ts` |
| ci-and-acceptance | CI jobs, pass/fail criteria and release evidence separation | D/O | `.github/workflows/ci.yml`; E; O |
| evidence-and-gaps | Historical versus current results and unexecuted gates | R/O | E; L; `doc/frontend-cleanup-acceptance.md`; no raw receipts |

## Deployment and operations (`operations`)

| Slug | Purpose | Audience | Source of truth and relevant implementation |
|---|---|---|---|
| index | Independent Vercel projects and deployment architecture | O/D | `web/vercel.json`; root `vercel.json`; R |
| configuration-and-environments | Project roots, runtime, region and environment separation | O | Both Vercel manifests; `scripts/deploy-vercel.ps1`; S |
| releases-and-drift | Plan/manifests/receipts, release automation and drift rejection | O/R | `scripts/release-production.ps1`; `scripts/vercel/production.ps1`; O |
| safeguards-and-recovery | Failure handling, monitoring limits and recovery steps | O | O; `scripts/recover-vercel-frontend.ps1`; `doc/frontend-bypass-recovery.md` |
| troubleshooting | Operator-only categories and safe diagnostic sequence | O | `api/errors.py`; S; recovery script; sanitised O summary |

## Engineering portfolio (`engineering`)

| Slug | Purpose | Audience | Source of truth and relevant implementation |
|---|---|---|---|
| index | Evidence-backed engineering overview and study catalogue | R/D | K; L; runtime references in each case |
| history-and-skills | Dated history and evidenced skills without novelty/impact inflation | R | Git log; `doc/audit/2026-12-04/technical-skillset-evidence-matrix.md`; K |
| contributions | Contribution ledger and attribution limits | R | L; Git diffs for a6447e1/53e5428/b879da8; contributor review pending |
| evaluation-integrity | Case study of relevance, trust and supported coaching | R/D | K CS-01/02/03; V; `tests/test_performance_reliability_separation.py` |
| frontend-contract-migration | Case study of migration and cross-language schema preservation | R/D | K CS-04/07; C; W; `web/tests/backend-contract.test.ts` |
| distributed-admission | Case study of atomic quotas and conservative lease lifecycle | R/D | K CS-05; `api/admission_scripts.py`; `tests/test_lease_lifecycle.py` |
| deployment-recovery | Case study of bounded cross-project recovery | R/O | K CS-08/10; recovery script; sanitised historical evidence only |
| applications-and-future | Intended beneficiaries, limitations and separately scoped future work | A | P; L; `doc/backlog/README.md`; R; no adoption assertion |

## Resources (`resources`)

| Slug | Purpose | Audience | Source of truth and relevant implementation |
|---|---|---|---|
| index | Resource and provenance directory | A | R; reviewed manifest/revision metadata proposed in content strategy |
| changelog | Curated source-bound changes and documentation revisions | A | Git log; source diffs; proposed public revision ledger |
| roadmap | Planned work distinguished from implemented features | A | `doc/backlog/README.md`; A; runtime references, no automatic completion ticks |
| glossary | Define rubric, trust, lease, proxy and context terms | A | C; V; `api/admission.py`; `web/lib/proxy.ts` |
| references | Reviewed primary references and source repository link | A | [Source repository](https://github.com/roomariz/interview-iq); primary vendor links in framework evaluation; C |
| revisions | Content/source revision, review dates and evidence status legend | A | Manifest contract in content strategy; E; Git commit provenance |

Each category landing provides a brief scope statement and ordered child task links, not duplicated articles.
Merged topics above are explicit sections on their page (for example evidence grounding, confidence
assessment and feedback integrity). No empty page is published merely to satisfy the sitemap.
Individual contribution subpages require corroborated attribution; until then the contributions page
explains the ledger and uncertainty without naming unsupported responsibilities.
