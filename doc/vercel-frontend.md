# Vercel monorepo deployment

Latest frontend-only recovery: [dedicated bypass results](frontend-bypass-recovery.md).
The earlier 401/request_failed and verified backend are preserved in
[the prior record](preview-completion-results.md). Use the frontend-only recovery
workflow for this correction; keep the two-application workflow for separate approvals.

Use existing `interviewiq-api` (repository root) and `interviewiq` (`web/`) under
personal Hobby owner `roomas-projects`. This guide prepares an approval-gated
Preview workflow. Preserve existing Production deployments/bootstrap and
`interviewiq-api-preview`. No remote change, paid resource or live call is
authorised merely by reading this guide.

## Confirmed diagnosis

Read-only inspection on 3 December 2026 found frontend `interviewiq` configured
with rootDirectory=null, framework=fastapi and Node 26. Production and Preview
both contained one Python function. Its domain served FastAPI JSON at `/` and
`/api/health`. Wrong project root/framework caused the problem; Node 26 is a
secondary mismatch. There are no conflicting local rewrites. Correcting project
settings affects future builds; existing Production deployments stay untouched.
Both Production domains currently expose health and OpenAPI schemas, but interview routes fail closed
with sanitised 503 configuration errors. Their exposure needs separate review.

## Configuration ownership

| Setting | Frontend `interviewiq` | Backend `interviewiq-api` |
|---|---|---|
| Project Root Directory | `web` | Repository root (API null) |
| Framework | Next.js | FastAPI |
| Runtime | Node 24.x, package/lockfile and project API | Python 3.12, .python-version/pyproject.toml |
| Install/build | `npm ci` / `npm run build`, web/vercel.json and project API | Framework-managed root Python dependency installation |
| Output | Default Next.js handling, no override | Framework default |
| Entrypoint | App Router | tool.vercel.entrypoint = api.index:app |
| Region/Fluid | fra1 / true, web/vercel.json | fra1 / true, root vercel.json |
| Function duration | 300s, route export | 300s, root vercel.json |
| Protection | Preserve Standard Protection | Preserve Standard Protection |
| Git deployment | Disabled in web/vercel.json | Disabled in root vercel.json |

Root Directory and project nodeVersion require the project API; they are not
vercel.json properties. The root ignore/config excludes web from Python bundles.
The script creates two isolated CLI contexts from committed Git archives. Backend
keeps the repository root; frontend contains only `web/`, with project root `web`
and explicit web/vercel.json. Both CLI commands run from their context's monorepo
root, preventing doubled web paths and root backend configuration interference.
No shared .vercel link is written into the working repository.

