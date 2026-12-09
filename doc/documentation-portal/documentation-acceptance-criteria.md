# Documentation acceptance criteria

Proposal dated 4 December 2026. These are future implementation/release tests, not current passes.
Each criterion requires source-bound evidence with command, actual exit/result and limitations.
Planning-document checks are recorded separately in the [progress log](documentation-portal-progress-log.md).

| ID | Criterion and pass condition | Verification / required evidence |
|---|---|---|
| AC01 | `/` interview and five POST actions retain contracts, provider behaviour, state lifecycle, auth/quotas and error privacy | Existing unit/contract/browser regressions and mocked API suite; source diff review. |
| AC02 | Approved `/docs`, category and leaf pages statically render with no backend config, cookies or provider calls | Build route output; browser trace with backend disabled; no interview network request/Set-Cookie. |
| AC03 | Only approved hash-bound content appears in route params, nav, HTML, RSC, index, assets and sitemap | Draft/private canary, stale-hash/duplicate-slug fixtures, built-output membership comparison. |
| AC04 | Traversal, unsafe HTML/MDX, URL/asset injection and unintended file disclosure fail closed | Negative validator/route tests, SVG review, malicious query/code fixtures and browser execution checks. |
| AC05 | Header/sidebar/breadcrumb/neighbours have correct active links and deterministic order | Crawl every approved route; keyboard and browser accessibility-tree labels; no dead-end/draft links. |
| AC06 | Desktop/tablet/mobile layouts reflow without page-level horizontal overflow | 320, 375, 768, 1024, 1440 widths; 200% zoom and 400% reflow; local code/table scroll only. |
| AC07 | Menu/search modals manage focus; all controls work by keyboard with visible focus | Tab/Shift+Tab/Enter/Space/Escape, resize and focus-return checks; no keyboard traps. |
| AC08 | TOC, themes, code copy and static reading behave accessibly, including failure states | Heading scroll/active state; Light/Dark/System; denied storage/clipboard; no-JS reading; reduced-motion. |
| AC09 | Full approved body/title/heading content is searchable with deterministic relevance and safe snippets | Rare body-word and multiword fixtures; title-before-body rank; stable deep links; no unapproved tokens. |
| AC10 | Search shortcut, loading/empty/no-result/error/retry states work without data persistence | Ctrl/Cmd+K outside editable fields; input/links/count announcements; failed index fetch; no query telemetry. |
| AC11 | Every published page has purpose, audience, claim status, source commit, review date and implementation refs | IA-to-manifest coverage; source/path/symbol checks; manual technical review; ≤250 lines per file. |
| AC12 | Case studies meet thirteen-section template and results/attribution limits | Case ledger, full commit diffs, disclosed assistance, dated mocks/skips; no invented metrics or authorship. |
| AC13 | API docs distinguish browser/internal/health surfaces and match current schemas/examples | Pydantic/Zod contract tests, mocked response fixtures, field/default/error boundary review; no live playground. |
| AC14 | Diagrams, tables, links and code are readable, safe and source-consistent | Text diagram equivalent, table headers/captions, contrast/alt checks; no runtime Mermaid/remote assets. |
| AC15 | SEO/accessibility/performance meet explicit requirements below | Metadata/sitemap/index checks, browser accessibility-tree/keyboard review and recorded size/navigation measurements. |
| AC16 | Release has explicit scoped approval, source/content hashes, accepted Preview, confirmed environment and rollback | Newly reviewed deployment plan/evidence; no reused old-source approval; approved bounded hosted verification. |

## Accessibility requirements

Target WCAG 2.2 AA for portal surfaces: semantic header/nav/main/aside/footer, one H1, ordered heading
hierarchy, labelled form controls, descriptive links, skip-to-content/navigation and meaningful alt text.
Text contrast ≥4.5:1; large text ≥3:1; UI boundaries/focus indicators ≥3:1 against adjacent colours.
Focus remains visible and unobscured by sticky regions. Controls have ≥44px interaction targets.
Warnings/status use words, not only colour. Tables have scoped headers; nested API fields remain understandable.
Modal background is inert; closing restores focus; route change moves focus predictably to page heading
without breaking browser back/anchor behaviour. Live regions announce search counts and copy results politely.
No content loss at 200% zoom or 400% reflow. Respect reduced motion; no smooth-scroll dependency.
Explicitly authorised revision, 7 December 2026: mandatory accessibility verification uses browser
accessibility trees; accessible names, roles, states and values; semantic HTML/ARIA; keyboard-only
navigation; focus management/restoration; headings/landmarks; search/navigation; tables/diagrams;
automated scans; and zoom, reflow and contrast. Reuse source-equivalent verified evidence.
Audible screen-reader and physical braille testing are recommended future enhancements, not mandatory
release gates. This is a user-authorised acceptance change, not successful human testing.
Record actual results, defects, corrections and limitations. No full WCAG compliance or independent
accessibility certification is claimed. All other release gates and safeguards remain unchanged.

