# Current runtime specifications and design status

Verified against the local source on 3 December 2026; this is documentation
verification, not a new application acceptance run or deployment certification.
The [current overview](high-level-architecture.md) describes the two applications.
The [preservation register](specification-preservation.md) identifies original designs.

## Implemented behaviour and contracts

| Area | Source of current behaviour | Verified specification |
|---|---|---|
| Browser session | [session.ts](../../web/lib/session.ts), [hook](../../web/lib/use-interview.ts) | React owns configuration, question, answers, adaptation and navigation. Restart resets state; reload/closure loses it. No interview recovery storage. |
| HTTP requests/responses | [Python models](../../shared/api_contracts.py), [Zod models](../../web/lib/contracts.ts) | Strict validated requests; context, question, evaluation and example-answer endpoints. Evaluation includes five integer scores 0–10, feedback/follow-up and optional reliability metadata. Original nested JSON examples are not HTTP schemas. |
| Context | [routes](../../api/interview.py) | Pasted CV/JD text; context returns inferred stack, competencies, gaps and separate session/request counts. Each context field is limited to 20,000 characters, not a 50 KB file-upload contract. |
| Adaptive questions | [routes](../../api/interview.py), [hook](../../web/lib/use-interview.ts) | New sessions request one question per call while preserving the returned session length. The API also retains explicit supported batch requests. Retry does not intentionally advance the question index. |
| Distribution | [question contract](../../interview_app_backend/llm/question_contract.py) | `distribution_for` assigns one category for a single question, or cycles five categories for a bundle: cv_based, jd_based, behavioural, deep_dive, gap_targeted. Exact request count and returned metadata are validated. This is not a guaranteed session-wide 40/30/20/10 split. |
| CV extraction | [parser](../../interview_app_backend/cv/parser.py) | Current parsing uses regular expressions/keywords, not the historical LLM extraction design. Parsed data can include contact details; use synthetic data for verification. |
| CV/JD gaps | [gap service](../../interview_app_backend/services/gap_analysis_service.py) | Compares parsed skill sets, returns matching/missing skills, summary and experience difference. Rich project/impact and inferred-seniority schemas remain design material. |
| Verdict | [shared scoring](../../shared/scoring.py) | Mean of five scores ≥7 with reasoning ≥6 passes; mean <5 or reasoning ≤4 fails; otherwise borderline pass. Candidate performance and evaluator uncertainty remain separate. |
| Evaluation input | [HTTP models](../../shared/api_contracts.py) | Evaluation submits the actual question and trimmed 50–2,000-character answer. The historical metadata/CV/JD envelope is not this endpoint's request. |
| Reporting | [session summary/export](../../web/lib/session.ts) | Browser computes dimension averages, summary, strengths/improvements, latest recap and JSON downloads with demonstration notice. Backend report services do not establish browser PDF export support. |

## Authentication and privacy boundaries

The [server proxy](../../web/lib/proxy.ts) keeps `BACKEND_API_SECRET`,
`BACKEND_VISITOR_SIGNING_KEY` and protection-bypass secrets in server environments.
The bearer secret authenticates Next.js to FastAPI. The signing key is shared
with the backend verifier; it is distinct from the bearer secret.

The proxy issues or validates an opaque HMAC-SHA256 visitor token, not a user-chosen
identity. The [route handler](../../web/app/api/interview/%5Baction%5D/route.ts)
sets it in an HttpOnly, SameSite=Strict cookie, Secure on HTTPS, with a one-day
maximum age. The browser holds this token, never its signing key. It is not a
saved interview and cannot recover answers or CVs after refresh.

[FastAPI middleware](../../api/security.py) independently verifies bearer credentials
and validates visitor signature and expiry when a signing key is configured.
[Production configuration](../../api/configuration.py) requires signed visitors,
strong separate secrets and Redis. [Identity validation](../../shared/visitor_identity.py)
derives a keyed quota identifier. Redis holds expiring quotas/leases, not interview
content. Preserve admission limits, deadlines, request size limits, no-store
responses, private logs, provider budgets and failure-closed production controls.

Same-origin checks, bounded JSON reading and Zod validation run in the proxy;
Pydantic validation and input guards run in the backend. React text escaping is
part of safe rendering, not automatic universal XSS protection. Validate inputs,
avoid unsanitised HTML, and retain malicious-content regression coverage.
The signed identity does not replace request authentication or model-output checks.

## Prompt and evaluation specification authority

Current prompts live in [config](../../config/prompts_config.py),
[question generation](../../interview_app_backend/llm/prompts/question_generation_prompt.py)
and [evaluation](../../interview_app_backend/llm/prompts/evaluation.py), with existing
contract parsing, grounding and finalisation services. Question output shape is
bound to the explicit request contract and configured prompt style. Evaluation
requires evidence from the actual question/answer; historical minimum feedback
counts, universal STAR/metrics expectations and confidence heuristics must not
replace current grounding, relevance or canonical trust rules.

The original scoring rationale remains relevant, but only current scoring code
and preserved regression assertions define executed decisions and confidence.
Historical JSON timestamps, expiry fields and report benchmarking examples do
not create implemented storage, session expiry, peer cohorts or APIs.

## Planned functionality and retained acceptance criteria

The original CV-aware delivery design and acceptance checklist remain in
[CV engine design](prd-cv-engine-design.md) and
[acceptance/testing design](prd-acceptance-design.md). Retain as planned criteria:
PDF/TXT upload and encoding handling, LLM-extracted structured projects/impact,
deterministic 40/30/20/10 allocation with source-aware redistribution, richer
gap insights/recommendations and browser PDF reports. Their historical week/phase
schedule is not the current cleanup schedule or authorisation to implement them.

Rich report trends, readiness ratings, benchmarking, persistent cross-session
progress, anonymised analytics, freemium/B2B offerings and recruitment integrations
are product aspirations; local Phase 1 acceptance does not prove them delivered.
Keep tests for extraction formats, gap accuracy, distribution, reasoning fairness,
report contracts, injection, malformed JSON, API failures and session clearing.
Mock model calls in automated tests; separately approved live-model quality checks
must not be inferred from local deterministic fixtures.

## Generated declarations and clean checkouts

`web/next-env.d.ts` is tracked and generated by Next.js; do not hand-edit it.
The existing build-generated diff changes `.next/dev/types` imports to
`.next/types` imports. Both directories are ignored generated output and both
are included in [tsconfig](../../web/tsconfig.json). Keep the generated declaration
change as part of the accepted production build, not a manual path correction.
[package.json](../../web/package.json) runs `next typegen` before `tsc --noEmit`,
so clean-checkout type-checking generates route declarations first. Prior accepted
route-generation/type-check/build evidence is reused; no generation was rerun for
this documentation correction. Do not stage `.next/` or TypeScript build caches.
