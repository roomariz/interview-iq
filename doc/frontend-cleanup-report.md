# Frontend cleanup report

> Acceptance update, 3 December 2026: [independent acceptance audit](frontend-cleanup-acceptance.md).
> Final local checks pass; a non-release checkpoint is technically ready, without commit authorisation.
> Local Phase 1 is accepted; G1 and current G2 behaviour are covered. Local Phase 2 work is technically ready for separate authorisation. Release remains blocked by external verification.

The implementation evidence below records the 30 November pass. The acceptance
audit supersedes its earlier Windows limitation and provides the full test matrix.

30 November 2026. Local implementation is in the working tree. This report does
not declare every verification gate complete: a fresh Python installation and
real Redis checks remain unverified. No commit, push, deployment, live provider
request or production credential change was made.

## Architecture and removals

Next.js in `web/` is the sole frontend. FastAPI at `api.index:app` is the sole
backend. No alternative frontend, compatibility wrapper or legacy directory was
introduced. Unrelated directories were not reorganised.

Removed the complete retired frontend, its framework configuration, cloud
entrypoints, root launcher, frontend Python manifest and Python browser installer.
Also removed the obsolete development-container launcher and superseded cloud,
startup, UI consistency, integration-inventory and candidate-manifest documents.

The five backend `question_generation_job`/`question_job_*` files were used only
by the removed UI orchestration and its tests. Their caller audit established
that FastAPI does not use them, so they were removed as well. The active question
service, fallback validation, sequencing and provider cancellation remain intact.

See [the complete file inventory](frontend-cleanup-files.md) for every deleted,
modified and added file. Deleted code is not retained in a backup directory.
The temporary pristine baseline source has also been removed.

## Dependencies and runtime

Removed direct Python requirements and installed packages: `streamlit`, `pandas`,
`playwright` and `pytest-playwright`. Node Playwright remains for Next.js tests.
Pillow remains because the retained backend PDF dependency needs it. Backend PDF
and optional Google SDK packages remain because existing backend imports use them.
No package versions were changed to resolve the cleanup.

`requirements.txt` now includes `requirements-backend.txt`; development adds only
pytest and Ruff. Backend runtime pins match `pyproject.toml`, including previously
root-only PDF and Google SDK dependencies. `.python-version` selects Python 3.12,
matching `requires-python = ">=3.12,<3.13"`. Both artifact packagers include this
runtime file when packaging a revision that contains it.

Removed root-only frontend URL/timeout examples. The Next.js server has its own
`web/.env.example`. Actual credentials and provider configuration were untouched.

## Test removal and migration

| Previous responsibility | Current coverage |
|---|---|
| UI widgets, styling, framework reruns and cloud startup | Exclusive tests removed; Next.js browser journey retained |
| Authenticated complete interview | FastAPI three/five-question workflows and Next.js proxy-to-real-FastAPI contract bridge |
| Request authentication, identity and safe errors | Existing backend security suite plus Next.js proxy tests; Python socket guard retained |
| Negative hallucination, trust, relevance and supported coaching | Mixed tests now assert service payloads directly; backend assertions retained |
| Confidence display and criteria | Next.js server-rendered presentation tests; nonempty STAR-free backend criteria assertion preserved |
| Summary bands, empty/partial reports, recap and escaping | Next.js session/presentation tests and browser exports |
| Question retry, session isolation and bounded adaptation | Next.js unit tests and five-question browser workflow |
| Cancellation and stale results | Provider cancellation tests, existing deadline tests and new browser restart-cancellation regression |
| Submission integrity | New browser mismatch regression preserves the answer without adding session history |

`tests/conftest.py` no longer installs the retired UI HTTP double or session
fixtures. Its process-lifetime socket/connect_ex protection is retained. Tests
select `APP_ENV=test` before configuration imports, preventing developer `.env`
credentials or Redis settings from leaking into test setup. New regressions
explicitly verify that both external socket connection methods remain blocked.

The optional Redis tests and live-provider exclusion remain in place. No assertions
were relaxed to accept an invalid result or weaker security behaviour.

## Verification results

| Check | Result |
|---|---|
| Authoritative Python baseline at immutable HEAD | 774 passed, 30 skipped, 11 deselected |
| Final Python regression suite after package removal | 570 passed, 30 skipped, 3 deselected |
| Backend Ruff lint | Passed |
| Runtime/manifest consistency script | Passed |
| Existing environment dependency installation, offline | Passed; all retained pins satisfied |
| `pip check` after removing obsolete packages | Passed |
| FastAPI startup/import without the four removed packages | Passed |
| `npm ci` | Passed, 352 packages installed |
| Next.js ESLint | Passed |
| Next.js route generation and TypeScript | Passed from an empty `.next` directory |
| Next.js unit, presentation and real FastAPI contract tests | 14 passed |
| Chromium browser suite | 4 passed |
| Next.js production build | Passed; page and dynamic proxy route built |
| Vercel root/configuration/exclusion checks | Passed locally |
| Git whitespace check | Passed |

