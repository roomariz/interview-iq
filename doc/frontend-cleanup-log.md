# Frontend cleanup implementation and verification log

Date: 30 November 2026. Scope: local working tree only.

## Execution ledger

- [x] Read AGENTS.md and both layered rule files before changes.
- [x] Audit all tracked text, imports, dependency manifests, references, tests,
  deployment scripts and documentation before deletion.
- [x] Record the initial clean `frontend-update` working tree and inventory.
- [x] Remove retired UI, launchers, configuration, manifests and exclusive tests.
- [x] Trace and remove five otherwise uncalled backend UI-job modules.
- [x] Preserve provider cancellation and backend business/security regressions.
- [x] Migrate HTTP workflow, presentation, summary, retry and cancellation coverage.
- [x] Remove obsolete conftest fixtures while retaining the socket guard.
- [x] Prevent test imports from loading developer root `.env` settings.
- [x] Reconcile manifests and Python 3.12; retain used PDF/Google/Pillow packages.
- [x] Separate CI backend/frontend jobs and fix fresh-checkout route type generation.
- [x] Update Vercel exclusions and preserve protected deployment restrictions.
- [x] Update rules, README, current manuals, PRD and architecture.
- [x] Label retained historical reports without changing branch/advisory provenance.
- [x] Remove the four obsolete packages from the project virtual environment.
- [x] Execute installation, lint, regression, type, unit, browser and build checks.
- [x] Verify no legacy application imports or active manifest/configuration references.
- [x] Review the diff and fix important findings without weakening assertions.
- [x] Remove temporary baseline sources and unsuccessful install/cache workspaces.
- [x] Deliver report and full file inventory with unresolved gates stated.

## Audit and baseline

`rg` is unavailable. Git/Python scans read the complete tracked text inventory;
reference line numbers and sizes were recorded before changes in
`.verification-local/cleanup/audit.json`. The caller audit found UI-only Python
job orchestration but retained active question-service modules.

The authoritative immutable-HEAD baseline, using the project interpreter and
correct Git-root context, was 774 passed, 30 skipped and 11 deselected. Earlier
exploratory runs used an unsuitable system OpenAI SDK or an incomplete baseline
Git context and were not treated as valid baselines. Baseline sources were deleted
after recording results; no legacy backup remains in the source tree.

## Decisions and review corrections

- User scope authorises cleanup deletions and associated documentation updates.
- Keep API contracts, provider configuration and all existing security controls.
- Keep backend PDF and optional Google SDK dependencies after import verification.
- Retain historical backend security/advisory provenance with a superseded banner;
  remove obsolete UI deployment instructions and stale frontend candidate manifests.
- Retain the process-lifetime network guard and live-provider exclusions.
- A read-only review found missing verification/npm-cache Vercel exclusions,
  an inadequately migrated criteria assertion, a changed wildcard-export surface,
  inconsistent dotenv startup instructions and trailing blank lines. All five
  findings were corrected; no security middleware changes were necessary.
- Fresh Next.js type checks must generate route declarations first. The installed
  Next.js CLI documentation confirmed `next typegen`; checking from an empty
  `.next` directory passed after updating the typecheck script.
- Windows Playwright server teardown hung. Running the same four tests with local
  servers managed in the same sandbox passed with exit code 0. Test assertions
  and projects were unchanged. The normal Linux CI lifecycle remains configured.
- A transient deadline failure under concurrent load was rerun unchanged; the final
  complete suite passed. No timing or security assertions were relaxed.

## Evidence summary

| Evidence file under `.verification-local/cleanup/` | Result |
|---|---|
| `baseline-final.txt` | 774 passed; 30 skipped; 11 deselected |
| `backend-final.txt` | 570 passed; 30 skipped; 3 deselected |
| `backend-lint.txt` | Ruff passed |
| `manifests.txt`, `pip-check.txt` | Runtime/pins and installed dependencies agree |
| `install-existing-final.txt` | Retained Python pins installed/satisfied offline |
| `install-web.txt` | npm ci installed 352 packages |
| `uninstall-legacy.txt`, `import-isolation.txt` | Obsolete packages absent; API imports |
| `web-lint.txt`, `web-types.txt` | ESLint, route generation and TypeScript passed |
| `web-tests.txt` | 14 Node tests passed, including actual FastAPI contracts |
| `web-browser-managed.txt` | 4 Chromium tests passed |
| `web-build.txt` | Production build passed |
| `residuals-final.json` | Historical-only references; no active imports/configuration |

