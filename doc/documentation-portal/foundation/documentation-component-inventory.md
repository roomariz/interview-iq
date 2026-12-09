# Documentation component inventory

4 December 2026. Canonical code is under `web/`.

| Component/module | Responsibility | Rendering/boundary |
|---|---|---|
| `app/docs/layout.tsx` | Brand, header, source/API/app links, skips, shared rails | Server; approved public nav projections only |
| `navigation.tsx` | Group disclosures, exact current page, nested links, mobile drawer | Client; native dialog plus explicit Tab wrapping |
| `article.tsx` | Breadcrumbs, title, source revision, Markdown, categories and neighbours | Server-only; no interview imports |
| `toc.tsx` | Shared generated H2/H3 list, anchors and active section | Server links/client scroll tracking |
| `search.tsx` | Lazy full-text index, shortcut, results, errors and retry | Client; literal escaped text; no telemetry |
| `theme.tsx` | Light/Dark/System, optional preference storage | Client; scoped docs root, safe denied-storage handling |
| `copy.tsx` | Exact code clipboard, success/manual fallback status | Client; no secret substitution |
| `modal.ts` | Visible-control Tab/Shift+Tab wrapping | Native dialog keeps background inert; Escape/focus return |
| Markdown table mapping | Caption, scoped column headers, local overflow | Static HTML with keyboard scroll wrapper |
| Markdown callout mapping | Fixed note/warning presentation and spoken label | Static, non-executable blockquote convention |
| Shiki code mapping | Fixed languages, dual-theme escaped token spans | Build/server; no highlighter in browser |
| Approved diagram | Original responsive SVG plus text flow/equivalent | Static local image, explicit byte hash |
| Article footer | Source links, review disclosure, previous/next | Deterministic approved reading order |
| Docs not-found/error | Safe missing/error text and recovery links | Docs-specific; no raw paths or exceptions |
| `manifest.ts` | 75 route identities, status, ordering, review/source metadata | Single routing/content/navigation source |
| `content.ts` | Fixed path containment, symlink rejection, hashes, AST/URL/link checks | Node/server build; no generic file endpoint |
| `markdown.ts` | Shared AST headings, duplicate IDs and plain full text | Same parser/plugin set as article rendering |
| `search.ts` (library) | Unicode normalisation, all-token matching, deterministic rank | Pure function tested with controlled fixtures |
| Check/generate/output-check | Fail-closed validation and index/build membership | Local build tooling; no network or private env reads |

No standalone CSS framework, executable MDX, remote diagram renderer, search backend,
analytics, provider calls, API playground or interview state persistence is introduced.
The synthetic draft canary is intentionally outside all public projections.
