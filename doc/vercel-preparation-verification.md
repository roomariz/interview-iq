# Vercel preparation verification — 3 December 2026

Completed protected frontend recovery: [frontend bypass results](frontend-bypass-recovery.md).

The subsequent one-deployment investigation establishes the stale bearer-secret
snapshot and separate signing gate: [confirmed diagnostic results](bearer-diagnostic-preview.md).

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

## Monorepo automation follow-up — 3 December 2026

Baseline: clean working tree at `411763f`; previous application results above are
retained. Read-only hosted inspection used cached Vercel CLI 66.5.0 through Node
after connector team access failed (403; recovery returned 404). Initial sandbox
DNS access failed; approved read-only network execution succeeded. No remote
mutation or secret-value retrieval occurred. Metadata snapshots are retained in
ignored `.verification-local/monorepo-*-readonly.json`.

| Command/check | Exit | Finding |
|---|---|---|
| `git status --short`, `git log -5 --oneline` | 0 | Clean; previous preparation committed |
| `vercel --version` | 0 | Cached CLI 66.5.0 available; absent from PATH |
| `vercel api /v9/projects/{name} --method GET` for both projects | 0 | Frontend root null, FastAPI, Node 26; backend root null/FastAPI |
| `vercel api /v10/projects/{id}/env --method GET` (metadata only) | 0 | Frontend has only Preview BACKEND_API_URL; backend has 17 Preview records; no Production records |
| `vercel api /v13/deployments/{id} --method GET` for three existing deployments | 0 | Frontend Production/Preview both Python; all inspected deployments fra1 |
| `vercel api /v2/teams/{id} --method GET` | 0 | Correct personal team, Hobby |
| GET `/`, `/api/health`, `/api/interview/providers` on both supplied Production domains | 0 | 404 JSON, 200 health, sanitised 503 respectively |
| GET `/openapi.json` on both supplied Production domains | 0 | Both schemas publicly reachable (200); no credentials or user data retrieved |

Confirmed cause: frontend project selected the repository root and FastAPI, so
the root backend configuration was deployed instead of `web/`. Node 26 is a
secondary mismatch, not the cause of serving Python. No local rewrites conflict.
Project defaults list iad1, but actual deployments are fra1 from repository config.
Standard Protection is configured; the supplied Production domains are publicly
reachable. Interview requests fail closed without Production configuration.
Recommend separately approved access controls or retirement of unintended
Production endpoints, including public schema exposure; leave those
deployments, aliases, protection and bootstrap unchanged in this task.

Official schema confirms `fluid`, framework, regions, commands and function
duration belong in vercel.json; rootDirectory/nodeVersion belong in the project
API/package manifest. Secret values are write-only, so existing sensitive values
cannot be synchronised by reading them back. The script must use original secure
operator input and preserve existing secret records.

## Follow-up implementation and measured verification

Changes: root/web vercel.json now explicitly enable Fluid compute; web pins
install/build commands. Python deployment excludes scripts from upload/bundling.
The root environment example removes redundant constants/shared-key placeholders
and comments optional provider defaults. No application provider, model, scoring,
quota, lease or personal-key handling logic changed.

Added `scripts/deploy-vercel.ps1`, helpers under `scripts/vercel/` and focused
PowerShell/pytest checks. The workflow pins audited existing project IDs, uses
GET-only preflight, approval hashes, separate committed-source archives/project
links, repository locking, staged-source hashes and Preview-only API operations.
Write-only existing secrets are preserved; original protected operator inputs
are needed for missing frontend copies. Windows DPAPI protects local inputs.
Interrupted launches require an identified matching deployment before resuming;
completed receipts prevent duplicate deployments. No project creation, paid
feature activation, Production deploy/promotion, shared provider keys or old
`interviewiq-api-preview` mutation exists in this workflow.

| Command/check | Exit | Result |
|---|---|---|
| `pwsh -File scripts/deploy-vercel.ps1 -DryRun -Offline -VercelCliPath <cached-vc.js>` | 0 | Local plan; no CLI execution/network/mutation; hostedVerified=false |
| `pwsh -File scripts/deploy-vercel.ps1 -DryRun -VercelCliPath <cached-vc.js> -StateDirectory <ignored-online-state>` | 0 | Real GET-only preflight; exact five frontend setting corrections and Preview variable plan |
| PowerShell parser over main/helpers | 0 | Syntax passed |
| `python -m pytest tests/test_vercel_deployment_script.py -q --tb=short` | 0 | 6 passed; synthetic CLI/HTTP/DPAPI/context/recovery/idempotency/approval tests |
| Targeted hosted/provider/runtime/identity/admission pytest modules | 0 | 56 passed; two existing deprecation warnings |
| `npm run lint`, `npm run typecheck`, `npm run build` in web | 0 | Passed; HTML page plus dynamic API proxy built |
| `python -m ruff check .` | 0 | Passed |
| Manifest consistency and `python -m pip check` | 0 | Passed |
| Socket-blocked `api.index:app` import and health route check | 0 | Passed; no network/provider call |
| Official downloaded schema with existing Ajv dependency | 0 | Both configurations passed; invented rootDirectory property rejected |

The official schema currently declares draft-04 while including numeric
exclusiveMinimum keywords in unused experimental trigger definitions. Its
metaschema self-check failed with installed Ajv 6. Configuration validation then
passed against the unchanged schema with only schema self-validation disabled;
actual input validation and additional-property assertions remained enabled.
No schema/dependency or application assertion was altered to obtain a pass.

