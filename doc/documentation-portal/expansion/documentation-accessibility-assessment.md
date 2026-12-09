# Documentation accessibility assessment

5 December 2026. A separate accessibility review of the implemented reader by the
same agent; no external assessor, certification or complete WCAG conformance claim.
Target: applicable WCAG 2.2 A/AA criteria, with the established 44px main-control goal.

## Method and evidence

Playwright uses local production output and Chrome 158.0.8127.37 on Windows.
axe-core 4.14.1 is already installed through eslint-plugin-jsx-a11y; no runtime
accessibility package was added. Eight scans cover homepage, architecture, feedback
guide and installation guide in light/dark themes, tagged wcag2a/wcag2aa/wcag21aa/wcag22aa.

Keyboard interactions, dialog focus wrapping/restoration, route navigation, no-JS
reading, denied storage, reduced motion and narrow reflow are exercised by browser
tests. Source/semantic review and direct visual inspection of genuine desktop,
dark and narrow-screen captures complement those automated checks.

## Findings and corrections

| Area | Assessment / action | Evidence |
| --- | --- | --- |
| Code-region naming | axe manual-review item found aria-label on pre without a supported role; added explicit region role | article.tsx; final scans |
| Control boundaries | Source/contrast review found subtle border colours; buttons/select/input now use the higher-contrast muted colour | docs.css; rendered contrast assertions |
| Narrow diagrams | Shrinking a full diagram made labels difficult to read; added a labelled keyboard-scrollable region and minimum readable width | article.tsx/docs.css; keyboard horizontal-scroll assertion |
| Screenshot detail | Long full-screen captures can be small inline; full-size reviewed PNG links added | article.tsx; public approved assets |
| Decorative arrow | axe cannot classify contrast for a non-text arrow; aria-hidden, decorative and redundant with named action | homepage visual/source review; contrast explanation below |

No automated WCAG-tagged violation was found in the sampled scans. The code-region
manual-review items were resolved. The remaining arrow review item is decorative,
not an unresolved meaningful-text contrast failure. It is not counted as an automatic pass.

## Criteria-oriented assessment

| Surface | Relevant WCAG concerns | Verification and limit |
| --- | --- | --- |
| Landmarks/headings | 1.3.1, 2.4.1, 2.4.2, 2.4.6 | One page H1, ordered headings, named navigation, main/aside/header/footer and skip link; static/AX checks |
| Keyboard/focus | 2.1.1, 2.1.2, 2.4.3, 2.4.7, 2.4.11 | Drawer/search Tab/Shift+Tab/Escape, focus restoration, route-title focus, focus CSS and sticky offsets reviewed |
| Search/status | 3.3.2, 4.1.2, 4.1.3 | Labelled query, status announcements, safe empty/error/retry behaviour, keyboard results |
| Theme/copy | 2.5.8, 4.1.2, 4.1.3 | Labelled theme selector, optional storage, copy success/denial status and main controls at least 44px |
| Contrast | 1.4.3, 1.4.11 | Rendered ink/background and control-border ratios asserted in both themes; link/focus tokens reviewed |
| Reflow/motion | 1.4.10, 2.3.3 where applicable | 320/375/768/1024/1440 viewport checks; local table/code/diagram scrolling; reduced-motion mode |
| Tables/images | 1.1.1, 1.3.1 | Captions/scoped headers, exact approved alt text, diagram text equivalents and full-size screenshot links |
| Reading resilience | 1.3.2 and functional access | No-JS article/navigation access, slow-index loading and dark/system/denied-storage states |

The decorative homepage arrow is white on the same strong blue action background
as its named text, redundant and hidden from assistive technology. Its image-like
glyph does not carry unique information. Final measured text/control ratios and
the retained axe incomplete entries are stored in accessibility.json.

## Visual review

Inspected actual architecture desktop light, architecture narrow dark and the
long feedback guide dark, alongside the synthetic setup screenshot. Rails, typography,
spacing, tables, code and article hierarchy retain the foundation design. Subsequent
captures reflect the control-border, code-region and diagram-scrolling corrections.
No page-level overflow was observed in the tested widths.

Evidence: `.verification-local/docs-expansion/screenshots/`, accessibility.json,
browser logs and web/e2e/docs.spec.ts plus docs-quality.spec.ts.

## Outstanding release checks

[Needs Verification] NVDA/Chromium and an actual mobile screen reader were unavailable
in this session. Browser/AX tests are not a substitute. Literal browser 200% zoom,
physical-device touch usability, exhaustive focus-obscuration states and every syntax
token/background pair are not certified. Narrow 320px reflow simulates a common
400% layout condition; it is not represented as a literal browser-zoom test.

Use the [W3C WCAG 2.2 criteria](https://www.w3.org/TR/WCAG22/) and
[target-size guidance](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum)
for the remaining manual review. Local implementation acceptance is separate from
independent accessibility certification and hosted-release approval.
