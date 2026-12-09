# Documentation framework evaluation

Decision proposal, 4 December 2026. No packages installed, resolved, benchmarked or upgraded.
Repository facts: Next 16.4.6/React 19.3.1/Node 24.x, plain CSS, four runtime dependencies,
strict TypeScript, npm lockfile, independently deployed `web/` frontend, global no-store headers.
Sources: `web/package.json`, `web/package-lock.json`, `web/next.config.ts`, `web/vercel.json`.

## Options

| Dimension | Custom Markdown shell | Fumadocs UI/core | Controlled reuse of repository docs |
|---|---|---|---|
| App Router | Fits nested docs routes and server components; exact pins need build spike | Documentation UI/layout integration available; exact existing peer compatibility unverified | Renderer-dependent; file placement must work with frontend build root |
| Dependency overhead | Propose react-markdown, remark-gfm, Shiki; small client islands; transitive size unmeasured | Additional framework/theme/search dependencies; actual graph not resolved | Low authoring duplication only if canonical content ownership is enforced; still needs renderer/search |
| Build performance | Parse/highlight only approved pages; measure time/heap on full catalogue | Framework content processing/search can simplify tooling; measure on same corpus | Reprocessing legacy files increases work and imports drift/private material if selection is loose |
| Security | No MDX execution/raw HTML; own strict manifest/link/asset policy | Framework is not a publication boundary; MDX/content loaders need separate controls | Broad glob is unsafe; only individually reviewed sources may enter pipeline |
| Maintenance | Own navigation/search/TOC accessibility tests | Maintained UI helps; upstream upgrades and conventions add coupling | Existing links, old requirements and operational content require editorial review |
| Styling | Reuses existing brand/CSS, scoped theme, no utility CSS migration | Default theme/components require integration work; adopting styling assumptions may broaden change | Source format does not solve visual design |
| Deployment | Normal Next build; content inside `web/`; no external service | Normal Next integration but bundling/peer/runtime behaviour must be proven | Reading parent `doc/` at deploy time is fragile with isolated root packaging |
| Best fit | Current modest static corpus and strict runtime isolation | Strong fallback if maintaining accessible custom interactions proves too costly | Useful migration strategy, unsuitable as automatic public ingestion |

An established framework was considered, not dismissed as inherently unsafe or slow.
No measured package-size/build-speed comparison exists. These are repository-fit judgements.

## Selected approach

Use a lightweight App Router documentation shell with plain reviewed Markdown and a controlled
content pipeline. Render through `react-markdown` with GFM tables, no raw HTML, and a narrow
component mapping. Use Shiki server/build-side for a fixed language/theme set; no browser highlighter.
Metadata lives in a typed manifest, avoiding an extra YAML parser/frontmatter dependency initially.
Headings, text index and rendered output share the parsed content and stable ID algorithm.

Proposed new runtime/build libraries: `react-markdown`, `remark-gfm`, `shiki` only.
Their exact stable versions, peer ranges, licences, advisories and transitive lockfile must be checked
when implementation is authorised; do not assume today's vendor docs certify existing pinned Next/React.
If the renderer's server-component/highlight integration cannot pass the spike, reassess Fumadocs
and record the new decision before broad implementation. Do not silently add an alternate renderer.

Markdown components cover prose, lists, tables, code, links and static diagrams. Callouts use a documented
blockquote convention such as `[!NOTE]`/`[!WARNING]` parsed as text into fixed safe components.
No arbitrary component names, JSX props, directives, imports or embedded expressions in content.
Structured API tables are generated from safe schema projections, not handwritten duplicate contracts.

## Why not MDX initially?

The [Next.js MDX guide](https://nextjs.org/docs/app/guides/mdx) describes MDX integration and warns
that remote MDX can execute code. InterviewIQ needs readable reference pages, not executable content.
Using plain Markdown removes content-level JavaScript execution and extra MDX build configuration.
It does not eliminate malicious URLs, unsafe plugins or accidental publication; those require the policy.
Existing repository Markdown cannot be assumed accurate or public merely because it is tracked.

## Search choice

For this catalogue, generate a JSON index of approved title, description, H2/H3 headings and body text
at build time. Lazy-load it on search intent; normalise Unicode/case, split words, match all query tokens,
and rank deterministic title > heading > body matches. Index full body text; snippets show matching sections.
Cap query length at 200 characters, collapse whitespace and limit display to 20 results with count.
Use literal matching, never query-derived regular expressions or injected HTML. Test multiword and
British spelling queries; no stemming/synonym promise in first release. No external search service/key.

Full-text matching over a static corpus avoids a new search package/service. Adopt a more capable index
only if measured size/latency exceeds the budgets. [Pagefind](https://pagefind.app/docs/) is an alternative
static indexing tool; a whole-output crawl could index unapproved app pages and needs a constrained input.
Its Next output integration is unverified here, so it is not selected for initial delivery.

## Primary references reviewed

- [Fumadocs UI overview](https://www.fumadocs.dev/docs/ui): layout/component capabilities.
- [react-markdown documentation](https://github.com/remarkjs/react-markdown): AST-based React rendering and security considerations.
- [Shiki guide](https://shiki.style/guide/): highlighting and static token generation.
- [Next.js MDX guide](https://nextjs.org/docs/app/guides/mdx): supported integration and execution boundary.
- [Pagefind documentation](https://pagefind.app/docs/): static search/indexing alternative.

Vendor pages were retrieved on 4 December 2026; no vendor source code/assets copied.
References describe available approaches, not a completed compatibility/performance certification.

## Required compatibility spike after authorisation

Use a local isolated branch and synthetic approved/draft/malicious fixtures; no deployment or inference.
Resolve exact pins with Node 24, inspect lockfile/peer graph and audit dependencies before selection.
Render one landing, nested article, table, code block, callout and safe diagram in both themes.
Verify static params, unknown-slug 404, server-only loaders and frontend-only source packaging.
Measure before/after build time, output bytes and initial browser JS; verify index excludes draft/private content.
Run existing lint/typecheck/unit/build/browser checks plus new publication fixtures.
Passing the spike confirms the approach; it does not authorise publishing unreviewed content or a release.
