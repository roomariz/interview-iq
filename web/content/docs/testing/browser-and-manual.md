## Browser verification

The Playwright configuration uses one Chromium worker, no retries and owned local
test services. Existing tests cover complete synthetic practice, retry, export,
tab isolation, refresh loss, cancellation, actual proxy/API integration and docs
navigation/search. A passing progression scenario does not establish semantic
diversity in generated questions.

Documentation checks cover direct routes/refresh, unknown/draft 404s, search ranking,
copy success/denial, light/dark/system themes, drawer/dialog keyboard handling,
no-JavaScript reading, reduced motion and blocked storage. The reader must not
make interview API requests or mint an identity while browsing documentation.

## Accessibility evidence and remaining manual work

The 5 December 2026 expansion recorded eight route/theme axe scans with zero
automatic tagged violations and inspected genuine rendered screenshots. It corrected
code-region semantics, control-border contrast and narrow diagram scrolling.
This is historical local working-tree evidence, not independent WCAG certification.

New technical pages introduce dense tables, JSON and diagrams, so representative
advanced pages require fresh desktop/mobile and both-theme scans/captures. Tables,
code and diagrams must scroll within labelled regions without page-level overflow.
Intrinsic image dimensions, alt text and adjacent text equivalents must remain.

Screen-reader interaction, literal browser zoom and physical touch usability are
distinct checks. A 320px viewport test does not certify 400% browser zoom, and axe
does not replace NVDA/VoiceOver review. See [external gates](/docs/testing/evidence-and-gaps).

## Performance verification method

The established local budgets include full-text index gzip below 50,000 bytes,
aggregate docs HTML below 2,000,000 bytes, shared static JS gzip below 250,000 bytes
and approved assets below 500,000 bytes. Browser checks bound local load at 3,000ms,
observed CLS at 0.1, 4× CPU search p95 at 100ms and warm navigation median at 500ms.
These are laboratory gates, not field performance or capacity claims.

Historical final expansion output was 25,699 gzip index bytes, 1,585,071 HTML bytes,
221,860 shared static JS gzip bytes and 370,130 approved asset bytes. Historical
search p95 was 21.7ms and warm navigation median 110ms. Measurements came from
Windows, Node 24.18.0, Chrome 158 and loopback production output. Exact cohorts and
raw samples remain in internal performance records; these values are not new runs.

## Manual review sequence

Open representative AI, scoring, API, security, Redis, testing and operations pages.
Read tables and diagrams in both themes at desktop and 375px. Follow anchors and
source links, copy a synthetic JSON example, navigate search using the keyboard
and confirm Escape/focus restoration. Then use actual assistive technology and
literal zoom in the release environment. Record browser/OS/tool versions, revision,
findings and screenshots; never manufacture a screenshot from a mock-up.
