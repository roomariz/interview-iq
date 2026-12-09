# Documentation implementation plan

Proposal dated 4 December 2026; execution requires separate authorisation.
Dependencies below are logical delivery gates, not permission to install or publish.
All new files ≤250 lines, British English; preserve source/contracts/providers/security and original evidence.
Use the [acceptance criteria](documentation-acceptance-criteria.md) as the completion contract.

## Proposed verification commands

Existing commands from `web/`: `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`,
`npm run test:e2e` (includes a build). `PYTHON` must identify the project interpreter for cross-language tests.
Existing backend commands from root: `.venv/Scripts/python.exe -m ruff check .`,
`.venv/Scripts/python.exe -m pytest`, `python scripts/check_dependency_manifests.py`, `python -m pip check`.
Use platform-equivalent virtual-environment paths on Linux; CI uses Python 3.12 and Node 24 in both jobs.
No install/test command is executed by this planning package.

Proposed future scripts, not existing commands:
`npm run docs:check` → `tsx scripts/docs/check.ts`;
`npm run docs:generate` → `tsx scripts/docs/generate.ts`.
`docs:check` must validate manifest approval hashes, metadata, source paths, routes, links/anchors, safe AST,
assets, line limits and output/index membership. `docs:generate` must fail closed and regenerate approved
artefacts from scratch. Integrate check/generate before `next build`, keeping the existing e2e build path valid.
Node unit files use `docs-*.test.ts`, so the existing `tests/*.test.ts` script picks them up.
New `e2e/docs.spec.ts` uses current Playwright infrastructure; no separate browser runner is proposed.

## Phase A — Infrastructure and route integration

Dependency: implementation authorisation, reviewed package selection and local spike.
Scope: exact dependency pins/lockfile, explicit manifest, canonical content root, server-only loader,
docs root/category/leaf routes and two synthetic pages. No migration of legacy operational records.
Confirm Next 16.4.6 static generation and server Markdown/highlighter compatibility; inspect packaging roots.
Build scripts must include generated assets in existing staged frontend archives; update source-manifest
checks only through reviewed code changes, preserving rejection of unrelated/secret files.
Acceptance: AC01–AC04/AC12; docs load without backend env/service and unknown/draft paths return 404.
Verify: `docs:check`, `docs:generate`, lint, typecheck, unit tests, build, targeted docs browser tests.
Evidence: versions/lockfile, actual route build output, static versus dynamic classification and request trace.
Stop if compatibility requires changing unrelated app/framework/runtime behaviour; revise design explicitly.

## Phase B — Layout and navigation

Dependency: A with passing isolation checks.
Scope: scoped CSS, brand/header, grouped sidebar, breadcrumbs, page neighbours, TOC, mobile drawer,
light/dark/system controls and safe app/docs links. Do not lift interview state or change global theme.
Acceptance: AC05–AC08; semantic navigation works without JS; all viewport/theme states are reviewable.
Verify: lint, typecheck, unit tests, build, `npm run test:e2e -- --grep docs`.
Evidence: screenshots at 320/768/1024/1440, keyboard trace, no-JS article and app style comparison.
The grep selector is a future test-title convention; new docs tests must include “docs” in their titles.

## Phase C — Search and content rendering

Dependency: A/B.
Scope: approved AST renderer, safe URLs/assets/callouts/tables, static highlighting, copy controls,
heading IDs, lazy full-text index and keyboard search. No third-party search or executable MDX.
Acceptance: AC03/AC04/AC08–AC10/AC14; malicious fixtures cannot execute or enter public artefacts.
Verify: docs check/generate, unit tests, lint/types/build and targeted browser search/clipboard/error tests.
Evidence: index membership diff, malicious-content rejection, clipboard failure recovery and size/latency results.

## Phase D — Verified technical content migration

Dependency: A–C; page-by-page technical/privacy approval.
Scope: introduction, user/developer guides, current system/AI/security explanations and resource pages.
Resolve public representations of F01–F09/F11–F13; preserve unmet features as planned and historical originals.
Keep current manual ownership until each migrated page is accepted; convert duplicates to pointers only
within an authorised migration. Reconcile all affected FR/NFR IDs using the audit traceability matrix.
Acceptance: AC11–AC13; every published claim has a source/status and no stale legacy feature claims.
Verify: docs check/generate, source-symbol review, link/anchor/line checks, unit/build/browser reader checks.
Evidence: migration register mapping old heading → canonical route, original provenance and review status.

## Phase E — Diagrams and API reference

Dependency: A/C/D.
Scope: current topology, trust/data-flow and request-sequence diagrams with text equivalents; approved
schema projections, endpoint pages and synthetic request/response/error examples for all five POST actions.
No backend Swagger exposure, live API playground or remote schema fetch.
Acceptance: AC04/AC11/AC13/AC14; endpoint and error boundary matrix agrees with code and contract tests.
Verify: `.venv/Scripts/python.exe -m pytest tests/test_interview_api.py -q` from root;
`npm test` for cross-language/proxy examples; docs check/generate, build and targeted API reader tests.
All provider calls remain mocked; no assertion that a schema-valid synthetic response proves model quality.
Evidence: fixture names/results, schema drift report and reviewed static assets.

