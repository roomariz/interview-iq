# Documentation foundation verification log

4 December 2026. Commands run locally; raw outputs retained immediately under
`.verification-local/docs-foundation/`. No provider inference or deployment.

## Dependency checks

`npm view` verified exact versions/licences/peer engines (exit 0 outside sandbox).
Initial sandbox registry request failed ENOTFOUND. An initial install approval was
rejected because historical Phase 2 planning text was interpreted as current authority.
Reading the current user attachment proved implementation/dependency authorisation;
the reviewed retry succeeded with scripts disabled (113 packages added, exit 0).
`npm ls` confirmed the three pins and cross-spawn 7.0.6 under ESLint.
`npm audit --json` exited 1: one critical cross-spawn entry with two Windows injection
advisories. Git's original lockfile has the same 7.0.6; this is a retained baseline issue.
No automatic audit fix or unrelated version upgrade performed.

## Initial implementation checks

| Check | Actual result | Evidence |
|---|---|---|
| docs generate | Exit 0; 75 tracked, seven approved; approved hashes/AST/links valid | Tool output; generated search index |
| Initial types | Exit 1; Shiki token/language type errors | Tool output, corrected using explicit dual-theme token API |
| Next types after tests | Exit 2; assert.throws overload error | `typecheck.log`; corrected overload |
| Initial lint | Exit 1; Next Link and effect state issue | `lint.log`; corrected both |
| Corrected lint | Exit 0 | `lint-final.log` |
| Unit suite in sandbox | Exit 1; 38 passed, junction fixture EPERM | `unit.log` |
| Unchanged unit suite outside sandbox | Exit 0; 39 passed | `unit-unsandboxed.log` |
| Build in sandbox | Exit 1; Turbopack junction access denied | `build.log` |
| Build outside sandbox | Exit 0; root + seven docs routes statically generated | `build-unsandboxed.log` |

## Backend regression checks

Initial full pytest: exit 1; 631 passed, 30 skipped, three deselected, six setup errors,
two existing deprecation warnings. All six errors came from the packaging module's Git
subprocess inheriting `GIT_CONFIG_COUNT` without its value. No backend assertion failed.
Evidence: `backend.log`. Rechecked only that module with process-local
`GIT_CONFIG_COUNT=0`: exit 0, six passed (`backend-artifact-recheck.log`). No source
or persistent Git configuration was changed. A final full run is recorded below.

## Browser checks and corrections

Initial production Playwright run: exit 1, 25 passed/three failed (`browser.log`).
Found docs title formatting, modal reverse-Tab handling and existing app mobile overflow.
Corrected metadata, explicit native-dialog focus wrapping and header wrapping.
Second build/browser run: exit 1, 26 passed/two failed (`browser-final.log`).
Found TOC threshold disagreed with anchor scroll margin; corrected threshold.
Drawer test matched both summary and link; targeted the actual summary without
weakening assertions. Added denied storage/system theme/reduced-motion/narrow reflow.
First screenshots remain in `screenshots/`; accepted captures use `screenshots/final/`.

Final results are appended as each remaining check completes. Never infer a pass
from an in-progress log. All backend tests retain their existing mocks/network block.

## Acceptance pass findings

`browser-acceptance.log`: exit 1, 28 passed/one failed. All original 22 interview
browser cases passed. TOC, drawer, storage and reflow corrections passed. The
remaining failure proved `dynamicParams=false` bypassed docs not-found and returned
Next's global 404. The documented adjustment enables unknown params to reach an
explicit allowlist lookup and `notFound()`; no arbitrary content is loaded.

`backend-final.log`: exit 0, **637 passed, 30 skipped, three deselected**, two
existing deprecation warnings. Full run with process-only GIT_CONFIG_COUNT=0;
no changes to backend code, test assertions, persistent Git config or credentials.

## Passed closing checks

| Command from web/ unless specified | Exit | Actual result / raw evidence |
|---|---|---|
| `npm run test:e2e` | 0 | Build passed; 29 browser tests passed (22 existing + seven docs), 1.5m; `browser-routing-acceptance.log` |
| `npm run test:e2e -- --grep docs` after callout correction | 0 | Build passed; seven docs passed, 54.7s; `docs-visual-final.log` |
| `npm test` after shared parser correction | 0 | 39 passed, zero failed/skipped; `unit-parser-final.log` |
| `npm run lint` after shared parser correction | 0 | Zero errors/warnings; `lint-parser-final.log` |
| `npm run typecheck` | 0 | Route generation and TypeScript pass; `typecheck-acceptance.log`; subsequent builds also type-check |
| `npm run docs:check` | 0 | 75 tracked/seven approved; hashes, metadata, assets, AST and internal links pass; `docs-check-final.log` |
| `npm run docs:output-check` | 0 | Seven HTML pages, 30 nested HTML/RSC projections, canary/internal-document exclusion; `output-check-final.log` |
| Full-text index gzip | Measured | 5,571 bytes after callout correction; full body retained |
| Root: dependency manifests / pip check / Ruff | Group 0 | Explicit manifest agreement, no broken requirements and all lint checks passed |
| Package/lock metadata comparison | 0 | Dependencies/devDependencies agree; 113 added entries: 112 MIT, one ISC |
| Source-reference/size/whitespace scan | 0 | 19 approved source-path references exist; all 42 then-current foundation/integration text files ≤250 lines |
| Staging-area comparison | 0 | Entire captured staged binary diff byte-identical; audit-only filtered comparison first differed because baseline also contained staged plans, then full comparison confirmed preservation |
| Backend diff and Git whitespace | 0 | Backend/config/contracts diff empty; `git diff --check` clean |

All browser processes report cooperative shutdown, successful exit and closed ports.
Original screenshots and corrected final captures remain local/ignored; source-bound
records contain no raw environment values or credential fingerprints.

## Final interface and evidence closure

Final header/drawer refinements: `npm run test:e2e -- --grep docs` exited 0;
production build/type checking succeeded and seven browser tests passed in 53.7s
(`docs-final-interface.log`). Source link is accessible inside the mobile drawer;
header links have 44px targets. All four owned test servers exited and ports closed.
Final lint/output checks are in `lint-interface-final.log` and
`output-check-interface-final.log`; both exit 0. The output index remains 5,571 gzip bytes.

Final standard-library completeness/accuracy scan exited 0: seven records including
the appended progress log, all new/modified foundation text within 250 lines,
local report links valid, six actual screenshot files and unchanged staged patch.
SHA-256 evidence inventory is `evidence-manifest.json`; no private environment files
were read. `git diff --check` exited 0 (line-ending normalisation warning only).
