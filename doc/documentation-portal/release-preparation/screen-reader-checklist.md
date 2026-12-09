# Screen-reader status and manual verification checklist

7 December 2026, Europe/Berlin. Phase 8A local preparation. Branch `frontend-update`; HEAD `1b4bde7dd1079cf4fd814312245eec39d48cfeec` is the committed base, not the current release content. No remote execution or deployment authorisation.

## Status and environment

**Unresolved; no new screen-reader task pass claimed.** Phase 7 Narrator startup had transient
windows and no usable speech-observation channel. Repeating that failed startup would not
produce announcement evidence. Phase 8A reads installed metadata only: Windows 11 build26300;
Narrator executable10.0.26100.10075; accepted Chrome158. NVDA was not installed or run here.
Automated axe/accessibility trees supplement, never replace, actual AT interaction.

A human with functioning speech/braille output should use installed NVDA/Chrome or Narrator,
record the actual versions, language/voice, browse/focus mode and viewport, and retain the
candidate ID and private task notes. No AT installation/global preference change is authorised.
Use the accepted local mocked production-build harness, with isolated evidence paths; never
reuse a Phase 7 helper that overwrites its old evidence files. A hosted retest follows only an
authorised protected candidate. No personal CVs/keys or interview generation is needed.

## Procedure and expected results

Every row is **NOT EXECUTED in Phase 8A**. Record actual announcement/navigation, pass/fail,
severity, correction, and retest evidence for each; do not prefill a pass from DOM attributes.

| Task / route | Human procedure | Expected behaviour |
| --- | --- | --- |
| Home /docs | Read title and initial content | Correct page identity and one meaningful H1; no duplicate nuisance announcements |
| Landmarks /docs | Browse landmarks; use skip links | Named navigation/main/search/footer reachable; skip target lands usefully |
| Sidebar /docs/architecture | Tab to section, Enter/Space twice | Expanded/collapsed state spoken and links reachable without trapping focus |
| Current page /docs/architecture | Read selected nav link/breadcrumb | Current page identified meaningfully, not just by colour |
| Headings /docs/ai/evaluation-and-scoring | Navigate H1/H2/H3 in browse mode | Logical hierarchy and meaningful names, no missing content |
| Contextual TOC /docs/architecture | Expand mobile TOC; activate anchor | State announced, correct heading reached and focus remains understandable |
| Search /docs | Activate search or Ctrl+K | Named dialog and labelled input announced; focus enters dialog |
| Search results /docs | Type Redis; navigate results and activate one | Result names/context understandable, selected route/heading announced |
| Search exit /docs | Reopen; Tab/Shift+Tab; Escape | Dialog focus remains contained; closing restores invoker |
| Technical tables /docs/engineering/history-and-skills | Read table and navigate cells | Caption/headers and cell relationships understandable; horizontal region usable |
| Diagram /docs/architecture | Navigate to graphic and adjacent text | Meaningful alternative and complete text equivalent explain boundaries |
| Code /docs/api/question | Browse code example and its region | Syntax text readable without excessive decoration or lost content |
| Copy /docs/api/question | Activate Copy code | Button purpose and status announced; clipboard holds expected synthetic example |
| Theme /docs | Select light/dark/system using keyboard | Label/value announced, focus retained, content remains available |
| Drawer /docs at375px | Open Menu, traverse, Escape | Named dialog/state; focus trap, accessible close and restoration; no background escape |
| Return to app /docs | Activate Launch InterviewIQ | Local mocked app title/setup announced; no live inference required |

NVDA browse keys H/headings, D/landmarks, T/tables and NVDA+F7/elements list are documented
in the [official guide](https://download.nvaccess.org/documentation/userGuide.html#BrowseMode).
If the chosen reader intercepts application shortcuts, activate the named search button.
Also perform a human mobile screen-reader navigation pass for the drawer/TOC on an available
device. Record unavailable combinations precisely; do not silently waive the earlier gate.
Acceptance: every critical task completes; no blocker in naming, focus, announcements or
content access; corrections have source-bound retests. No full WCAG/certification claim.

## Phase 8B superseding decision — 7 December 2026

The user approved local Production indexing implementation and explicitly replaced mandatory
human audible/braille testing with comprehensive browser accessibility verification. Human
checks remain recommended future work; none was claimed passed. Preserve this document as
historical preparation. Current [acceptance](../release-candidate/acceptance-report.md) and
[approval checkpoint](../release-candidate/approval-package.md) govern the remaining actions.
All other release safeguards and external authorisation gates remain unchanged.
