# Documentation search index optimisation

7 December 2026, Europe/Berlin. Local working tree `frontend-update`; source base `1b4bde7dd1079cf4fd814312245eec39d48cfeec`.

## Pipeline and baseline allocation

Canonical Markdown → validated AST/text/headings → generated public index →
lazy search dialog → existing substring-AND retrieval and weighted ranking.
Original index: 211,264 raw / 61,993 gzip bytes, including final newline.

| Original field, serialised across pages | Raw bytes | Independent gzip bytes |
| --- | ---: | ---: |
| url | 2008 | 617 |
| title | 1303 | 614 |
| description | 3799 | 1760 |
| headings | 22193 | 4818 |
| text | 178844 | 55217 |

Fields compressed independently are not additive. There were no separate stored
keywords, excerpts or ranking scores: excerpts were derived from full text and
weights were code. Repeated object keys, heading IDs and display metadata added
overhead; repeated full-text occurrences/order dominated raw text without affecting
the current substring-AND membership algorithm.

## Final representation

Versioned tuples store each page's sorted unique normalised whitespace tokens and
heading title/depth. Shared approved navigation data supplies URL/title/description;
heading IDs are deterministically rebuilt, including duplicate-heading suffixes.
All query substrings remain searchable, including technical punctuation. This is
equivalent for the implemented search semantics, not general full-text lossless
compression or support for future phrase/occurrence ranking. Such a future algorithm
must revisit the representation and regression oracle.

Final: 145,967 raw / 41,149 gzip bytes. Gzip reduction 33.62%; headroom 8,851 bytes
(17.70%), meeting the preferred search target. Full original text remains in every
SSR article. Visible results fetch existing canonical HTML, extract exact original
text and cache it in memory. Up to three requests run concurrently; abort/disconnect
on result change. Descriptions appear while pending or after a failed request.
No separate excerpt/content endpoint, fragment file or interview API is introduced.

## Alternatives and safeguards

Simple tuple encoding alone remained over budget (~61KB gzip). Word/token-ID and
phrase dictionary experiments worsened gzip (~65–70KB or more). Brotli decoder
inspection was read-only; no package installed. Native Chrome DecompressionStream
does not support Brotli in the tested environment; adding a decoder/dependency was
unnecessary. Standard JSON plus existing gzip measurement was retained.

Generator/output checks compare every canonical token set and heading, exact
approved route membership, hash/AST/link/asset approval and private-output canaries.
Full metadata and original excerpts are compared by units; browser extraction is
byte-equivalent for all 65 pages. Search ranking/heading destinations remain equal
for the representative corpus and every original heading.

Linear mean growth projects 47,480 gzip bytes for 75 pages (about 2,520 remaining).
Gzip is non-additive and new vocabulary could change this; future capacity is not
guaranteed. Ten routes remain unpublished. See the quality report for latency.

Raw evidence: `.verification-local/docs-performance/` (ignored, local only). Historical `.verification-local/docs-advanced/` evidence is preserved.
