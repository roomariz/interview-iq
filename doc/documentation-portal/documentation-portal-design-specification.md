# Documentation portal design specification

Status: implementation-ready proposal; no portal implementation authorised.
Revision: 4 December 2026, Europe/Berlin; source `1b4bde7dd1079cf4fd814312245eec39d48cfeec`.

## Reading order and authority

Start here, then read the [information architecture](documentation-information-architecture.md),
[route map](documentation-route-map.md), [wireframes](documentation-ui-wireframes.md),
[content strategy](documentation-content-strategy.md), [framework evaluation](documentation-framework-evaluation.md),
[publication policy](documentation-security-publication-policy.md), [implementation plan](documentation-implementation-plan.md),
[acceptance criteria](documentation-acceptance-criteria.md) and [progress log](documentation-portal-progress-log.md).
These are local planning records, not automatically public portal content.

Product intent comes from `doc/product_requirement/PRODUCT_REQUIREMENT_DOCUMENT.md`.
Current behaviour comes from source and `doc/product_requirement/runtime-specifications.md`.
Reuse the [audit findings](../audit/2026-12-04/repository-audit-report.md), not a new whole-repository audit.
Preserved requirements, original mock-ups and historical verification remain unchanged.

## Outcome and audiences

Provide public `/docs` documentation for candidates, developers, operators and technical reviewers.
Enable task discovery, an accurate explanation of implemented engineering, and traceable evidence.
The reading experience requires no interview session, provider key, backend request or visitor cookie.
Public documentation does not make protected backend endpoints public.
All sitemap entries are proposed; none is a current delivered documentation route.

## Compatibility findings rechecked in source

| Area | Observed constraint | Design response |
|---|---|---|
| Routing | `web/app/page.tsx` mounts `InterviewApp`; root layout supplies metadata/CSS | Add nested `app/docs` routes; preserve `/` and its client state owner. |
| Runtime | `web/package.json`: Node 24.x, Next 16.4.6, React 19.3.1, Zod 4.6.7 | Use existing App Router; no framework upgrade as part of the portal. |
| Styling | `web/app/globals.css`: plain CSS, ink/blue/paper tokens; broad element rules | Use scoped `.docs-root` styles and local CSS modules; audit inherited buttons/headings. |
| Libraries | No Markdown, MDX, search, highlighting or component framework in direct dependencies | Proposed dependencies require a later isolated compatibility spike and pinned lockfile changes. |
| Build | `npm run build` is `next build`; npm lockfile v3; strict TS | Keep normal server-capable Next build, not whole-app static export. |
| HTTP | `web/app/api/interview/[action]/route.ts`: POST, Node, maxDuration 300 | Do not import/re-export proxy code from docs. No new backend endpoint. |
| Boundary | `web/lib/proxy.ts` validates origins, bodies, response schemas and trusted destination | Documentation rendering must not depend on these request credentials. |
| Middleware | No frontend middleware/proxy entry file found; `web/lib/proxy.ts` is an application helper | Do not add authentication middleware for public reading. Backend middleware stays unchanged. |
| Headers | `web/next.config.ts` applies five headers including global `Cache-Control: no-store`; no CSP declared | Preserve headers initially; measure docs delivery before any separately reviewed cache/CSP change. |
| Hosting | `web/vercel.json`: Next.js, `npm ci`, Frankfurt, automatic Git deployments disabled | Keep independent frontend root; no backend configuration changes. |
| Packaging | Root `vercel.json` excludes `doc/**` and `web/**` from backend | Canonical future public content belongs inside `web/`, available to frontend builds alone. |
| Tests | Node tests, Playwright and real FastAPI with mocked services; Ubuntu CI jobs | Extend existing patterns; no provider/network calls in test fixtures. |

## Reference analysis and original direction

