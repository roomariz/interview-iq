# Developer manual

InterviewIQ has two independently deployable applications: the Next.js frontend
in `web/` and the FastAPI backend at `api.index:app`. Python requires 3.12;
Node.js requires 22 or newer. The browser calls the same-origin Next.js server
proxy, which alone holds backend authentication and visitor-signing secrets.
The backend owns validation, provider calls, scoring, quotas and Redis leases.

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
The frontend proxy permits loopback or the already approved protected mocked
backend only, and requires a server-side protection-bypass header remotely.
Do not widen that allowlist or publish a live frontend without separate approval.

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