No coverage-percentage baseline existed. Python test counts include removed UI
coverage, so the lower count is not presented as a line-coverage comparison.

## Remaining gates

Fresh Python registry installation was blocked by DNS and missing cached wheels.
Thirty real Redis tests require unavailable disposable endpoints. The ordinary
Windows browser-server teardown remains an environment limitation. Hosted Vercel
protection/builds and remote CI were not exercised. Two untouched oversized
product documents were left intact to avoid unrelated restructuring.

No commit, push, deployment, live provider request or credential change was made.
See [the report](frontend-cleanup-report.md) and [file inventory](frontend-cleanup-files.md).


## Independent acceptance audit: 3 December 2026

- Compared the current tree with original HEAD `8b3f210`; reused the previously
  read 774/570 results rather than rerunning the whole suite.
- Initial raw scratch evidence later became unavailable. Previously read results
  were retained in the audit record; new evidence is under `cleanup/acceptance/`.
- Two independent source/assertion reviews covered non-test changes and every
  removed test. Source hashes and four normalised AST comparisons confirm that
  evaluation/follow-up/API business semantics did not change.
- Reconciled all 163 removed test functions: 210 previously passing cases and
  eight already excluded cases. Six added/moved/renamed cases give 570 passes.
  Recorded each classification, original normalised assertion and replacement.
- Restored 34 historical document bodies and one backend result report to avoid
  false provenance; corrected historical links/backlog and current storage prose.
- Fixed the migrated fixture-only feedback regression to call `clean_feedback`.
  Its affected backend group passed 67 tests. Ruff passed after removing an unused
  alias; no runtime scoring or schema changes were needed.
- Added current-boundary tests for protection headers/secrets, malformed outputs,
  confidence branches, retry payloads, trimmed answers and setup navigation.
- Diagnosed Windows taskkill authentication failure with a bounded owned-child
  probe. No repeated taskkill or registry attempts were made.
- Replaced shell-dependent test-server teardown with Playwright-owned IPC process
  lifecycle. Production Next.js server shutdown succeeds; parent loss, normal
  close and deliberately hung close have explicit regression tests. Last-resort
  force termination targets only the owned child and verifies exit/port closure.
- The production build passed. Final browser run reused that build with the same
  normal Playwright configuration: 5 passed and both owned processes/ports closed.
- ESLint, TypeScript and 23 Node unit/contract/lifecycle tests passed.
- Enumerated the three deselected Google tests individually. Collected the 30
  real Redis cases without enabling providers or contacting any remote endpoint.
- Registry DNS still fails. redis-server/Docker are absent and WSL denies access.
  Fresh installation and actual disposable Redis execution remain blocked.
- Two integration/scenario parity gaps (G1/G2) remain explicitly deferred.
- Acceptance decision: safe for a local non-release checkpoint commit after
  separate authorisation; not fully accepted for Phase 2 execution or release.
- No restructuring, new product feature, credentials change, live provider call,
  deployment, commit or push occurred.

See [the acceptance audit](frontend-cleanup-acceptance.md),
[complete matrix](frontend-cleanup-test-matrix.md) and
[normalised assertions](frontend-cleanup-assertions.json).

## Final acceptance closure: 3 December 2026

- The disconnected workspace superseded the previous provisional checkpoint.
  Recovered unchanged HEAD `8b3f21012f79d02ef8b076667796df038de0b317` on
  `frontend-update`; preserved all existing changes/deletions and untracked work.
- Confirmed the last confidence assertion was saved. First rerun:
  `python -m pytest -q tests/test_relevance_regression.py`: exit 0, 24 passed.
- Added four canonical-confidence cases; affected confidence/relevance suite:
  exit 0, 55 passed. Added one Next.js alias/invalid-value presentation regression.
- G1: added actual production Next.js/proxy/FastAPI one/five/retry workflows,
  direct auth/visitor rejection and actual pending-provider Restart protection.
  Real backend services execute; only provider and Redis transports are doubled.
  Backend trace verifies payload, identity, sequencing and evaluation counts.
- G2: reviewed four original evaluation and four journey cases (not six/two).
  Added eight rendering scenarios and assertion decisions; exact old copy is a
  documented pre-existing product choice. No production feature was added.