## Search functional examples

| Input/scenario | Expected result |
|---|---|
| `lease` | Redis concept and admission case study; title/heading matches rank above incidental body match. |
| `score confidence` | Grounding/confidence and scoring pages matching both tokens; correct section links. |
| `behavioural` | Matches British English body text where present, not merely page titles. |
| Fixture token existing only at end of approved article | Match proves full body indexing. |
| Draft/private canary | Zero matches and zero canary occurrence in downloaded index/output. |
| Markup/control characters/200+ character input | Safe escaped display, bounded input/matching, no HTML execution. |
| No index network / malformed index | Error + Retry and ordinary navigation remain usable. |

Ranking fixtures must use synthetic controlled content; authored pages may change wording.
Queries never call an AI/provider. The search index is public by design and must contain approved prose only.

## Metadata, indexing and URL checks

Unique `<title>` (`Page | InterviewIQ Docs`) and description for each canonical route; en-GB semantics.
Canonical origin is release-confirmed; Preview is noindex, with no Preview canonical/sitemap leakage.
Sitemap URLs equal the approved manifest's canonical docs URLs; robots rules do not claim access control.
All internal links/heading fragments and public source permalinks resolve; external link review is dated.
Unknown/draft slugs return 404; old aliases only exist when explicit migration redirects are reviewed.
No `/docs` content duplicates private operational reports or claims unresolved historical requirements shipped.

## Performance budgets and measurement protocol

Proposed budgets are acceptance targets, not existing measurements:

| Metric | Proposed target | Protocol |
|---|---|---|
| Incremental initial docs client JS | ≤80 KiB gzip over a comparable server-rendered baseline | Build/chunk analysis; separate Next shared runtime from new islands. |
| Search index | ≤300 KiB gzip for initial complete catalogue | Measure generated index, full body included; no truncation to game budget. |
| Local search processing p95 | ≤100ms after index load | 100 representative queries, browser CPU throttled 4×; disclose machine/browser. |
| Route navigation | ≤500ms median for warm local docs transitions | Twenty transitions against production build; exclude external network and disclose environment. |
| Layout stability | CLS ≤0.1 on representative article/landing/API page | Fixed local production-build protocol and saved browser/performance evidence. |
| Build overhead | ≤30% median above unchanged baseline | Three builds per baseline/candidate, same machine/cache policy/corpus; record time and peak memory. |

If a target fails, measure cause, reduce unnecessary client work or propose a reviewed budget/architecture
revision. Do not silently drop accessibility, full-text coverage or publication controls to meet a budget.
No live provider, paid service or remote load testing is required for these checks.
Existing global no-store may limit CDN gains: distinguish static generation from cache-hit performance.
Include mobile slow-network checks for lazy index loading; article must remain usable while search loads.

## API example verification contract

For every POST, store a valid synthetic request and mocked validated response plus applicable error fixtures.
Test Python request/response schemas and frontend contract acceptance; question count matches request exactly.
Show complete required response fields and label optional flexible metadata. Use separate browser-required
versus backend-default tables where schemas differ; do not present partial JSON as a complete response.
Health's source-defined response is `{"status":"ok"}`; it proves handler liveness only.
No real credentials, provider calls, hosted requests or confidential infrastructure names in fixtures.
Example validation proves contract agreement, not truth/quality of generated coaching.

## Regression and release evidence

Mandatory preservation: personal-key request isolation; backend-owned mock labels; signed visitor/cookie
boundaries; no-store API responses; trusted backend origin; body limits/deadlines; Redis fail-closed
admission/leases; retries/cancellation and ephemeral state; five-dimension verdict/confidence separation.
Tests must mock providers and block external networking using existing fixtures. Docs browser reading
must work without invoking catalogue, context, question, evaluate or example endpoints.
Record fresh checks separately from historical audit/Preview evidence; retain failures/skips verbatim.
Fresh install, current Linux CI, real Redis/load, model availability/quality and public Production status
are separate gates. Neither this plan nor a public welcome page certifies those outcomes.

All mandatory publication/security/accessibility failures block release. Any proposed acceptance change
must be explicit and reviewed; never describe skipped tests as passed. Deployment/inference remains
unauthorised by implementation acceptance alone.
