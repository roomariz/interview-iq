# Manual accessibility verification

7 December 2026, Europe/Berlin. `frontend-update`, source base `1b4bde7dd1079cf4fd814312245eec39d48cfeec`. Unreleased working tree; assisted self-review, not independent certification. Raw evidence: `.verification-local/release-readiness/` (excluded from publication).

## Actual environment and correction

Windows Chrome 158, 125% OS scaling, isolated local production-build window. Operated native
Ctrl+plus zoom to actual browser-confirmed 200% and 400%, rather than only resizing a viewport.
Final 200%: 633×394 CSS pixels, DPR2.5, content width626. Final400%:316×197, DPR5,
content width316. Before/after DOM metrics and genuine captures are under `screenshots/manual/`.
At400% the sticky header consumed almost the entire viewport. A scoped max-height500px rule
makes it flow with the page; PageDown reached the article and moved header bottom to−163.4px.
At200% text and controls wrap; no page-wide horizontal scroll. Automated320px reflow tests
supplement actual zoom. W3C [SC1.4.10](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)
distinguishes320CSSpx reflow and locally scrollable technical tables/code exceptions.
Also inspected the architecture page at native200%: title/prose wrap within633CSSpx,
PageDown reaches the technical article and the header scrolls out of view. Full-page captures
and actual metrics are retained as `architecture-zoom200-final` and `architecture-zoom200-prose-final`.

Keyboard search opened with Ctrl+K, Shift+Tab moved focus and Escape restored the search
button (DOM activeElement recorded). Browser cases additionally exercise skip links, logical
focus, trap/restoration, drawer, sidebar, TOC, themes, code copy, reduced motion and keyboard
table scrolling. Semantic headings/landmarks, table headers, image alternatives and diagram
descriptions are checked in source and actual rendered accessibility scans. Visible focus and
readability are inspected in genuine captures; automated accessibility is not certification.

The fresh homepage test measures actual rendered foreground/background colours for both CTA
links/arrows in both themes against4.5:1. Raw axe incompletes remain visible; numerical review
supplements rather than rewrites them. Exact fresh ratios/results are in regression evidence.
The previous wide matrix190cells/theme checks are historical supporting evidence, not rerun here.

## Assistive technology limitation

Attempted built-in Windows Narrator using the installed executable. Startup first failed to
expose a targetable window, then transient Narrator/updates windows disappeared before inspection.
No reliable speech-output channel was available. No screen-reader task completion or announcement
quality is claimed. NVDA/Chrome and a mobile screen-reader human pass remains a release gate:
heading/landmark navigation, search results/trap, drawer, tables, code copy and diagram meaning.
No full WCAG2.2AA conformance or independent accessibility certification is claimed.