- Final selected `python -m pytest -q`: exit 0, 574 passed, 30 skipped,
  3 deselected, 2 dependency deprecation warnings. Original 570 checkpoint remains
  historical; four new cases explain the increase. Ruff: exit 0.
- Manifest checker and pip check: exit 0 each; existing environment only.
- `npm run test:e2e`: exit 0, successful production build and initial 8 tests.
  Build reused after test-only edits. Final `npx playwright test`: exit 0,
  18 passed. All four owned processes exited, all four loopback ports closed.
- `npm run lint`, `npm run typecheck`, `npm test`: exit 0 each; 24 Node tests.
  New scenario selector failures and a Setup-counter assertion were corrected
  without reducing behavioural checks; earlier failure logs are retained.
- One pypi.org DNS probe still failed with gaierror 11001. No pip retry.
  No redis-server/Docker in PATH; inspected RESP/EVAL/expiry prerequisites and
  both opt-in port variables. No real Redis tests could run or production access
  occurred. These are environmental gates, not implementation defects.
- Residual runtime scan: zero legacy/job references/imports. Diff whitespace
  passes. Exact status/hashes and command logs: `acceptance/closure-*`.
- Final decision: implementation complete and selected local regression checks
  accepted; non-release checkpoint technically ready after separate authorisation.
  Unconditional acceptance, Phase 2 and production release remain withheld for
  external gates. No commit, push, deployment, live inference or credentials change.

## Definitive local Phase 1 recovery: 3 December 2026

- The second disconnect superseded the preceding provisional decision. Recovered
  the complete strengthened confidence assertions and the finished 574-case log.
  Parsed affected Python and assertion JSON successfully; no partial edit found.
- Newly executed the four strengthened parameter cases and original relevance
  alias case: 5 passed, exit 0. Then ran the selected backend suite once:
  574 passed, 30 skipped, 3 deselected, 2 dependency warnings, exit 0.
- Ruff: exit 0. Each command result was written immediately, flushed/fsynced,
  reopened and bound to source/log hashes and HEAD in `acceptance/recovery-*.json`.
- Source hashes did not change during verification. No application or test edits
  were necessary. Reused 18 passing browser cases, actual in-flight cancellation,
  four successful process/port closures, 24 Node tests, production build,
  frontend lint/types and manifest checks. These were not newly executed.
- G1 is closed by the actual production proxy/FastAPI one/five/retry workflows.
  Current G2 behavioural assertions are closed; obsolete selectors and exact old
  assessment copy remain distinguished in the existing scenario decisions.
- Did not repeat registry/Redis probes or contact hosted services. Clean Python
  installation, 30 real Redis cases and authorised CI/Vercel checks remain
  external release prerequisites, not passed checks or local implementation defects.
- Final local Phase 1 acceptance: implementation and selected regressions accepted;
  a reversible checkpoint is technically ready, as is separately authorised local
  Phase 2 work. Production release remains unaccepted. This supersedes both earlier
  disconnect-related holds and earlier blanket Phase 2 hold. No commit, push,
  deployment, restructuring, live provider call or credential access occurred.

## Final pre-commit documentation correction: 3 December 2026

- Compared the shortened PRD and architecture with original HEAD; preserved all
  removed substantive text in eight bounded historical companion specifications.
  Added section classifications and source-verified current runtime status.
- Restored original historical AGENTS.md decisions/examples/provenance; retained
  the current application inventory, runtime/security rules and explicit regression
  requirements. Clarified the existing instruction precedence.
- Corrected refresh/closure recovery claims, XSS requirements, provider privacy,
  visitor-token/signing-key boundaries and backend authentication verification.
- Confirmed the manually restored `.codex` exactly matches HEAD; corrected inventory.
  Retained build-generated route imports without manually editing declarations;
  existing `next typegen && tsc --noEmit` supports clean-checkout type checking.
- Focused verification checks excerpt completeness, local documentation links,
  line limits, Git whitespace, final diff/candidates and non-documentation hashes.
  Evidence is in `.verification-local/doc-correction/`; no application checks rerun.
- Reused accepted Phase 1 evidence. Local checkpoint remains technically ready;
  external release gates remain. No staging, commit, push, deployment, provider,
  dependency, credential or Phase 2 action occurred.