## Phase F — Engineering cases and portfolio evidence

Dependency: D/E; attribution review and sanitised evidence.
Scope: four initial case studies, history/skills and contribution ledger using all thirteen template sections.
Preserve negative results and distinguish recorded rationale from later explanation.
Publish individual contribution subpages only if attributable evidence and contributor review support them;
otherwise retain the neutral ledger page. No impact/novelty/adoption claims without corroboration.
Acceptance: AC11/AC12; all results source/date/environment-bound; no private receipts or personal details.
Verify: docs check, full commit/path resolution, case-template checklist and content/security review.
Evidence: public-safe source permalinks, assistance disclosures, sanitised result ledger and remaining gaps.

## Phase G — Accessibility, security and responsive validation

Dependency: all intended release pages and A–F.
Scope: whole approved route crawl, two-theme keyboard/no-JS checks, screen reader review, responsive/zoom,
contrast, safe renderer fuzz fixtures, path traversal/draft/private canary tests and resource isolation.
Acceptance: AC01–AC15, with exact pass/fail evidence and no waived mandatory privacy controls.
Verify: docs check/generate; lint/typecheck/unit/build; complete `npm run test:e2e`; backend mocked suite,
Ruff and dependency manifest/pip checks if integration/package changes invalidate prior evidence.
Proposed accessibility automation may use a separately reviewed axe dependency; manual keyboard,
screen reader and contrast checks remain required and are not replaced by an automated score.
Evidence: browser widths/themes, assistive technology/version, findings disposition and before/after budgets.

## Phase H — Production readiness and release verification

Dependency: G, fresh source-bound acceptance and explicit release approval.
Prepare reviewed frontend-only source/content/manifest hashes, dependency audits, environment comparison,
Preview noindex/Production indexing policy, deployment proposal and rollback candidate. Backend stays unchanged.
The existing immutable release/recovery plans bind old source; recheck archive/source-manifest compatibility.
Do not treat approval for implementing docs as approval for remote publication, push or inference.
Acceptance: AC16; confirmed canonical origin, safe headers, clean scope, accepted Preview and rollback plan.
Verify before approval: docs/build artefact checks plus existing offline deployment preflight as reviewed.
After separately authorised deployment: bounded docs GET/navigation/search/header checks only, no interview
submission/provider inference. Record actual deployment/content revision; a successful build alone is insufficient.
If the approved rollback pair is absent, establish a reviewed safe fallback before release; do not assume old
inert Production bootstraps are usable. Restoration/redeployment requires appropriate scoped authorisation.

## API publication matrix to implement in Phase E

All five POST actions have browser path `/api/interview/{action}` and the same path on protected FastAPI.
They share a path string, not an access policy; docs must visibly label each caller boundary.

| Action/method | Python request → response | Reference notes |
|---|---|---|
| POST `providers` | RequestModel → ProviderOptionsResponse | Availability catalogue, not proof of working live key/inference. |
| POST `context` | ContextRequest → ContextResponse | Parsed stack/competencies/gaps and separate session/request counts. |
| POST `question` | QuestionRequest → QuestionResponse | Exact requested count; one-question adaptive UI; validated meta and optional provider metadata. |
| POST `evaluate` | EvaluationRequest → EvaluationResponse | Actual question/answer/selection; scores, verdict, feedback/probe; allowed extensions. |
| POST `example-answer` | ExampleRequest → ExampleResponse | Text output; explicit unavailability message in free mode. |
| GET backend `/api/health` | none → `{"status":"ok"}` | Liveness handler only, not a Redis/provider-readiness check; no frontend counterpart. |

Schema truth: `shared/api_contracts.py`; browser specifics: `web/lib/contracts.ts`.
Record string/list/dict bounds, strict request extras, enums/defaults and response extras as implemented.
Backend known categories include unauthorised/visitor_identity, validation/request_size, rate_limit/busy,
rate_service/configuration, timeout/provider_busy/provider_failure; inspect actual middleware for complete table.
Browser handler returns `error.code=request_failed` and sanitised messages; statuses may be mapped upstream.
Add invalid Origin, unknown action, content type, size, malformed JSON, provider timeout and schema-invalid
response cases using existing mocks. Do not promise internal backend codes/headers survive browser proxying.

## Open decisions and stop conditions

Exact package pins/peer compatibility and measured budgets need the implementation spike.
Canonical domain and present remote release/CI/Redis state need separate release verification.
Attribution and independently portable evidence remain content review gates, not grounds to invent claims.
Existing broken/oversized historical documents remain preserved until specifically authorised correction.
No feature gap (PDF/upload/persistence/follow-up loop) is to be implemented as documentation work.
