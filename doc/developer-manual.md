# Developer manual

Production uses the separate approval-gated `scripts/release-production.ps1`.
See [minimum configuration](production-readiness-report.md) and the
[release/recovery runbook](production-release-runbook.md). Default mode is read-only.

CI pins Node 24 in both jobs because deployment-guard tests invoke Node from
backend pytest. Those tests create their ignored working-directory parent on fresh
checkouts and use isolated Git/ESM fixtures, without frontend npm dependencies.
The frontend recovery fixture removes its synthetic `.env.local` with `-Force`:
PowerShell treats dotfiles as hidden on Linux. Windows explicitly marks the fixture
hidden too, so both source variants exercise the same cleanup requirement.

Cross-project backend access uses server-only `BACKEND_PROTECTION_BYPASS_SECRET`.
Vercel's automatic `VERCEL_AUTOMATION_BYPASS_SECRET` belongs to the current project.
`scripts/recover-vercel-frontend.ps1` prepares a frontend-only manifest/approval plan,
reuses verified backend evidence and creates only the dedicated Preview variable.
It binds the committed base, allow-listed frontend patch, staged file hashes and
operator code; it never commits, pushes or redeploys the backend. See
[the recovery record](frontend-bypass-recovery.md) for commands and results.

The approved signing recovery uses `-RotateVisitorSigningKey` with a fresh reviewed
plan, DPAPI backup and operation receipts. `-SourceDirectory` must name a registered
clean worktree; the plan separately binds the operator code. See
[Preview completion results](preview-completion-results.md). No repeated deployment
is permitted after an uncertain launch; recover the recorded deployment ID.

For an interrupted backend Preview, use `-VerifyBackendOnly -ResumeBackendId`
with `scripts/deploy-vercel.ps1` and the existing state directory. This read-only
recovery path preserves the plan/receipt and bypasses all deployment/configuration
mutations. Error diagnostics expose only HTTP status and allow-listed category;
they do not print upstream messages or assume a secret mismatch. See
[the deployment guide](vercel-frontend.md) for the exact command and limits.
Resume also checks credential-update timestamps against deployment creation;
stale snapshots require a separately approved new Preview. The bounded
[diagnostic result](bearer-diagnostic-preview.md) confirms this failure mode.

InterviewIQ has two independently deployable applications: the Next.js frontend
in `web/` and the FastAPI backend at `api.index:app`. Python requires 3.12;
Node.js is pinned to 24.x. The browser calls the same-origin Next.js server
proxy, which alone holds backend authentication and visitor-signing secrets.
The backend owns validation, provider calls, scoring, quotas and Redis leases.

For deployment, use [the monorepo workflow](vercel-frontend.md). The existing
frontend project was verified to have the wrong hosted root/framework; correct
it only through the reviewed script plan and separate remote-change approval.
`scripts/deploy-vercel.ps1 -DryRun -Offline` performs local preflight; online
dry-run uses only GET requests. Apply requires a reviewed hash, clean committed
source and protected original inputs. Separate staged project links prevent the
root backend configuration from entering the frontend build. No shared provider
credentials or model environment variables are required for hosted personal keys.

## Code ownership

- `web/components/`: screens and presentation.
- `web/lib/use-interview.ts`: request lifecycle, retry and session navigation.
- `web/lib/session.ts`: adaptation and summaries.
- `web/lib/proxy.ts`: authenticated, bounded server-side HTTP boundary.
- `shared/api_contracts.py` and `web/lib/contracts.ts`: HTTP schemas.
- `api/`: FastAPI routes, errors, authentication and admission middleware.
- `interview_app_backend/`: providers, question generation and evaluation services.
- `deployment/`: isolated mock/free-model overlays with unchanged restrictions.

## Local development

```powershell
python -m venv .venv
.venv/Scripts/python.exe -m pip install -r requirements-dev.txt
$env:APP_ENV = "local"
.venv/Scripts/python.exe -m uvicorn api.index:app --host 127.0.0.1 --port 8000
```

In a second terminal, run `npm ci` and `npm run dev` inside `web/`.
Configure backend values from root `.env.example`, and server-only proxy values
from `web/.env.example` in `web/.env.local`. Use different random authentication
and signing keys, each at least 32 bytes; match each key across both applications.
Never use `NEXT_PUBLIC_` for credentials or put provider keys in `web/`.
For local memory quotas, leave the backend visitor signing key unset; the
Next.js proxy still needs its signing key. Signed anonymous backend checks
require Redis. When deploying, match signing keys across both applications
and retain the existing Redis controls.
These commands start the normal backend; submitting an interview may call the
configured provider. Use the automated mocked tests below for offline verification.

## Verification

