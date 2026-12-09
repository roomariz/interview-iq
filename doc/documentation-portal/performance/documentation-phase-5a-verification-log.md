# Documentation remediation verification log

7 December 2026, Europe/Berlin. Local working tree `frontend-update`; source base `1b4bde7dd1079cf4fd814312245eec39d48cfeec`.

## Execution and scope

Fresh local runs on 7 December 2026. All 68 staged paths preserved. No commit,
push, deployment, live inference, hosted mutation or Phase 6. No dependency change.
Commands run inside `web/` unless stated. Logs are retained, including failed attempts.

| Check / command | Fresh result | Evidence file |
| --- | --- | --- |
| Baseline `npm run build` | Pass; two budget failures reproduced separately | baseline-build.log, baseline-output.log |
| Isolated architecture builds | Pass after recorded generator corrections | navigation-build.log, article-build-retry.log, markup-build-final.log |
| `npm run lint` | Pass | lint-closing.log |
| `npm run typecheck` | Pass, generated routes + tsc | typecheck-closing.log |
| `npm test` outside sandbox | 48 passed, none skipped | unit-closing-unrestricted.log |
| `npm run docs:check` | 75 tracked /65 approved /10 unpublished; hashes/AST/links/refs pass | content-closing.log |
| `npm run docs:output-check` | 65 HTML; all budgets, headings and private-output checks pass | output-closing.log |
| Root Python documentation examples | 15 passed | examples.log |
| Isolated browser/performance + search quality | Two passed | isolated-browser.log |
| Complete production browser suite | 36 passed; ports/processes cleaned | full-browser.log |
| Actual HTML search-context equivalence | 65/65 exact | search-context-equivalence.json |
| Automated axe | 24 scans, zero violations; two homepage arrow contrast incompletes | accessibility.json, advanced-accessibility.json |
| `npm audit --json` | Zero known advisories, 544 dependencies | audit.json |
| Paired server-only experiment + restored build | Eight builds pass, exact source restored | comparison-*.log, server-only-comparison.json |
| Final independent byte inventory | Original definitions, all 65 routes | final-analysis.json |
| Closing pass 1 and pass 2 | See acceptance and closing JSON | closing-checks.json |

Unit sandbox fixture creation failed EPERM; unchanged suite rerun outside sandbox
passes. Initial CJS/tuple/lint failures remain in their logs. No repeated retry of
the previously confirmed WSL/Redis block. Browser suite uses synthetic providers
and the real local proxy/FastAPI path; no inference. Shared backend contracts and
runtime are unchanged, so previous 116 focused backend passes and older 637-pass
full-suite evidence are reused as historical, not added to current counts.

## Visual review

Genuine updated screenshots: `screenshots/advanced/` (32 technical captures),
`screenshots/regression/`, `screenshots/search/` (four theme/width captures) and
walkthrough evidence. Direct inspection covered scoring light desktop, API examples
dark mobile, mobile drawer and dark mobile search. Tables/code scroll locally;
diagrams/anchors/copy and application-tab isolation retain browser assertions.
No generated mock-ups replace actual browser evidence. Manual assistive-tech and
literal zoom gates remain open; automatic axe success is not conformance certification.

Raw evidence: `.verification-local/docs-performance/` (ignored, local only). Historical `.verification-local/docs-advanced/` evidence is preserved.
