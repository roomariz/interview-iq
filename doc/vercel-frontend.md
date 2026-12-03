# Vercel deployment preparation

Two projects retain the current directory structure. This is local preparation,
not deployment approval. Preserve existing protected mock/free-model artefacts
and the inert Production bootstrap. Use the personal `roomas-projects` Hobby
owner; no paid resources, credential changes or live calls are authorised.

## Project settings

| Setting | Frontend | Backend |
|---|---|---|
| Root Directory | `web` | Repository root (leave root override empty) |
| Framework Preset | Next.js | FastAPI |
| Runtime | Node.js `24.x`, pinned in package.json | Python `3.12`, pinned in manifests/.python-version |
| Install Command | `npm ci` | Automatic Python installation from root manifests |
| Build Command | `npm run build` | Framework default; no custom command |
| Output Directory | Default; no override | Default; no override |
| Entrypoint | App Router | `api.index:app` via tool.vercel in pyproject.toml |
| Region | Frankfurt `fra1` | Frankfurt `fra1` |
| Fluid compute | Enabled | Enabled |
| Maximum duration | 300 seconds, route export | 300 seconds, root vercel.json |
| Protection | Retain protected Preview | Retain protected Preview |
| Automatic Git deployments | Disabled by web/vercel.json | Disabled by root vercel.json |

The root `.vercelignore` and function exclusions keep `web/` out of the Python
bundle. The frontend needs no files outside its root. Do not relocate either
application or add a root package.json. The browser calls only same-origin
`/api/interview/*`; the Next.js server authenticates calls to FastAPI.

Settings follow official [FastAPI guidance](https://vercel.com/docs/frameworks/backend/fastapi),
[Python runtime guidance](https://vercel.com/docs/functions/runtimes/python),
[Node version rules](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions)
and [duration limits](https://vercel.com/docs/functions/configuring-functions/duration).
The 150-second application deadline and 180-second proxy timeout fit within
300-second functions. Older Hobby functions without Fluid compute do not.

## Frontend environment

Set these in the frontend project's **Preview** environment, server-side only.
Replace placeholders. Never use `NEXT_PUBLIC_*` for these settings or credentials.
The URL and trusted origin must match exactly, with no trailing slash.

```dotenv
BACKEND_API_URL=https://<approved-personal-key-backend>.vercel.app
BACKEND_TRUSTED_ORIGIN=https://<approved-personal-key-backend>.vercel.app
BACKEND_ALLOW_SESSION_API_KEYS=true
BACKEND_API_SECRET=<random-auth-secret-at-least-32-bytes>
BACKEND_VISITOR_SIGNING_KEY=<different-random-signing-key-at-least-32-bytes>
VERCEL_AUTOMATION_BYPASS_SECRET=<backend-project-protection-bypass-secret>
```

The bypass secret belongs to the **backend** project and must authorise the
pinned deployment. The proxy sends it as a private header, without a browser
bypass cookie. Keep protection enabled. Redirects fail closed. Only the exact
server-configured trusted HTTPS origin is accepted; users cannot choose it.
On Vercel, an unset backend URL or loopback URL fails closed.

The permanent mocked origin still works with its existing bypass secret without
the new settings, but always rejects personal keys, even with opt-in. Do not add
personal-key settings to the existing demonstration projects.

## Backend environment

Set these in the personal-key backend project's **Preview** environment.
Authentication/signing values must match the frontend. Redis must be the approved
existing free service, ideally in Frankfurt; preserve demonstration credentials
and namespaces. Use a dedicated namespace shared by this application's instances.

```dotenv
APP_ENV=production
BACKEND_ALLOW_SESSION_API_KEYS=true
BACKEND_API_SECRET=<same-auth-secret-as-frontend>
BACKEND_VISITOR_SIGNING_KEY=<same-signing-key-as-frontend>
BACKEND_RATE_BACKEND=redis
BACKEND_RATE_NAMESPACE=interviewiq-personal-preview
UPSTASH_REDIS_REST_URL=https://<approved-existing-redis-endpoint>
UPSTASH_REDIS_REST_TOKEN=<approved-existing-redis-token>
BACKEND_RATE_LIMIT=30
BACKEND_VISITOR_RATE_LIMIT=10
BACKEND_VISITOR_DAILY_LIMIT=100
BACKEND_GLOBAL_DAILY_LIMIT=1000
BACKEND_INGRESS_RATE_LIMIT=300
BACKEND_MAX_CONCURRENT=4
BACKEND_REQUEST_DEADLINE=150
LLM_TIMEOUT=60
LLM_PROVIDER=open-router
IS_FREE_MODE=true
MODEL_NAME=google/gemma-4-31b-it:free
GOOGLE_MODEL=gemini-3.5-flash-lite
GROK_MODEL=grok-4.3
OLLAMA_MODEL=gemma4:cloud
OLLAMA_HOST=https://ollama.com
OLLAMA_FALLBACK_TO_OPENROUTER=false
```

`VERCEL` and `VERCEL_ENV` are platform-provided; do not override them.
No CORS origins, database, frontend Redis values or shared provider keys are
required. Leave `OPENROUTER_API_KEY`, `GOOGLE_API_KEY`, `XAI_API_KEY` and
`OLLAMA_API_KEY` unset on this personal-key backend. Never copy root `.env`
credentials into a deployment. Historical template entries such as
`ALLOWED_PROVIDERS` are code constants, not environment overrides.

Hosted opt-in requires provider/model/key together on each interview request,
except the authenticated provider catalogue. Its `api_key_required=true` flag
makes Setup require a provider choice and password input. Keys travel only via
private headers and request-local context; they are never saved in environment
variables, cookies, Redis or reports. Existing provider/model catalogue validation
and explicit-selection fallback restrictions remain intact. Model names above
are existing integrations, not evidence of availability or pricing. User accounts
govern provider billing; this preparation authorises no inference.

Without opt-in, production retains configured-service credential checks and
rejects personal keys. Installed mock and bounded free-model overlays always
disable personal selection regardless of opt-in, preserving pinned models,
budgets and transport restrictions. Keep their environments unchanged.

## Verification and release gates

Use the mocked tests and commands in [the developer manual](developer-manual.md).
See [local verification results](vercel-preparation-verification.md) for measured
passes, skipped checks and the Windows test-process Git workaround.
A local Next.js production build does not package a hosted Python function or
validate Vercel credentials. Before a separately approved deployment, resolve:

1. Approve the personal-key project pair and exact protected backend origin;
   existing restricted artefacts cannot accept personal-key requests.
2. Configure matching private auth/signing values, backend protection bypass,
   Redis credentials and opt-ins in the correct Preview environments.
3. Verify approved free Redis connectivity, atomic quotas, lease lifecycle and
   failure handling against actual deployment instances. Mocked tests do not
   establish hosted Redis readiness.
4. Verify clean dependency installation and backend packaging on Vercel Linux,
   Python bundle size and framework detection; confirm Node 24, Python 3.12,
   Frankfurt, Fluid compute and 300-second limits in both project settings.
5. Verify protected proxy-to-backend requests, private headers, signed cookies,
   error privacy and a mocked hosted workflow under a separately approved budget.
6. Provider/model availability, user-key acceptance, latency and inference quality
   remain unverified. Any live check requires separate authorisation.

Production release remains unauthorised. Automatic Git deployments stay disabled;
this preparation does not commit, push, upload, create resources or deploy.
