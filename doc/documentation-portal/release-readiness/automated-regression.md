# Final automated regression verification

7 December 2026, Europe/Berlin. `frontend-update`, source base `1b4bde7dd1079cf4fd814312245eec39d48cfeec`. Unreleased working tree; assisted self-review, not independent certification. Raw evidence: `.verification-local/release-readiness/` (excluded from publication).

## Fresh final cohorts

Windows configured `.venv` Python3.12.7:652passed,30skipped,3deselected,2warnings.
Skips are realRedis opt-ins; Linux below executes them.15documentation example tests pass
separately and overlap the backend total. Linux Python3.12.3 with isolated realRedis:
682passed,0skipped,3deselected,2warnings.58targeted Redis/isolation tests overlap682.
Deselections retain existing `live_provider`/network policy; no live provider call was allowed.

Frontend52unit tests, lint/types, docs:check, generation, production build and output checks
run on Windows and Linux. Full browser suite41cases includes prior38 plus short-viewport,
actual CTA contrast and all-route SEO checks. Exact command/exit/duration arrays are in
`windows-final-frontend.json`, `linux-final-frontend-results.json`, and backend receipts.
Current Linux final receipts: linux-final-lint=0, linux-final-types=0, linux-final-unit=0, linux-final-build=0, linux-final-output=0, linux-final-browser=0.
Current Windows final receipts: final-lint=0, final-types=0, final-unit=1, final-docs=0, final-build=0, final-output=0, final-measure=0, final-browser=1.
Windows corrective permission/port rerun: final-unit-unrestricted=0, final-browser-unrestricted=0.

Windows sandbox denies symlink creation in the unchanged negative-publication fixture;
this is an environment failure, not a weakened assertion. Linux runs that fixture successfully.
Any separately recorded unrestricted Windows rerun is supporting final evidence. A mistaken
system-Python invocation had incompatible installed dependencies; rejected output retained,
then the configured project venv was used. Git command-env inheritance and missing Linux pwsh
failures were corrected in verification environment only; actual intermediate failures retained.
Initial new SEO test40pass/1failure discovered duplicate titles; source fix preserves assertion.
The first Windows browser setup collided with WSL localhost forwarding (EADDRINUSE3001);
the corrected Windows run is sequential after Linux process/port cleanup.

Full suite covers API contracts, score/relevance/grounding, identity/privacy/admission and
proxy→FastAPI scenarios, source/symbol/requirement checks, malicious publication fixtures,
search equivalence/quality, anchor/link/route coverage, accessibility scans and fixed budgets.
Python AST syntax, ruff, manifest consistency/pip check and audits passed; no new dependencies.

## Final capacity

75HTML total **1,994,008bytes**, headroom **5,992(0.300%)**;
search gzip **46,351**, headroom **3,649**; full JSgzip238,026;
assets380,008. Limits/methodology unchanged. Browser p95/median/CLS and raw axe
records are preserved per OS; cohorts must not be added as independent unique tests.
Fresh Windows/Linux search4×CPU p95:8.1/1.2ms (limit100); warm navigation medians110/83ms
(limit500); worst sampled cold loads464.8/122.5ms (limit3000); maxCLS0.03541 (limit0.1).
Each OS records34axe scans,0violations and4raw incomplete groups. CTA numerical checks
are6.187:1 both light links/dark primary and9.255:1 dark secondary. Raw incompletes retained.
Local candidate readiness from completed Linux/backend receipts: **True**.
