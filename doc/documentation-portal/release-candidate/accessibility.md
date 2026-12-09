# Accessibility acceptance revision and verification

7 December 2026, Europe/Berlin. Phase 8B; local uncommitted candidate.

## Explicit acceptance revision

The user explicitly replaced the mandatory audible screen-reader/physical braille requirement
with comprehensive browser accessibility verification. The authoritative
[acceptance criteria](../documentation-acceptance-criteria.md) now reflect this change.
Human screen-reader/braille testing is a recommended future enhancement, not a blocking gate.
This records a requirements revision, not a human test pass. All other gates remain in force.
No audible/braille results, full WCAG compliance or independent certification are claimed.
The [Phase 8A human checklist](../release-preparation/screen-reader-checklist.md) is preserved
as historical evidence and optional future work; its former mandatory classification is superseded.

## Required evidence matrix

| Requirement | Actual verification / provenance |
| --- | --- |
| Names, roles, states, values | New Chromium full accessibility trees for all 75 pages; additional sidebar/dialog/search/theme states; raw JSON retained |
| Semantics and ARIA | One exposed main and meaningful H1; logical heading levels; named links/buttons/images/selects; table captions/scoped headers; axe rules |
| Keyboard/navigation/focus | Existing full browser cohort plus keyboard state/tree tests; skip links, sidebar, search, result navigation, modal trap/restore, mobile drawer, themes |
| Search/failure handling | Existing loading/empty/error/retry, hostile queries, deep links, focus restoration and slow-index cases |
| Code/tables/diagrams | Existing copy success/failure, named code regions, table scroll/header and diagram scroll/text equivalents; source review reused |
| Zoom/reflow | Phase 7 actual Chrome 200%/400% evidence retained; unchanged CSS/layout. Fresh short-height and width320/375/768/1024/1440 browser tests |
| Colour contrast | Fresh light/dark axe and numerical text/control/CTA ratios; historical manual evidence retained |
| Automated scans | Complete browser cohort scans pages, technical surfaces and modal states; raw violations and incompletes retained |

Execution totals and discovered defects are finalised in [verification log](verification-log.md).
A browser tree establishes exposed semantics; it does not prove spoken pronunciation, reading
fluency or physical braille output. Automated scans do not cover every accessibility requirement.
The optional future human task list includes real-device mobile readers and a range of users.
Do not treat these limitations as new mandatory gates after the authorised acceptance revision.

## Final actual results and limitations

Required browser-based accessibility verification PASSES locally under the explicitly revised
criteria. Chromium159.0.8154.6/Linux:75page trees plus5state trees,34axe scans with0violations.
Four raw colour-contrast incomplete groups are retained: two decorative CTA-arrow groups and
two horizontally offscreen matrix-cell groups. Actual CTA colour checks pass6.187:1/9.255:1;
reuse the previously verified190matrix cells per theme because CSS/table/content is unchanged.
Do not describe incomplete axe groups as automated passes. Keyboard, focus traps/restoration,
sidebar, search/error/result, TOC, code copy, diagrams/tables, themes and mobile/reflow cases
pass in the44-case suite; Production metadata has4additional passing cases. Previously captured
actual200%/400%zoom is reused; fresh short-height/320px reflow and current contrast checks pass.
No new product accessibility defect remained. A new test's wrong expected sidebar label was
corrected and all44 cases retested; no product labels were changed to satisfy that assertion.
The prior Phase7sticky-header/CTA corrections remain effective and are not claimed as new fixes.
No speech/physical braille testing occurred; pronunciation, spoken flow, real mobile readers
and user diversity remain recommended future evaluation. No WCAG conformance/certification claim.
Local browser URLs were http://127.0.0.1:3001/docs and representative approved suffixes;
owned test servers were stopped after verification, so this is not a persistent hosted test link.
