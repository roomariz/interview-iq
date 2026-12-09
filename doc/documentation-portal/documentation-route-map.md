# Documentation route map

7 December implementation status: all original 75 assignments now have reviewed
local content. The historical proposal below is preserved; the typed manifest and
[final coverage projection](portfolio/final-documentation-coverage-matrix.md) govern
actual availability. No new route, sitemap activation or hosted release is introduced.

Proposal: 4 December 2026; authoritative page catalogue is the
[information architecture](documentation-information-architecture.md).
Route changes below are planned, not installed or deployed.

## Existing routes to preserve

| Route | Current owner | Access and invariant |
|---|---|---|
| `/` | `web/app/page.tsx` → `InterviewApp` | Existing interview UI, React-owned ephemeral state. |
| `/api/interview/[action]` | `web/app/api/interview/[action]/route.ts` | POST same-origin browser boundary; existing action allowlist/authenticated upstream. |
| Backend `/api/interview/*` | `api/interview.py` + `api/security.py` | Protected service API; no public SDK or arbitrary third-party browser access. |
| Backend `/api/health` | `api/index.py` | Application-public GET; hosted edge protection can still restrict it. |

No current frontend `/docs`, search, sitemap, robots, middleware or Markdown routes were found.
FastAPI's documentation/schema exposure is a separate operator concern (audit F10), not this portal.

## Route derivation

For every IA row: group `g`, slug `s` → `/docs/g/s`; `index` → `/docs/g`.
Root `/docs` is the overall landing. Keep lowercase kebab-case URLs, no file extensions or query-based pages.
This gives one canonical URL per page and no alias for `/docs/introduction/index`.
Do not publish `/docs/index` or arbitrary directory/file paths.
The compiled manifest is the only routing/navigation/search/sitemap input.

| Group route | IA section | Canonical future content directory | Default audience |
|---|---|---|---|
| `/docs/introduction` | Introduction | `web/content/docs/introduction/` | All |
| `/docs/guides` | User guides | `web/content/docs/guides/` | Candidate |
| `/docs/architecture` | System architecture | `web/content/docs/architecture/` | Developer/reviewer |
| `/docs/ai` | AI engineering | `web/content/docs/ai/` | Developer/reviewer |
| `/docs/security` | Security and reliability | `web/content/docs/security/` | Developer/operator |
| `/docs/api` | API reference | `web/content/docs/api/` | Developer |
| `/docs/development` | Developer guides | `web/content/docs/development/` | Developer |
| `/docs/testing` | Testing and validation | `web/content/docs/testing/` | Developer/reviewer |
| `/docs/operations` | Deployment and operations | `web/content/docs/operations/` | Operator |
| `/docs/engineering` | Engineering portfolio | `web/content/docs/engineering/` | Reviewer |
| `/docs/resources` | Resources | `web/content/docs/resources/` | All |

Content mapping: `/docs` → `web/content/docs/index.md`; group index → `group/index.md`;
leaf → `group/slug.md`. Explicit manifest entries resolve these fixed files at build time.
Do not interpolate route params into filesystem reads, even with a regex check.
Example: `/docs/ai/relevance` maps only to its approved manifest entry.

## Proposed frontend file structure

```text
web/
  app/
    docs/
      layout.tsx                   docs-only shell, no request cookies/env access
      page.tsx                     root docs landing
      [...slug]/page.tsx           category/leaf pages from explicit params
      not-found.tsx               docs missing-page links
      error.tsx                   safe rendering failure with retry
      docs.module.css             scoped layout, prose and theme tokens
    sitemap.ts                    reviewed production URLs only
    robots.ts                     environment-aware discovery rules
  components/docs/
    header.tsx                    brand and task navigation
    sidebar.tsx                   category disclosure and mobile drawer
    article.tsx                   server-rendered approved content
    toc.tsx                       heading anchors and client active tracking
    search.tsx                    local index modal
    theme.tsx                     docs-scoped theme
    code.tsx                      token presentation
    copy.tsx                      clipboard island
    callout.tsx                   controlled semantic callouts
    schema.tsx                    generated schema tables
    footer.tsx                    page neighbours and revision
  lib/docs/
    manifest.ts                   typed explicit page/asset approvals
    content.ts                    server-only path resolution and AST validation
    headings.ts                   deterministic IDs and heading list
    search.ts                     pure matching/ranking shared with tests
    generated/                    generated approved index/schema projections
  content/docs/                   canonical reviewed public Markdown
  public/docs-assets/             explicitly reviewed static diagrams/images
  scripts/docs/
    check.ts                      planned metadata/link/publication validator
    generate.ts                   planned deterministic derived artefacts
  tests/docs-*.test.ts             pure validator, content and search tests
  e2e/docs.spec.ts                 reader/navigation/security regressions
```

Use the required catch-all for non-empty slugs with `generateStaticParams`, `dynamicParams = false`
and explicit static rendering; root has its own page. Recheck exact Next 16.4.6 build behaviour in the spike.
Category index entries must emit params with one segment; leaves emit two segments.
No remote content fetching, runtime file enumeration, rewrite to FastAPI or new API route is needed.
Search index should be a static generated public asset derived from approved text, lazy-fetched by the modal.
Generated outputs must be recreated before `next build` and covered by the same approval manifest.

## Navigation semantics

Breadcrumb: Docs → group → page, using the manifest hierarchy and `aria-current="page"`.
Sidebar groups use native disclosure/button semantics, contain ordered links and open the current group.
Only one active page; use exact canonical matching so `/docs/api` is not active on every API leaf.
Previous/next use manifest reading order across approved pages; no wrap at ends and no draft links.
The landing exposes first tasks for candidates, developers and reviewers; each category has its own landing.
Stable heading IDs are derived once from the Markdown AST; duplicates get deterministic numeric suffixes.
Both TOC and search deep links use those IDs. Heading renames retain reviewed alias anchors where safe.

## Discovery, redirects and route safety

New application-to-docs link is future authorised implementation scope only; label new-tab behaviour
to preserve current session state. Direct `/docs` URLs work without backend availability.
No wildcard redirects or rewrites; no redirect of old repository documentation automatically.
For a future intentional rename, record an explicit old→new permanent redirect and test it.
Unknown, encoded traversal, empty synthetic segments, disallowed extensions and draft slugs return 404.
Never expose source files through a download endpoint. Avoid route names reserved by Next internals.
Sitemap includes only canonical approved documentation and separately reviewed existing app URLs;
no APIs, Preview hosts, draft routes, private records, or source blob/download endpoints.
Not-found pages retain Docs navigation and search; a build-time invalid reference blocks the build.
