# InterviewIQ

InterviewIQ has two independently deployable applications: the Next.js frontend
in `web/` and the FastAPI backend at `api.index:app`. Python requires 3.12;
Node.js requires 24.x, matching web/package.json and CI. The browser calls the same-origin Next.js server
proxy, which alone holds backend authentication and visitor-signing secrets.
The backend owns validation, provider calls, scoring, quotas and Redis leases.

## Features

Interview setup, CV/JD context, adaptive questions, validated answers, structured
feedback, follow-up probes, sample answers, session summaries and JSON downloads
are implemented in the Next.js application. Sessions stay in browser memory;
refresh and exit clear them. Mock demonstrations are labelled as illustrative.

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

## Deployment boundaries

No deployment, push, live inference, paid fallback or credential changes are
authorised by these instructions. Keep existing personal Hobby ownership,
protected Preview access, inert Production bootstrap, free-only verification
budgets, authentication, visitor signatures, rate limits, Redis admission and
lease controls. Both Vercel configurations disable automatic Git deployments.
The frontend proxy permits local loopback, the existing restricted mocked backend,
or an explicitly pinned trusted HTTPS origin. Remote forwarding requires a
server-side protection-bypass header; personal-key forwarding requires explicit
opt-in. Do not change hosted configuration without separate approval.

Use the repository root for the FastAPI Vercel project and `web/` as the
Next.js project root. See [deployment instructions](doc/vercel-frontend.md),
[developer manual](doc/developer-manual.md) and [cleanup report](doc/frontend-cleanup-report.md).

## Current documentation

Use the local `/docs` portal for source-reviewed user and developer guides.
Canonical content lives in `web/content/docs/`; historical designs remain in `doc/`.
The summary supports browser Print / Save as PDF as well as JSON downloads;
there is no dedicated generated PDF-report endpoint.
