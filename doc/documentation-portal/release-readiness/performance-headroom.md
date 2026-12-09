# Final performance and maintenance headroom

7 December 2026, Europe/Berlin. `frontend-update`, source base `1b4bde7dd1079cf4fd814312245eec39d48cfeec`. Unreleased working tree; assisted self-review, not independent certification. Raw evidence: `.verification-local/release-readiness/` (excluded from publication).

Baseline freshly reproduced:75routes HTML1,990,433bytes, search gzip46,299, JSgzip237,990,
assets380,008. Same all-route UTF-8 HTML sum and gzipSync defaults, no route exclusions.
Final collector values and browser timings are in [regression](automated-regression.md).
Mandatory limits remain HTML2,000,000/search50,000/JS250,000/assets500,000.

Final reviewed candidate: HTML1,994,008, search46,351, JS238,026, assets380,008.
HTML headroom5,992(0.2996%); search3,649(7.298%). Editorial truth, reflow and metadata fixes
consume3,575HTML bytes. The optional100,000byte/5% headroom target is **not achieved**.

Contributor investigation before title correction: article381,558; scripts963,499, including Flight885,349;
navigation258,122; source footer153,451; header90,675; TOC68,270; code37,511;
inline styles17,522bytes. Categories overlap and must not be summed as an exclusive partition.
Repeated shell/serialisation is dominant; previous lossless dictionary/back-reference and
search membership work already removed simple duplication. Removing all syntax styles could
not produce100KB and would damage readability. Required traceability/navigation and content
must remain. Changing client/server boundaries or rendering transport again would be a wider
architectural change with hydration/focus/escaping risk, unjustified for an optional target.

No new performance optimisation was implemented. Keep passing limits and remeasure every
content change; block publication if budget fails. Prior65-page paired server-only JS increment
6,044≤81,920bytes is historical, not a new75-page paired comparison. Current full shared bundle
passes its original cap; a fresh paired cohort remains optional maintenance investigation.
