# Documentation performance comparison

7 December 2026, Europe/Berlin. Local working tree `frontend-update`; source base `1b4bde7dd1079cf4fd814312245eec39d48cfeec`.

## Fixed-definition measurements

Node v24.22.3, Next 16.4.6, Windows; same installed toolchain for fresh baseline and
final builds. Existing collectors, 65-file membership, gzipSync defaults and limits
are unchanged. Viewport/browser laboratories are local, not real-user benchmarks.

| Metric | Baseline | Final | Existing limit |
| --- | ---: | ---: | ---: |
| Aggregate 65-route HTML bytes | 4,172,440 | 1,858,695 | 2,000,000 |
| Search raw bytes | 211,264 | 145,967 | Diagnostic |
| Search gzip bytes | 61,993 | 41,149 | 50,000 |
| All shared static JS gzip bytes | 221,860 | 227,397 | 250,000 |
| Approved assets bytes | 380,008 | 380,008 | 500,000 |
| Browser decoded JS bytes | Historical cohort retained | 635,646 | 800,000 |
| Cold load maximum, ms | Historical cohort retained | 483.9 | 3,000 |
| Observed CLS maximum | Historical cohort retained | 0.035410 | 0.1 |
| Throttled search p95, ms | 64.2 (Phase 5) | 80.6 | 100 |
| Warm navigation median, ms | 90 (Phase 5) | 88.5 | 500 |

HTML reduction 2,313,745 bytes (55.45%); search gzip reduction 20,844 (33.62%).
Remaining headroom: HTML 141,305 (7.07%); search 8,851 (17.70%); JS 22,603 (9.04%);
assets 119,992 (24.00%). Current cold cohort: 18 contexts, three routes × two widths
× three repeats; Chrome 158.0.8127.108, no throttle, loopback. Axe's test runner
separately reports Chrome 159.0.8154.6; these are distinct recorded environments.
No substituted baseline result is presented as newly run browser timing.

## Paired server-only comparison

Same 65 article bodies, installed toolchain and warm build procedure. Three measured
interactive and three server-only samples, one server-only warmup. The counterfactual
removes interactive islands for measurement; it is not a functional replacement.

| Cohort | Three build seconds | Median seconds | Initial homepage JS gzip |
| --- | --- | ---: | ---: |
| Interactive candidate | 23.034 /31.572 /30.521 | 30.521 | 187,679 |
| Server-only reference | 31.982 /30.450 /30.755 | 30.755 | 181,635 |

Interactive initial-JS increment: 6,044 bytes, within proposed 81,920-byte allowance.
Build median is 0.76% lower than paired reference; timing noise precludes causal
speedup claims. The historical 35-page 11.063s warm median is not a same-corpus
reference for 65 pages. Final restored production build: 32.039s, successful.
The comparison script restores exact source bytes in finally and verifies restoration.
No counterfactual files remain. Result: `server-only-comparison.json`.

Ten-route HTML growth would exceed the unchanged cap at today's average; search
linear estimate remains under but is uncertain. Neither estimate publishes routes
or guarantees capacity. The preferred HTML headroom target was not achieved.

## Later portfolio capacity review — 7 December 2026

The 65-page measurements above remain historical and unchanged. The authorised
75-route portfolio required further lossless transport/search optimisation, with
intermediate failures retained. See [the current capacity record](../portfolio/performance-capacity-and-optimisation-report.md)
for all-page measurements using the original definitions, unchanged limits and
search/markup regression evidence. This does not claim live production performance.

Raw evidence: `.verification-local/docs-performance/` (ignored, local only). Historical `.verification-local/docs-advanced/` evidence is preserved.
