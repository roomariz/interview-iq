# Vercel preparation verification — 3 December 2026

Local changes only. Frontend remains in `web/`; FastAPI remains at repository root.
No deployment, push, commit, credential installation, live inference or resource
creation occurred. Settings and exact environment blocks are in
[the deployment guide](vercel-frontend.md).

## Results

| Check | Result |
|---|---|
| Backend `python -m pytest -q --tb=short` | 607 passed, 30 skipped, 3 deselected |
| Frontend `npm test` | 30 passed |
| Browser `npm run test:e2e` | Production build succeeded; 22 passed |
| Frontend `npm run lint` | Passed |
| Frontend `npm run typecheck` | Passed |
| Backend `python -m ruff check .` | Passed |
| `python scripts/check_dependency_manifests.py` | Passed |
| `python -m pip check` | Passed |
| `git diff --check` | Passed |
| Changed file lengths | All within 250 lines |
| Frontend package/lockfile runtime | Both pin Node 24.x; verified with Node 24.18.0 |

Python ran through `.venv/Scripts/python.exe` (3.12.7). Frontend tests used that
interpreter through `PYTHON`. Production build is the `next build` step of
`npm run test:e2e`. All four browser fixture processes exited and released ports.
Provider and Redis transports use synthetic test doubles; external Python
networking remains blocked by the test fixture. No live credentials were used.

The first full backend runs had six setup errors in the pre-existing mock
artefact fixture: `git ls-tree` reported missing `GIT_CONFIG_VALUE_0`.
Inherited Git configuration includes empty environment values; tests that clear
and restore the environment lose these empty values on Windows. The six artefact
tests passed in isolation. The complete suite then passed with
`GIT_CONFIG_COUNT=0` set only in the pytest command process, so injected Git
configuration was ignored there. No Git files or user configuration were changed.
The suite emitted two existing dependency deprecation warnings.

Thirty checks requiring opt-in local/disposable Redis remain skipped; three
live checks remain deselected. These are not passes. Actual Redis connectivity,
cross-instance quotas, lease recovery and bounded free-model Redis-ledger checks
need their approved test infrastructure before hosted readiness can be asserted.

## Scope and remaining blockers

Hosted personal-key mode is explicitly enabled on both servers. The frontend
pins a trusted HTTPS backend origin and requires its protection bypass; the
backend requires a validated provider/model and private key on interview requests.
No configured provider key is needed in this mode. Provider catalogue metadata
requires the corresponding Setup inputs. Existing auth, visitor signatures,
quotas, leases, deadlines, validation, sanitised errors and overlay locks remain.

The project pair/origin, matching server secrets, backend protection bypass and
approved free Redis configuration still require installation and hosted
verification. Clean dependency installation on Vercel Linux, Python packaging and
bundle size, project runtime/region/Fluid compute settings, protected routing and
a mocked hosted workflow remain unverified. Provider availability, real key
acceptance, latency and inference quality require separate live-call approval.
Existing mock/free-model artefacts and the inert Production bootstrap must stay
intact. No Production release is authorised.
