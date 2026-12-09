# Phase 6 verification log

7 December 2026, Europe/Berlin. Local `frontend-update` working tree; source base `1b4bde7dd1079cf4fd814312245eec39d48cfeec`. Technical/publication self-review, not independent certification.

## Environment and receipts

Windows local working tree, Node 24.22.3, Next.js 16.4.6, Python 3.12.7.
Raw command outputs and per-route metrics are under `.verification-local/docs-portfolio/`;
each filename identifies its cohort. Original Phase 5/5A evidence remains untouched.
Commands are run from web unless stated otherwise. No external provider networking.

| Check / receipt | Result and scope |
| --- | --- |
| npm run build / baseline-build.log | Fresh65 baseline success, exact Phase 5A bytes |
| optimised65-build.log | Same65 repeated-text dictionary experiment; successful build |
| expanded75-build.log / expanded75-metrics.json | Build pass, HTML/search budgets fail |
| transport75-build.log / transport75-metrics.json | Build pass, search budget pass, HTML still fails |
| npm test / unit.log | 49/50 pass; existing sandbox symlink EPERM, no assertion weakened |
| npm test / unit-unrestricted.log | 51/51 pass outside sandbox before final codec refinement/new matrix test |
| root .venv python -m pytest tests/test_documentation_examples.py -q | 15 passed freshly; python-examples.log |
| npm audit / audit.json | Sandbox registry DNS unavailable, not a vulnerability result |
| npm audit / audit-unrestricted.json | Read-only network audit succeeds; zero known advisories |
| npx playwright test / browser.log | Initial candidate: 37 pass, one discovery-title expectation fails; artifacts retained |
| final-browser.log | Next full cohort: 37 pass, 4x-CPU search p95 116.4ms FAIL against100; trace retained |

Final build, units, lint, types, output and browser receipts are collected separately
after codec refinement and title correction. Do not count the earlier 37 passes as
the final suite or add overlapping reruns together. Final outcomes are in acceptance.
First browser run's failure was an expected-title mismatch (Contributions versus
Technical contributions), not hidden by weakening navigation/source assertions.
Newly published route replaces the old planned-route 404 fixture; an unapproved
synthetic engineering path still tests 404. Count assertions increase from65 to75.

## Historical reuse and external gates

Backend/services/contracts/provider behaviour are unchanged. Reuse earlier full
backend/116 focused results as historical evidence only; do not aggregate them with
15 fresh documentation examples. No repeated WSL/Redis probe after known block.
Linux CI, real Redis/load, live providers, hosted release and manual conformance
remain open. The 65-page paired JS comparison is historical completed evidence,
not a new75 comparison. No commit/push/deploy/inference or Phase 7.

## Final executed checks

| Check | Receipt | Actual final result |
| --- | --- | --- |
| Production build | search-final-build.log | Successful; all75 routes static |
| Frontend unit/contract | accepted-unit.log | 52 passed; zero failed/skipped |
| Complete mocked browser | accepted-browser.log | 38 passed; zero failed/skipped/retries;2.7min |
| Documentation/API/scoring examples | python-examples.log | 15 passed freshly; separate Python cohort |
| Lint | accepted-lint.log | Pass, no warnings |
| TypeScript/generated types | accepted-typecheck.log | Pass |
| Content/source/links/hashes | docs:generate in final logs | 75 approved; symbols/test paths/requirements valid |
| Publication/output | accepted-output.log; publication-scan.json | 75HTML/370nested HTML/RSC;399 projections scanned; no canary/private hits |
| Independent search oracle | search-legacy-equivalence.json | 358queries,716 comparisons; exact order/rank/href/excerpt |
| Canonical HTML text extraction | search-context-equivalence.json | 75/75 exact |
| Throttled search/warm navigation | throttled-search-navigation.json | 4xCPU p95 4.4ms≤100; median68ms≤500 |
| Automated axe | three accessibility JSONs | 34scans, zero violations; four incomplete rule/theme groups retained |
| Skill-table contrast/keyboard | matrix-contrast.json | 19×10cells pertheme ≥4.5:1; keyboard horizontal scroll and right-column capture |
| npm audit | audit-unrestricted.json | Zero known advisories,544 dependencies; declarations/lock unchanged |
| Staging/source preservation | closing-checks.json | 68-path index exact;65 canonical articles exact; HEAD/branch unchanged |

The final full browser cohort includes actual local FastAPI/proxy fixtures with
synthetic providers, restart/cancellation, scenarios, reports and session privacy.
All owned browser-server processes exited and all four ports closed. No live inference.
Final browser Chrome version and laboratory observations are in performance-final.json.
Early source-link miss, title assertion, search-budget failures, sandbox symlink/DNS,
standalone contrast-helper failure and read-only inspection errors remain recorded;
no failed attempt is represented as a new pass.

Final record links, task-owned file sizes and32 screenshot paths validate. A read-only
Git inspection with core.autocrlf=false misclassified existing CRLF endings as
whitespace; the normal repository Git whitespace check passes. No files were normalised.