Reviewed [OpenAI documentation](https://developers.openai.com/api/docs) on 4 December 2026
using extracted page structure, desktop screenshot and search-open accessibility state.
Observed: product/topic navigation, grouped sidebar, quickstart-first landing, restrained typography,
highlighted code with language/copy controls, collapsible legacy groups and a focused search overlay.
The extracted page also exposes theme controls. These are general interaction patterns.
Use audience entry links and small task lists rather than reproducing its large product catalogue.

Right-hand contents, breadcrumbs, responsive navigation and light/dark/system behaviour below are
InterviewIQ requirements. This review did not certify the reference site's mobile behaviour,
contrast, screen-reader support, keyboard shortcuts, or theme persistence. Do not copy its assets,
wording, branding, source, Ask AI feature or distinctive page composition.

## Layout and visual system

Original reading layout: 64px header, 256px category rail, article up to 76ch, 208px contents rail,
24–40px gaps; centred at max-width 1440px. At <1200px move contents inline; <900px use menu drawer.
At 320px everything reflows except locally scrollable code/schema tables. See wireframes.

Use existing InterviewIQ wordmark treatment, left-aligned beside its existing mark.
Use blue `#2356d8`, ink `#172b39`, white article background, paper `#f5f7f9`, line `#dce3e8`.
Proposed docs secondary text `#4f626f`; current app muted colour is not assumed accessible on all surfaces.
Dark proposal: background `#101820`, surface `#182530`, text `#e6edf3`, secondary `#b3c2cf`,
link/focus `#9bbaff`, border `#425460`. Validate all states against acceptance contrast thresholds.
Arial/Helvetica body, system monospace code; no remote font request. Body 16px/1.7, code 14px/1.6,
H1 32px/1.2, H2 24px/1.35, H3 19px/1.4. Spacing scale 4/8/12/16/24/32/48px.
Minimal borders, 6–8px control radius, no decorative gradients or motion-dependent information.

## Component responsibilities

| Component | Responsibility | Rendering |
|---|---|---|
| DocsLayout / DocsHeader | Brand, Docs, application link, source link, skip links, theme/search triggers | Server shell with small client controls |
| DocsSidebar | Manifest order, category disclosure, active link, mobile drawer | Server links; client disclosure/drawer |
| DocsArticle | Breadcrumb, title, summary, revision/status, approved Markdown AST | Server |
| DocsTOC | H2/H3 links and active section; sticky offset | Server links; client IntersectionObserver |
| DocsSearch | Lazy index load, local full-text matching, accessible modal/results | Client island |
| DocsTheme | Light/dark/system selection confined to docs subtree | Client island |
| CodeBlock / CopyButton | Build-time syntax tokens, language label, copy plain code and feedback | Server tokens; client copy |
| Callout / SchemaTable / Diagram | Semantic static content, warning label, field descriptions, text equivalent | Server |
| DocsFooter | Previous/next, source references, reviewed date and revision | Server |

No component imports `use-interview`, provider clients, `proxy`, `visitor` or environment secrets.
Search/contents/copy/theme fail independently; article and ordinary links remain readable without JS.

## Proposed architecture

```mermaid
flowchart LR
  C[Reviewed Markdown in web/content/docs] --> M[Explicit publication manifest]
  M --> V[Validate paths, metadata, links and safe AST]
  V --> P[Static docs pages and TOC]
  V --> I[Approved text-only search index]
  V --> S[Sitemap and revision metadata]
  P --> B[Public browser reader]
  I --> B
  B -. application link: leaves docs .-> A[Existing interview application]
  A --> N[Existing Next.js proxy]
  N --> F[Existing FastAPI and Redis/provider boundary]
```

The dotted link is user navigation, not shared state or a docs-to-provider request.
Leaving `/` unmounts ephemeral interview state: app-to-docs links should open a new tab with
clear labelling and `rel="noopener"`; docs-to-app links explain that they start/open the application.
Do not promise a resumable session or move its state into the root layout.

## Current interview flow to explain in public content

```mermaid
sequenceDiagram
  participant B as Browser / ephemeral state
  participant N as Next.js same-origin proxy
  participant F as FastAPI boundary
  participant R as Redis admission
  participant P as Provider adapter
  B->>N: POST action, JSON, optional personal key
  N->>N: Origin, bounded body and Zod checks
  N->>F: Server bearer, signed visitor, validated request
  F->>F: Authenticate and validate; apply ingress controls
  F->>R: Atomically reserve quota and owned lease
  R-->>F: Admit or reject
  F->>P: Question/evaluation work under deadline
  P-->>F: Untrusted structured output
  F->>F: Validate count/schema, relevance/grounding as applicable
  F-->>N: Validated result or sanitised error
  N-->>B: Validated result, no-store, HttpOnly visitor cookie
  F->>R: Release when owned work is complete
```

This sequence describes admitted provider work, not every action: catalogue, context and health have
different service work. Lease renewal/retention may outlive an HTTP timeout until provider work settles.
It is a conceptual source-backed diagram, not a measured trace or guarantee of immediate cancellation.
Redis contains expiring resource-control records; providers process submitted text. Browser state owns
navigation and exports; neither Redis nor the signed visitor cookie stores a recoverable interview.

## SEO, performance and release boundaries

Generate approved route params and metadata at build time; unknown slugs return 404.
Each page has one H1, unique title/description, canonical path and stable heading anchors.
Use the supplied `https://interviewiq-lemon.vercel.app` as proposed canonical origin, subject to
release confirmation. Preview: noindex; Production: index only reviewed routes.
Generate `/sitemap.xml` from the same manifest; `/robots.txt` excludes API paths and links sitemap.
Robots rules are discovery guidance, never access control. Existing application metadata stays intact.
Load the search index only on intent; no third-party search, analytics, fonts or runtime diagrams.
Static generation does not override existing no-store response policy or prove CDN cache behaviour.

Release, live inference, cloud configuration, credentials, dependency installation, application edits,
commits and pushes are outside this planning task. Production/Preview state remains an external gate.
