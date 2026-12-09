# Phase 6 performance capacity and optimisation

7 December 2026, Europe/Berlin. Local `frontend-update` working tree; source base `1b4bde7dd1079cf4fd814312245eec39d48cfeec`. Technical/publication self-review, not independent certification.

## Original definitions and baseline

Same Windows installed Node 24.22.3/Next 16.4.6 build. Sum UTF-8 bytes of
`.next/server/app/docs.html` and every nested documentation `.html`; gzipSync
defaults for complete generated search JSON and each shared static JS file.
Assets are all approved files. No route/content exclusion, transfer-size substitution,
threshold change or methodology change. Fresh collector retains per-route totals.

65-route baseline reproduced exactly: HTML 1,858,695; search gzip 41,149; JS gzip
227,397; assets 380,008. Mean HTML 28,595.31 bytes; ten-route mean projection
2,144,648 bytes (144,648 over cap). Actual new Markdown is about 52 KB, with
headings/tables/source footer and route shells adding markup/Flight overhead.

## Incremental measurements and causes

Repeated text added to existing shared tag dictionary: same65 HTML 1,773,089,
unchanged article markup 308,692, search 41,149; shared JS 231,856.
First expanded75: HTML 2,108,366 FAIL; search 51,195 FAIL. Preserve those failures.
Initial bounded back-references + inverted term membership: HTML 2,033,367 FAIL;
search 46,234 PASS. Remaining duplication was inside each serialized article string.
Dictionary and transport experiments are retained, including worse prefix/global-ID
search candidates. No content was shortened to rescue a measurement.

## Selected implementation

Shared dictionary includes repeated complete tags/text. Bounded LZ-style references
encode remaining repeated substrings; max distance 65,535 UTF-16 units, length
1,295, sixteen previous candidates per four-unit key. Only shorter references are
emitted; literal carets/tilde are escaped. Decoder checks references/bounds and
handles overlap. Every full article must round-trip exactly at generation.
The 1,024-entry dictionary was chosen from measured output/JS trade-offs; larger
dictionaries did not improve packed size. Client expansion is synchronous during
SSR/hydration, retaining complete static HTML, native navigation and accessibility.

Search v2 stores each sorted distinct term once with sorted page memberships and
canonical headings. Decode reconstructs exactly the earlier sorted per-page term
sets. All-heading/query ranking, href and canonical excerpt oracles remain unchanged.
Original excerpts still come from approved static HTML. No searchable text is removed.

Final all-75-route HTML 1,990,433; search gzip 46,299; shared JS gzip 237,990; assets 380,008 bytes. HTML headroom 9,567; search headroom 3,701 bytes.

## Regression and limits

Corpus round trips, hostile/Unicode/overlap/bounds cases, every heading/search token,
source/publication checks and browser/static no-JS/axe checks accompany optimisation.
Existing 2,000,000 HTML, 50,000 search, 250,000 shared JS and 500,000 asset limits remain.
More codec/index maintenance and modest shared JS are the trade-off; no new dependency.
The first final full browser cohort found a separate 4x-CPU search p95 failure:
116.4ms against the unchanged 100ms cap. `web/lib/docs/search.ts` repeatedly
normalised immutable titles/body/headings and built excerpts even for non-matches.
The correction caches normalised index records in a WeakMap, skips non-matches
before excerpt work and reuses the normalised body. Query/result semantics stay
unchanged. An independent retained pre-optimisation algorithm checks every heading
and representative query for exact ranking/order/deep-link/excerpt equivalence.
The failed full run and trace are retained; final accepted timing is reported separately.
Final unchanged laboratory: p95 4.4ms at 4x CPU, warm navigation median68ms;
716 independent original-algorithm comparisons match exactly across358 queries.
Historical 55.45%/33.62% reductions remain separately labelled 65-route results.
Current byte totals do not establish live production performance or scalability.
No fresh paired server-only comparison is claimed for 75 pages; the earlier 65-page
6,044-byte comparison remains closed historically. Remaining headroom must be
re-measured before further expansion; no performance waiver is granted.
