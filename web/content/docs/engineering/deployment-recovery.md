## Overview and baseline

Independently deployed frontend and backend components introduce configuration and protection boundaries beyond application code. Historical Preview recovery encountered root/framework configuration and cross-project bypass failures: a working backend did not mean the frontend could reach it. Recovery had to preserve other credentials and respect a bounded deployment authorisation.

[Commit b879da8](https://github.com/roomariz/interview-iq/commit/b879da871c88715aeb4ff376904cf024ece9d398) records the recovery. [Commit 977a777](https://github.com/roomariz/interview-iq/commit/977a7774664380989ae4b7b872874d861464731e) adds release/rollback automation. These are historical source milestones; this documentation revision is local and unreleased.

## Requirements, alternatives and selected approach

Protect both projects, separate environment scopes, bind approved source and configuration, preserve successful settings and stop on mandatory failures. Retrospective analysis: rebuilding both applications might conceal the cause while increasing change scope. A manual dashboard edit is quick but harder to bind to source/evidence. The implemented recovery uses isolated archives, explicit project context, manifest checks and durable receipts.

The dedicated `BACKEND_PROTECTION_BYPASS_SECRET` distinguishes the upstream backend token from frontend protection. Scripts verify source hashes and configuration before publication. One-use receipts constrain repeated writes; recovery plans reject manifest divergence. Private operator inputs and raw receipts are outside public documentation. See [deployment workflow](/docs/operations) and [recovery](/docs/operations/safeguards-and-recovery).

## Verification, results and residual risk

Synthetic PowerShell transports test plan/source rejection and bounded recovery without changing cloud resources. Historical accepted Preview records match selected source hashes; intercepted inference does not establish real provider quality. The initial failed authentication gate remains evidence of stopping correctly, not a successful release.

Current hosted configuration, fresh Linux CI and a usable Production rollback pair are not inferred from old receipts. Protection-on-failure can reduce availability. Windows-encrypted operator inputs limit portability. No deployment, credential rotation or current cloud inspection is performed for this portfolio.

## Companion case study: regression engineering

Verification is layered. Python tests cover service and ingress decisions with blocked external networking. Node tests cover state, proxy and Python/TypeScript responses. Playwright covers actual navigation, session privacy, mock workflows and the FastAPI fixture. Source-bound release tests cover operational rejection paths rather than live infrastructure.

CI separates backend/frontend jobs. Browser cleanup owns its child processes and checks closed ports. [Commit 738a54f](https://github.com/roomariz/interview-iq/commit/738a54fe91ce58ad37dc0cbb9c16bd03119c662e) records fixture/Node corrections; the current base adds hidden-file cleanup. Passing Windows checks does not close Linux CI. Test counts retain their cohort and date; unrelated runs are never added together. Read [testing strategy](/docs/testing).

## Companion case study: documentation as a subsystem

The documentation portal has an explicit route manifest, exact-content approval hashes and reviewed asset allowlists. Markdown AST and URL validation reject executable HTML and unreviewed sources. Static rendering keeps complete articles available without JavaScript; client islands enhance search, copy, navigation, themes and table-of-contents tracking.

The generator derives approved-only navigation, highlighted articles and full-text membership. Search retains canonical headings and retrieves original excerpts from static HTML. Source revision/review metadata distinguishes committed implementation from working-tree documentation. Traceability checks resolve source symbols, test files and requirement IDs. Publication security spans HTML, Flight output, static assets and search, not just Markdown review.

Retrospective trade-off: raw Markdown routing would be easier, but could publish unreviewed repository content. Exact-byte approval increases maintenance work and makes content changes explicit. These controls demonstrate documentation engineering, not independent editorial certification. The content pipeline is implemented under `web/lib/docs/` and `web/scripts/docs/`.

## Companion case study: measured performance remediation

The advanced documentation build failed its original 2,000,000-byte aggregate HTML and 50,000-byte gzip search limits. A successful build alone was insufficient for acceptance. The local remediation kept all 65 then-approved pages and the original collectors/toolchain definitions. On Windows with Node 24.22.3 and Next.js 16.4.6, the collector sums `docs.html` and every nested documentation HTML file from the production build; search uses Node `gzipSync` defaults. No page is excluded and uncompressed HTML is not replaced by a compressed transfer estimate.

| Local 65-page measurement | Before | After | Reduction |
| --- | ---: | ---: | ---: |
| Aggregate HTML, bytes | 4,172,440 | 1,858,695 | 55.45% |
| Search index gzip, bytes | 61,993 | 41,149 | 33.62% |

The root causes were duplicated navigation, repeated serialised React element data and redundant search fields. Approved shared navigation metadata and an on-demand mobile drawer reduced duplication. Build-produced article markup plus shared tag interning reduced Flight representation while still expanding full static HTML. A compact term-membership index reused shared metadata and retained exact search token/heading coverage; visible excerpts use canonical HTML.

The original articles, examples, diagrams, accessible controls, application behaviour and publication safeguards were preserved. Round-trip, search-ranking/excerpt, no-JavaScript, browser and axe regressions accompanied size checks. Shared JavaScript increased from 221,860 to 227,397 gzip bytes: HTML savings were not JavaScript savings. The recorded paired server-only comparison found a 6,044-byte initial-JavaScript increment, not a universal performance speedup.

These are historical local Windows build measurements, not live production latency or scalability. The current larger corpus must pass the same limits separately. Additional repeated-text transport optimisation is described in the current revision's performance record; it does not change these historical figures. No content is excluded to manufacture a passing budget.

## Capabilities and supporting evidence

This work demonstrates controlled release automation, configuration diagnosis, regression infrastructure, accessible documentation tooling and measurement-led optimisation. Inspect `scripts/vercel/`, `web/tests/browser-servers.ts`, `web/lib/docs/markup.ts`, `render.tsx`, `traceability.ts` and `web/scripts/docs/generate.ts`. [History and skills](/docs/engineering/history-and-skills) maps capabilities to evidence; [contributions](/docs/engineering/contributions) qualifies attribution.
