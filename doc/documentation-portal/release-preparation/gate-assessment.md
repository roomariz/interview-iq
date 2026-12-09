# Phase 8A release gate assessment

7 December 2026, Europe/Berlin. Phase 8A local preparation. Branch `frontend-update`; HEAD `1b4bde7dd1079cf4fd814312245eec39d48cfeec` is the committed base, not the current release content. No remote execution or deployment authorisation.

Authoritative starting point: [Phase 7 gates](../release-readiness/release-gates.md).
No earlier gate is removed or downgraded. Preparation completion is not gate clearance.

| Gate / status | Requirement, reason and technical risk | Timing / access / authorisation | Procedure, acceptance and evidence |
| --- | --- | --- | --- |
| Content/source/publication — passed locally | 75 approved routes; unpublished/private material must remain excluded | Before release; local | Reuse Phase 7 audit; current hash/reference and output checks pass |
| Keyboard/zoom/contrast — passed locally | Native reflow correction and numerical contrast checked; not certification | Before release; local | Reuse actual 200%/400%, contrast and 34-scan evidence per OS; no runtime edit invalidates it |
| Screen reader — unresolved | No observable speech/task completion; inaccessible announcements remain possible | Before release sign-off; human AT access | Execute all rows of screen-reader-checklist.md, record speech/tasks/version; fix/retest blockers |
| Local Linux — historically passed in isolated environment | Phase 7 full Linux evidence remains valid for unchanged runtime | Local prerequisite retained | 682 backend, 52 frontend units and 41 browser cases; do not relabel as fresh Phase 8A |
| Remote CI — unresolved | Uncommitted bytes are not validated by a HEAD workflow | Before deploy; authorised clean candidate commit/push and Actions access | Source-bound CI plan; both jobs green, exact SHA/manifest/toolchain/logs/skips |
| Real Redis — passed in isolated environment | Actual Lua/leases/races tested; managed transport not inferred | Retain local evidence; hosted controls separately | 58 targeted tests overlap 682; owned Redis exited; no Production Redis connection |
| Controlled load — passed in isolated environment | 63 mock requests verified limits/recovery; no Production SLO | Retain evidence; no new load authorisation | Expected 4 active slots/429s/zero settled leases; no extrapolation |
| Live quality — unresolved, separately tracked | Software fixtures do not establish empirical AI quality | Separate application-quality approval; no inference in 8A | Existing synthetic/human-labelled budgeted plan; not a blocker for unchanged AI in docs-only frontend |
| Attribution — externally unverified | Individual authorship lacks independent corroboration | Before new personal claims only | Retain qualified project-level resource; no new release blocker |
| Performance — passed locally | 5,992-byte HTML margin; optional 5% target unmet | Before each relevant change | Same 75-route 2MB/50KB limits; output recheck passes unchanged; no broad optimisation |
| Paired JS — historical pass | Existing 65-page cohort only, no fresh 75-page paired claim | Optional unless new claim proposed | Preserve original 6,044-byte comparison; current full shared JS cap passes |
| Indexing policy — approval pending | Current docs noindex/no canonical/sitemap; public intent undecided | Before indexed release; explicit policy approval | Review indexing-policy.md, implement only approved policy, then metadata/build/budget regressions |
| Source/tooling — procedure prepared, execution pending | Old HEAD/web-only/two-role/docs404 assumptions invalid | Before deployment; exact candidate approval and isolated operator context | New byte manifest plus clean-commit/CI/prebuilt chain; verified paths/digests, immutable output and receipt; never run old Apply |
| Hosted controls/rollback identity — unresolved | Current owner/protection/alias/eligible recovery target not freshly known | Before deployment; explicit read-only hosting access | Verify private metadata and bounded preflight; known-good compatible frontend target, no changes |
| Candidate hosted smoke — not yet executable | New routes require new deployment to verify | After separately approved staging, before/after promotion | Bounded route/header/search/app checks; all required outcomes recorded, no automatic retry |
| Build-tool security — local pass, remote pending | CI/managed installer version may differ | Before promotion; authorised CI/build | Audit actual installer and dependencies; no applicable unresolved blocking advisory |

Additional proposed WSL closure check was not executed: automatic approval review failed on
account usage quota, not an unsafe-action determination. This optional new check does not
replace the accepted Phase 7 Linux result or claim validation of Vercel's prebuilt builder.
That builder/source/output chain remains a mandatory future staging prerequisite.