Sources: [monorepos](https://vercel.com/docs/monorepos),
[project API](https://vercel.com/docs/rest-api/projects/update-an-existing-project),
[official schema](https://openapi.vercel.sh/vercel.json),
[FastAPI](https://vercel.com/docs/frameworks/backend/fastapi),
[Python](https://vercel.com/docs/functions/runtimes/python),
[Node versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions),
[Hobby duration limits](https://vercel.com/docs/functions/configuring-functions/duration).
Fluid compute is necessary for the 300s functions; application/proxy deadlines
remain 150s/180s. Project region defaults currently say iad1, while the inspected
actual deployments are fra1 from repository config; the script checks actual region.

## Minimum application environment matrix

All entries target **Preview only**, server-side. Never use NEXT_PUBLIC_ for
credentials. The script manages the following; users do not enter model defaults.

| Variable | Backend | Frontend | Classification/source |
|---|---|---|---|
| BACKEND_ALLOW_SESSION_API_KEYS | true | true | Mandatory explicit opt-in; script sets |
| BACKEND_API_SECRET | Same value | Same value | Mandatory security secret; preserve original or generate if absent on both |
| BACKEND_VISITOR_SIGNING_KEY | Same separate value | Same separate value | Mandatory security secret; independent random value, at least 32 bytes |
| UPSTASH_REDIS_REST_URL | Existing approved free endpoint | Absent | Mandatory private connection configuration |
| UPSTASH_REDIS_REST_TOKEN | Existing approved token | Absent | Mandatory security secret |
| BACKEND_RATE_NAMESPACE | interviewiq-personal-preview | Absent | Mandatory isolation from demonstrations; script sets |
| BACKEND_API_URL | Absent | Exact new protected backend Preview origin | Mandatory routing; script captures, no trailing slash |
| BACKEND_TRUSTED_ORIGIN | Absent | Same exact origin | Mandatory credential-destination boundary; script sets |
| BACKEND_PROTECTION_BYPASS_SECRET | Absent | Backend project's existing bypass secret | Mandatory server-only cross-project protection credential |
| VERCEL_AUTOMATION_BYPASS_SECRET | Own system value | Own system value | Managed by Vercel; never use for cross-project backend access |

No shared AI provider keys are required or allowed on this personal-key Preview.
The user selects provider/model and enters the personal API key through Setup.
Keys remain in tab memory/private request headers/request context, without
persistence, logs, URLs, reports or automatic provider switching. Existing
mock/free-model overlays keep their pinned restrictions and reject personal keys.

## Environment audit: optional defaults and removed template entries

These are actual code defaults, not new environment requirements. Existing hosted
overrides remain untouched. Their values were not read: they are write-only
Sensitive records, so exact values remain **[Unverified]** until operator review.

| Variable(s) | Classification and safe default |
|---|---|
| APP_ENV | Optional; Vercel defaults to production; local template uses local |
| BACKEND_RATE_BACKEND | Security-critical optional; production defaults to Redis and rejects memory |
| BACKEND_RATE_LIMIT | Security-critical optional; global admitted 30/minute |
| BACKEND_VISITOR_RATE_LIMIT / BACKEND_VISITOR_DAILY_LIMIT | Security-critical optional; 10/minute / 100/day |
| BACKEND_GLOBAL_DAILY_LIMIT / BACKEND_INGRESS_RATE_LIMIT | Security-critical optional; 1000/day / 300 ingress/minute |
| BACKEND_MAX_CONCURRENT | Security-critical optional; 4 distributed leases |
| BACKEND_REQUEST_DEADLINE / LLM_TIMEOUT | Optional bounded timeouts; 150s / 60s |
| LLM_PROVIDER | Optional configured-service/catalogue default open-router; UI selection pins actual requests |
| IS_FREE_MODE / MODEL_NAME | Optional configured-service defaults true / google/gemma-4-31b-it:free |
| GOOGLE_MODEL / GROK_MODEL / OLLAMA_MODEL | Optional catalogue overrides; gemini-3.5-flash-lite / grok-4.3 / gemma4:cloud |
| OLLAMA_HOST | Optional integration destination; https://ollama.com; users cannot change it through requests |
| OLLAMA_FALLBACK_TO_OPENROUTER | Optional default false; personal selection never switches provider |
| OPENROUTER_API_KEY / GOOGLE_API_KEY / XAI_API_KEY / OLLAMA_API_KEY | Obsolete for personal-key deployment; retained integrations/local configured-service support; do not install |
| DEFAULT_MODEL / TEMPERATURE | Redundant environment entries; code defaults/UI request values, not env readers |
| ALLOWED_PROVIDERS / BLOCK_DATA_COLLECTING / PRIMARY_PROVIDER / FALLBACK_PROVIDERS / QUESTION_GENERATION_PROVIDERS / QUESTION_GENERATION_FALLBACKS | Redundant template entries; code constants, not runtime env readers |
| VERCEL / VERCEL_ENV | Platform-controlled, never manually override |
| PORT / NODE_ENV / NEXT_TELEMETRY_DISABLED | Framework/tool-controlled; not application credential/config requirements |
| PYTHON / TEST_REDIS_PORT / LIVE_VERIFICATION_REDIS_PORT | Optional local verification only; never needed on Vercel |
| LIVE_VERIFICATION_RUN_ID and deployment overlay inputs | Existing bounded free-model artefact only; not this workflow |

No runtime integration or provider/model catalogue behaviour was changed. The
root .env.example now separates local security settings from commented optional
provider defaults and removes misleading constants and placeholder shared keys.

## Local development

Use PowerShell 7 from the repository root. Start the backend and frontend in
separate terminals; keys/secrets must stay out of command history and Git.

```powershell
.venv/Scripts/python.exe -m uvicorn api.index:app --host 127.0.0.1 --port 8000
# Second terminal:
Set-Location web
npm run dev
```

Configure private local files from `.env.example` and `web/.env.example` as in
[the developer manual](developer-manual.md). Local memory quotas need no backend
visitor key; signed hosted quotas always require Redis. Use mocks for testing.

## Automated Preview workflow

Requires PowerShell 7, Git, Node 24 and an authenticated Vercel CLI. Install/login
only when needed (`npm install --global vercel`, `vercel login`). These are manual
setup commands; the script does not install dependencies or alter authentication.
If CLI is cached/off PATH, pass `-VercelCliPath` with its installed `dist/vc.js`.
Project identities are pinned in scripts/vercel/projects.json; no projects are created.

```powershell
# Local checks only, no CLI invocation or network:
pwsh -File scripts/deploy-vercel.ps1 -DryRun -Offline
# Read-only hosted preflight; inspect the emitted plan and hash:
pwsh -File scripts/deploy-vercel.ps1 -DryRun
# Secure local input preparation; still no remote changes:
pwsh -File scripts/deploy-vercel.ps1 -PrepareSecrets
```

Inputs are stored as Windows DPAPI SecureStrings in ignored
`.verification-local/vercel/secrets.clixml`, bound to this Windows user/machine.
Supply originals for existing backend auth/signing values, the approved Redis
URL/token, and both projects' existing protection bypass secrets. The frontend's
own bypass input is used only for verification, never installed in the backend.
Legacy DPAPI inputs labelled the backend token `VERCEL_AUTOMATION_BYPASS_SECRET`;
the loader maps that label without rewriting inputs. New inputs use the dedicated name.
Vercel [Secrets are write-only](https://vercel.com/docs/environment-variables/sensitive-environment-variables).
They cannot be recovered automatically; if originals are unavailable, stop for
separately approved rotation. Existing remote secret records are never overwritten.
Only wholly absent auth/signing keys may be independently generated by the script.
Do not paste personal AI keys into these deployment inputs.

After an explicit local commit by the user, repeat online preflight/secret setup
against the exact clean revision to approve. The script never commits or pushes.
Approval must cover listed project settings, Preview variable additions/updates,
the isolated namespace and two backend-first Preview deployments. Project settings
are global for future builds; existing Production deployments/aliases stay intact.

The single eventual approved deployment command, with the reviewed emitted hash:

```powershell
pwsh -File scripts/deploy-vercel.ps1 -Apply -ApprovedPlanHash <64-character-reviewed-hash>
```

Use the same -VercelCliPath/-StateDirectory/-SecretsFile options as preflight
when overriding defaults. CLI/API data uses argument arrays and stdin JSON;
secrets never enter argv or temporary plaintext files. Raw CLI errors are withheld.
The plan identifies affected settings and variable names without secret values.
Offline plans cannot authorise Apply; wrong hashes/source changes/drift fail closed.
Post-checks cover backend health/bearer rejection, one authenticated backend
catalogue, frontend HTML, one proxy catalogue, private output and secure cookies.
They admit at most two catalogue requests per run; no question/evaluation/provider
inference or full interview workflow is executed. No bypass cookie is installed.

## Recovery, troubleshooting and remaining gates

For diagnosis without any environment writes, project changes or deployments:

```powershell
pwsh -File scripts/deploy-vercel.ps1 -VerifyBackendOnly -ResumeBackendId dpl_AM2Jy8Y9hpkHhoCBqk5PAkaQjaTK
```

This mode validates the original plan/receipt and existing deployment metadata,
checks unchanged Production identities/protection and reuses protected inputs.
It never calls Apply, Publish-Preview or variable synchronisation, and does not
rewrite the plan/receipt. Local diagnostic edits need no new deployment approval.
HTTP failures report only a numeric status and allow-listed category. For example,
401/unauthorised precedes visitor validation and Redis; 401/visitor_identity is a
signing rejection, while 503/rate_service identifies the Redis-control boundary.
Resume now rejects a backend whose credential update timestamps postdate its
creation. Existing deployment environments are immutable snapshots. See
[the confirmed bearer investigation](bearer-diagnostic-preview.md) for the actual
timeline, diagnostic deployment and separate signing-key approval gate.
Do not infer which write-only secret is wrong from a generic 401 alone. See the
[recovery evidence](vercel-preparation-verification.md) for confirmed findings and limits.

Keep plan.json, receipt.json and protected inputs private. Re-running the same
approved plan reuses verified deployment IDs and skips completed variable writes.
An interrupted/uncertain launch never automatically deploys again: inspect the
existing deployment with the CLI, then pass -ResumeBackendId dpl_... or
-ResumeFrontendId dpl_.... IDs must match project/owner/Preview/run metadata.
Do not blindly delete receipts or retry with a new state directory after uncertainty.
A new source revision needs a fresh reviewed plan and StateDirectory under
`.verification-local/`. The script never rolls back, promotes, deletes or changes
Production targets. For rollback, retain the previous Preview URL and obtain a
separate scoped approval before changing any aliases/configuration.

- JSON at `/`: inspect project Root Directory/framework and runtime, not only build status.
- 401/403: check original auth/signing/bypass inputs and Preview protection; never disable it.
- 503: check Redis credentials/availability and existing production-control overrides.
- Wrong project/root: stop; do not relink the shared working directory or create projects.
- **[Blocked]** Apply requires explicit approval, a clean committed revision and original
  protected inputs; this task has not installed or changed any secrets/settings.
- **[Unverified]** Clean Vercel Linux dependency installation, Python bundle size,
  post-correction hosted runtime/routing/cookies and actual Redis quotas/lease recovery
  require the approved hosted checks. Local production build is not hosted validation.
- **[Unverified]** Real provider/model/key availability, latency and quality need separate
  live-call approval. No paid resources or chargeable checks are permitted.
- Production domains are public under Standard Protection, including OpenAPI schemas.
  Current interview routes fail closed; obtain separate approval to restrict or retire
  unintended public endpoints, or for any Production release.

Measured results and preserved historical evidence: [verification record](vercel-preparation-verification.md).