```powershell
.venv/Scripts/python.exe scripts/check_dependency_manifests.py
.venv/Scripts/python.exe -m pip check
.venv/Scripts/python.exe -m ruff check .
.venv/Scripts/python.exe -m pytest
```

Inside `web/`: `npm run lint`, `npm run typecheck`, `npm test`,
`npm run test:e2e`, and `npm run build`. Set `PYTHON` to the absolute path
of the project Python executable for cross-language tests when necessary.
Browser checks use synthetic HTTP responses; the integration test also runs
the real FastAPI application with mocked services. External Python network
access remains blocked by `tests/conftest.py`; live tests are excluded.

## Security

No deployment, push, live inference, paid fallback or credential changes are
authorised by these instructions. Keep existing personal Hobby ownership,
protected Preview access, inert Production bootstrap, free-only verification
budgets, authentication, visitor signatures, rate limits, Redis admission and
lease controls. Both Vercel configurations disable automatic Git deployments.
The frontend proxy permits local loopback, the permanent mocked backend or an
explicitly pinned trusted HTTPS origin. Remote requests require the backend's
server-side protection-bypass secret. Vercel rejects loopback destinations.
See [deployment settings and environment values](vercel-frontend.md).

Runtime pins in `pyproject.toml` and `requirements-backend.txt` must agree.
`requirements.txt` includes the backend manifest; development adds pytest and Ruff.
PDF generation and the optional Google SDK remain backend dependencies.

`npm run typecheck` generates Next.js route types before checking TypeScript,
so a clean checkout does not depend on a previous development-server run.

## Acceptance audit update: 3 December 2026

`npm run test:e2e` builds the production frontend and runs Playwright. Its global
setup owns four loopback processes: two production Next.js servers, a synthetic
HTTP fixture and the actual FastAPI app with synthetic provider responses. It
refuses occupied ports and performs cooperative IPC/stdin shutdown. Teardown
verifies process exit and closed ports; a
failed shutdown fails verification. Parent loss and hung cleanup have regression
coverage. Test-only process helpers are excluded from frontend deployments.

Back to Setup must preserve selected settings and context; Restart must reset
them. Retries must preserve the question index, request body and answer history.
See [the acceptance audit](frontend-cleanup-acceptance.md) for verification status.

`web/e2e/fastapi.spec.ts` exercises the real proxy and FastAPI business logic.
Only provider responses and Redis transport are doubled. This does not execute
the separate opt-in real Redis tests. Python discovery supports `PYTHON`, a local
virtual environment, or the CI Python interpreter. No developer credentials are
loaded by the FastAPI browser fixture; external socket connections are blocked.

## Session provider selection

`POST /api/interview/providers` returns existing provider/model options and whether
personal keys are accepted. It uses the same server proxy/authentication boundary.
The options derive from configured Google, OpenRouter, Ollama and xAI models;
arbitrary providers, models and destinations are rejected. No integration was added.
Context/question/evaluation/example requests accept optional `provider` and `model`.
Missing selection retains the previous configured behaviour and fallback settings.
Explicit selection requires the user's own key and pins that provider/model.

The password input lives outside serialisable interview/session/report state.
The browser sends `X-Interview-Provider-Key`; Next.js validates and forwards it
to authorised FastAPI destinations, alongside existing server-owned authentication/identity.
FastAPI validates the pair/key and binds a private ContextVar for the request,
including worker/provider threads. It never mutates shared settings or writes the
key to environment variables, files or logs. Schema/grounding/deadline/quota
controls remain in force. Keys must be 1–512 printable ASCII characters without
spaces; error responses remain sanitised. Do not log request headers.

Personal selection remains available locally. Production/Vercel requires explicit
`BACKEND_ALLOW_SESSION_API_KEYS=true` on both applications and the frontend's
`BACKEND_TRUSTED_ORIGIN` matching its backend URL. In hosted opt-in mode, every
interview request requires provider/model/key, except the provider catalogue;
shared provider credentials are unnecessary. Existing restricted mock/free-model
overlays and the permanent mocked origin reject personal keys even with opt-in.
Authentication, signed identities, production Redis quotas and leases remain mandatory.
No automatic Google default/fallback change was retained. Restart the backend and
frontend to load the new contracts/UI; no credentials or deployment changes are
needed. Provider SDK, evaluation pipeline, proxy privacy, concurrency and browser
lifecycle regressions use synthetic keys and mocked provider responses only.

Runtime disclosure: context/provider-options responses include server-owned `mock_mode`. The existing installed mock overlay sets this flag; the proxy also retains mock disclosure for the approved permanent mocked destination. The UI and JSON exports use the flag rather than treating an API key or user data as proof of live inference. Ordinary provider responses omit mock notices.