During script development, the first online dry-run found omitted optional
gitBranch metadata under strict PowerShell; indexed optional access fixed it.
Read-only inspection also confirmed deployment ownership is ownerId, not teamId;
the recovery guard and mock deployment tests now enforce the actual API field.
A new staged-source integrity check initially counted its own local link files;
the corrected path boundary excludes only .vercel metadata and rejects added or
modified application files. The focused tests passed after these corrections.
Windows .cmd initially split a diagnostic API query at an ampersand; direct Node
execution with ProcessStartInfo.ArgumentList preserves it, with regression coverage.
Raw local outputs remain ignored in `.verification-local/vercel-*.txt`; prior
verification logs above are preserved. No unrelated full suite/browser rerun was
needed: accepted 607/30/22 baseline results remain separate from this follow-up.

**[Blocked]** Apply still requires separate explicit remote-change/deployment
approval, a user-created clean commit, and original auth/signing/Redis/bypass
inputs. Current local plans must be regenerated for the exact revision to deploy.
Existing optional hosted Sensitive values were not retrieved and remain
**[Unverified]**; the script preserves them and fails closed on invalid runtime
configuration. Real Linux packaging, corrected protected hosted routing/cookies,
actual Redis quotas/leases and model availability remain hosted release gates.
The Apply path was verified with synthetic transports, not executed remotely.

## Interrupted backend Preview recovery — 4 December 2026

The operator subsequently corrected frontend settings and launched the existing
backend Preview. This recovery task made no project/environment writes, secret
changes, deployments, Production changes or inference requests. Earlier successful
configuration changes and all original deployment evidence remain preserved.

Receipt `.verification-local/vercel/receipt.json` identifies backend
`dpl_AM2Jy8Y9hpkHhoCBqk5PAkaQjaTK`, pending=false, with approval/run hash
`992fbd3f8e4e92b65a3ad087c13fe5a699d7631b3968b7c0dc7ee2229f9f5d18`.
Read-only deployment metadata confirms the expected backend project/owner,
READY Preview, FastAPI, fra1 and matching run/role metadata. Its hostname prefix
does not establish project ownership; the actual project ID matches the receipt.

| Recovery evidence/check | Exit/result |
|---|---|
| GET existing deployment and relevant environment metadata | 0; correct project/scope, auth/signing declared, Preview-only/no branch overrides |
| One PowerShell authenticated catalogue request | HTTP 401, error.code=unauthorised |
| Two httpx requests using the same protected values with lower/title-case headers | Both HTTP 401, unauthorised |
| Existing deployment runtime logs through scoped CLI | 0; request_complete events with status_code=401 |
| Backend-only recovery command below | Exit 1; existing identity recovered, health/rejection checks pass, catalogue 401/unauthorised |
| Deployment-script pytest module | 10 passed; includes safe diagnostics, read-only recovery, state preservation and mode guards |
| Hosted security/identity pytest modules | 12 passed; two existing dependency warnings |
| Targeted Ruff / git diff --check / changed-file lengths | Passed |
| Original receipt, plan and DPAPI input hashes before/after recovery | Byte-for-byte unchanged |

The connector logs API returned 403. CLI fallback first rejected a 1h window as
outside retention; the narrowed 15m window returned runtime events. Only safe
event classifications were retained, without raw sensitive log content.
Ignored evidence files are `.verification-local/backend-recovery-*.json` and
`backend-recovery-*.txt`. No headers, tokens or response messages were printed.

Confirmed failure boundary: `api/security.py` returns unauthorised when the
received bearer bytes do not equal its configured expected value. This precedes
visitor validation, ingress Redis throttling and admission. Backend configuration
validation has already passed. The catalogue did not reach signing, Redis or a
provider, so no signing/Redis defect is demonstrated by this failure.

**[Unverified]** The exact cause of the bearer disagreement is not observable in
the private logs: they intentionally contain no headers or secret values. Hosted
Sensitive values are write-only. Protected auth input matches the local backend
configuration, but that does not prove equality with the deployed value. Matching
results across clients provide no evidence for a PowerShell-only defect; they do
not independently prove which hosted/input value is wrong or rule out ingress
header handling. No authentication/security change was justified locally.

Confirmed local diagnostic defects were corrected: the old exception discarded
status/category and suggested a secret mismatch without evidence. It now emits
only an HTTP number and fixed allow-listed category, including safe fallbacks for
malformed/oversized/non-JSON output. Added VerifyBackendOnly mode verifies the
original plan/receipt and reuses the existing deployment without calling variable
synchronisation, project mutation, secret generation or Publish-Preview. Tests
block all such calls and preserve both successful and failed recovery evidence.

Exact safe recovery command (already executed; currently exits 1 at catalogue):

```powershell
pwsh -File scripts/deploy-vercel.ps1 -VerifyBackendOnly -ResumeBackendId dpl_AM2Jy8Y9hpkHhoCBqk5PAkaQjaTK
```

**[Blocked]** Existing deployment identity is resumable; authenticated catalogue
verification remains blocked. Reconcile the original backend Preview bearer
credential from its trusted operator source with the existing protected input.
Do not regenerate it, change environment variables or rerun Apply blindly. If
the original cannot be verified, further credential/configuration/instrumentation
changes or a replacement deployment require separate explicit approval. Visitor
signing and real Redis readiness remain unverified until authentication succeeds.

Follow-up: the operator entered the original credential through a masked prompt,
compared it in memory and reported `Matches saved bearer input: True`; the request
still returned 401/unauthorised. This rules out a difference between the entered
original and saved input, not a difference in the deployed expected value or
ingress behaviour. Do not ask the operator to replace the saved file on this evidence.
Read-only metadata confirms exactly one matching Preview record, no custom
environment assignment, type=sensitive/visibility=secret, decrypted=false and no
comparison fingerprint. No value was printed or persisted. Published runtime
0.26.0 was inspected without installation; this did not establish a header defect
in the existing deployment, whose runtime version was not identified in available
build records. No additional application requests or remote writes were made.
