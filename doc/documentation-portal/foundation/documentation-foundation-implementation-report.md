# Documentation foundation implementation report

4 December 2026. Local implementation against source base
`1b4bde7dd1079cf4fd814312245eec39d48cfeec`; no commit or release performed.

## Delivered architecture

The existing Next.js frontend now owns `/docs` and a statically generated catch-all
for approved category/leaf routes. `/` retains its existing interview state owner.
The application Documentation link opens a labelled new tab with `noopener`.
Launch InterviewIQ returns to `/`. No backend or provider configuration changed.

Seven substantive pages demonstrate the complete reader foundation: home,
introduction, practice quickstart, architecture, request lifecycle, API catalogue
and backend health. The manifest tracks all 75 approved-plan route identities:
seven approved, one synthetic draft fixture and 67 planned. Draft/planned entries
are absent from public navigation/search/static parameters. Category cards without
published content explicitly say planned and have no links.

Canonical public content lives in `web/content/docs/`; historical `doc/` files
are editorial references, never automatically ingested. Source/privacy review is
explicitly Codex self-review, not independent human approval. Exact byte hashes
bind approved Markdown and the static diagram; edits invalidate approval.

## Dependencies

Added exact pins: react-markdown 10.1.0, remark-gfm 4.0.1 and Shiki 4.6.0.
Registry metadata reports MIT licences; React >=18 and Node >=20 requirements
fit the installed React 19/Node 24. Install used `--ignore-scripts`; no framework
upgrade, search service, MDX compiler or client highlighter was introduced.
Lockfile and installed dependency graph were checked. The advisory report identifies
pre-existing ESLint transitive cross-spawn 7.0.6 (one critical advisory entry).
No added documentation library is named in that audit result. Remediation remains
a separate dependency/release gate; no clean vulnerability audit is claimed.

## Files and responsibilities

- `web/app/docs/`: routes, safe errors/not-found, metadata and scoped visual system.
- `web/components/docs/`: reader, navigation/drawer, search, themes, TOC, modal focus and copy.
- `web/lib/docs/`: typed 75-route manifest, safe AST/path/hash validation, search and asset approvals.
- `web/content/docs/`: seven reviewed articles and one synthetic unpublished canary.
- `web/public/docs-assets/`: one reviewed original static SVG.
- `web/scripts/docs/`: check, generate and built-output membership checks.
- `web/tests/docs-publication.test.ts`, `web/e2e/docs.spec.ts`: focused infrastructure/browser tests.
- Integration: `web/components/interview-app.tsx`, `web/app/globals.css`,
  `web/package.json`, lockfile, `.gitignore`, AGENTS.md and three required manuals.

## Decisions and deviations

The selected Markdown architecture and existing runtime/deployment roots are retained.
One measured routing adjustment: Next 16.4.6 with `dynamicParams=false` returned
the global 404 before the docs not-found boundary could render. `dynamicParams=true`
allows unknown slugs to reach explicit `notFound()` inside the docs layout. Approved
routes still use `generateStaticParams`/force-static; unknown slugs only look up the
allowlisted catalogue and never become filesystem paths or published pages.
No comprehensive technical migration, individual contribution claim, schema projection
pipeline or full case study was added. Those are later content phases.
All docs remain noindex; canonical domain/sitemap activation awaits release confirmation.
No release/recovery script was broadened: old exact-source plans must continue rejecting
this changed source. Normal future committed `web/` archives include content/assets and
the build regenerates search; future release evidence selection must explicitly bind them.

Approved wireframes guide the original blue/ink/white interface. Rails are sized to fit
the available 1440px reading grid; inline contents appears below 1200px, drawer below 900px.
No vendor visual assets, branding, fonts or source were copied.

Preservation: pre-existing staged audit reports remain staged; planning files were observed
becoming staged during work and were not staged by this task. Only the existing progress
log receives an appended foundation section; original planning prose remains intact.
No historical record was deleted or comprehensively rewritten.

Verification outcomes and limitations are tracked in the separate verification,
visual-quality and acceptance reports. No remote deployment, inference, credentials,
Production settings, paid resource, commit or push was performed.
