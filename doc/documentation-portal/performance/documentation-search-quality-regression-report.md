# Documentation search quality regression report

7 December 2026, Europe/Berlin. Local working tree `frontend-update`; source base `1b4bde7dd1079cf4fd814312245eec39d48cfeec`.

## Oracles and coverage

`web/tests/docs-search-corpus.ts` supplies 27 queries covering overview, workflows,
architecture, providers, generation, evaluation, scoring, grounding, confidence,
API actions, errors, Redis, admission/concurrency, security/privacy, testing,
deployment, HMAC-SHA256, question_list_count, score_confidence, multi-word phrases,
symbols and no-match input. Every canonical heading is an additional unit query.

The old full-text objects provide the baseline oracle. Tests compare ordered URLs,
heading-level hrefs and original snippets against the compact index plus original
context. All 65 routes/titles/descriptions/headings and complete normalised term
membership match. Full text is not silently removed from retrieval or publication.

Browser extraction independently fetches all 65 actual production HTML pages and
compares extracted text with canonical original text: 65/65 exact. Forty live dialog
observations compare first relevant result/href/original excerpt at 1440/375px in
both themes (ten relevant representative queries × four combinations).

## Performance and interactions

100 actual-function queries at CDP 4× CPU: p95 80.6ms ≤100ms; maximum 241.2ms.
The limit is p95, not maximum. Twenty warm transitions: median 88.5ms ≤500ms.
Original excerpt readiness over 40 observations: 36–205ms on loopback; additional
static-page reads are visible in this measure. Descriptions are usable immediately.
Original excerpts on slower/failed networks may arrive later or remain descriptions;
no live hosted or physical-device performance is claimed.

Full browser regression retains keyboard search shortcut/arrows/focus/escape,
loading/error/retry, narrow layouts, slow-index loading and light/dark tests.
No assertion, timeout or threshold was weakened. Four new genuine search captures
are under `screenshots/search/`; extraction and observations are in
`search-context-equivalence.json` and `search-quality.json`.

All 36 browser cases pass. Twenty-four automatic axe scans report zero violations;
two existing homepage colour-contrast incompletes concern non-text arrows. Manual
screen-reader, literal zoom and exhaustive conformance remain separate gates.

Raw evidence: `.verification-local/docs-performance/` (ignored, local only). Historical `.verification-local/docs-advanced/` evidence is preserved.
