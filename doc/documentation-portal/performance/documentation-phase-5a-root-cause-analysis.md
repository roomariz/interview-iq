# Documentation performance root-cause analysis

7 December 2026, Europe/Berlin. Local working tree `frontend-update`; source base `1b4bde7dd1079cf4fd814312245eec39d48cfeec`.

## Recovered failure

Fresh production build reproduced 4,172,440 aggregate HTML bytes and 61,993 search
gzip bytes across the same 65 approved routes. Limits remain 2,000,000 and 50,000.
Baseline build/output logs and the original browser failure are retained separately.

## Measured contributors

| HTML component | Baseline bytes | Final bytes | Interpretation |
| --- | ---: | ---: | --- |
| Script elements | 2,434,622 | 993,633 | Mostly Flight/RSC serialisation |
| RSC subset of scripts | 2,366,892 | 925,903 | Repeated React element trees and props |
| All nav elements | 1,092,025 | 219,086 | Desktop, hidden drawer, noscript and contents |
| Two TOC lists, subset of nav | 56,726 | 56,726 | Useful responsive alternatives retained |
| Article markup | 308,692 | 308,692 | Substantive documentation unchanged |
| Code figures, subset of article | 37,511 | 37,511 | Highlighting/copy affordances retained |
| Diagram wrappers, subset of article | 4,731 | 4,731 | Eleven diagrams remain separate cached assets |
| Inline style attributes | 17,372 | 17,372 | Highlighting retained |

Categories overlap; do not add them. Metadata outside the article is included in
the per-route residual. No inline SVG corpus, search-index JSON or private manifest
was embedded in initial HTML. Repeated route lists/props, duplicate navigation and
the element-tree Flight representation were verified causes. Code styles, diagrams,
TOCs, descriptions, icons and wrappers were inspected but were not dominant causes
requiring content removal. Native footer/source metadata remains fully rendered.

## Isolated changes and composition

1. Generate approved-only shared navigation metadata once; render mobile navigation
   only when opened; progressively expose other groups. HTML: 2,545,518 bytes.
2. Separately flatten the approved article element tree to build-produced markup,
   using delegated copy/TOC/link enhancements. Combined HTML: 2,445,175 bytes.
3. Intern repeated complete markup tags in the Flight string using a generated
   shared dictionary (204 tags). Full HTML expands during server rendering and stays
   inside the measured 65 files. Final HTML: 1,858,695 bytes.
4. Separate shared display metadata from term membership in the search index.
   Search gzip: 41,149 bytes; exact implemented retrieval semantics verified.

Shared static JS increased from 221,860 to 227,397 gzip bytes. HTML savings do not
imply JS savings. No dependency, backend, contract, provider or release change.

## Maintenance, safety and trade-offs

`generate.ts`, `render.tsx`, `article.tsx`, `reading.tsx`, `markup.ts` and
`navigation.tsx` own the projection. Build generation verifies approval hash, AST,
links/assets and byte-identical pack/unpack. Render-boundary hash/AST checks reject
forged unsafe bodies; no user input reaches the static HTML sink. Raw source HTML
and MDX remain forbidden. Generated article JSON/dictionaries are ignored artefacts.

Full content, source links, dates, code, diagrams, tables and heading anchors are
SSR/static HTML. No content fragments, hidden pages or client-only article loading.
Native anchors work without JS; category hubs expose all published group pages.
With JS, group disclosure loads links from shared metadata without a request.
The mobile drawer mounts once when requested; focus/escape/resize checks pass.

The packed transport adds a small explicit codec and generated metadata contract.
Tests cover literal escapes, extended dictionary tokens and all 65 round trips.
Search now retrieves original excerpt text from existing static HTML for visible
results, with three workers and cancellation. Descriptions remain available pending
or after failed retrieval; this additional read/latency is a documented trade-off.
Automated browser/axe/visual checks pass; manual assistive-tech gates remain open.

Raw evidence: `.verification-local/docs-performance/` (ignored, local only). Historical `.verification-local/docs-advanced/` evidence is preserved.