The Python count falls because UI/framework tests and dead orchestration were
removed. Before cleanup the frontend defined 7 Node unit tests and 2 browser
tests; it now passes 14 and 4 respectively. Those original frontend counts are
source counts, not an independently executed baseline. No coverage-percentage
instrumentation was configured, so no line/branch coverage comparison is claimed.

The browser suite passed with separately managed local servers in one sandbox
and an ignored configuration that removes only Playwright server lifecycle
management. All four test bodies, projects and assertions were unchanged.
The ordinary Windows runner executed tests but hung while stopping managed
servers. Linux CI retains normal Playwright management and bundled Chromium.

An early deadline test failed under concurrent verification load; the final full
suite passed without changing its timing or assertions. The authoritative baseline
used pristine HEAD sources, correct Git-root context and the pinned project
interpreter. Exploratory runs with the system interpreter or incomplete baseline
Git context are not counted as baseline results.

## Residual reference audit

The final scan covers tracked files plus untracked deliverables, excluding ignored
dependency/build/cache trees. Python imports were checked structurally with AST.

- Zero active application imports of the removed framework or frontend package.
- Zero obsolete references in runtime code, tests, manifests or configuration.
- All five mandatory deletion targets are absent.
- 28 reference lines remain only in historical branch provenance and dependency
  advisory records. They do not configure or import the removed frontend.
- This report and the deletion inventory necessarily name removed items and are
  excluded from the obsolete-reference count.

The detailed scan is recorded in the ignored local verification evidence.
Historical reports are labelled superseded; current README, rules, manuals, PRD
and architecture documentation point to the Next.js/FastAPI design.

## CI and Vercel readiness

CI has independent Python 3.12 backend and Node.js frontend jobs. It installs each
application's dependencies, checks Python pins, runs lint/regressions, generates
Next.js route types before TypeScript, and runs Node/browser tests and a build.
The frontend job installs Python dependencies solely for cross-language tests.

The backend Vercel project root remains the repository root, with FastAPI selected
and a 300-second function duration. The frontend root remains `web/`, with Next.js
selected. Both retain Frankfurt and disabled automatic Git deployments. Backend
uploads/bundles exclude `web/`, local verification files, npm cache, credentials,
virtual environments, tests and documentation. Frontend exclusions remain scoped
to its own application root.

Authentication, signed identities, per-visitor/global rate limits, Redis admission
and leases, private logging, provider budgets, mock mode and the existing protected
remote allowlist were preserved. No security middleware or API contract changed.
The normal local startup is not a mocked application; automated verification uses
synthetic providers. Existing mock/free-model packaging restrictions are retained.

Local readiness does not establish hosted protection, cloud build success or
credentials. Artifact packagers intentionally package immutable Git revisions;
their artifact tests use HEAD. The new working-tree runtime/configuration was
checked separately. Package the exact reviewed revision after a separately
requested commit, rather than presenting an old artifact as the cleaned tree.

## Unresolved checks and next steps

1. Fresh Python installation could not resolve `pypi.org` through the execution
   sandbox. An offline cache attempt also lacked several pinned wheels. Existing
   environment installation and consistency checks passed; rerun installation in
   a clean Python 3.12 environment with registry access before release.
2. Thirty optional real Redis/lease/budget tests remain skipped because disposable
   Redis endpoints were unavailable. Mocked security regressions passed. Run those
   opt-in tests with isolated local Redis before hosted verification.
3. Resolved during acceptance closure: the normal production browser command and
   owned Windows teardown pass. The final suite has 18 browser cases, including
   actual FastAPI integration; all four owned server processes and ports close.
4. GitHub Actions and hosted Vercel builds/protection were not executed. Any remote
   publication, deployment, provider inference or credentials change needs its own
   authorised scope.
5. Two untouched pre-existing product documents exceed the 250-line rule:
   `product-requirements.md` and `user-interface--screens.md`. They were not split
   because unrelated document restructuring is outside this cleanup.

The implementation log is [available here](frontend-cleanup-log.md).

## Final documentation correction: 3 December 2026

The [preservation register](product_requirement/specification-preservation.md)
accounts for every original PRD/architecture section. Eight historical companion
specifications retain delivery/acceptance criteria, schemas, rationale, prompts,
reporting and diagram references. [Current runtime specifications](product_requirement/runtime-specifications.md)
distinguish implemented behaviour, current contracts and planned functionality.
Retired UI instructions remain historical only. Historical decision wording was
restored; session recovery, XSS and signing/authentication claims were corrected.
The user-restored `.codex` matches HEAD; generated route declarations remain
untouched. Focused documentation verification reuses accepted Phase 1 evidence.
The local checkpoint is technically ready; external release gates remain unchanged.
No application/test/dependency/credential/deployment changes were made in this pass.
