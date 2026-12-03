# Backend deployment requirements

InterviewIQ has two independently deployable applications: the Next.js frontend
in `web/` and the FastAPI backend at `api.index:app`. Python requires 3.12;
Node.js requires 22 or newer. The browser calls the same-origin Next.js server
proxy, which alone holds backend authentication and visitor-signing secrets.
The backend owns validation, provider calls, scoring, quotas and Redis leases.

No deployment, push, live inference, paid fallback or credential changes are
authorised by these instructions. Keep existing personal Hobby ownership,
protected Preview access, inert Production bootstrap, free-only verification
budgets, authentication, visitor signatures, rate limits, Redis admission and
lease controls. Both Vercel configurations disable automatic Git deployments.
The frontend proxy permits loopback or the already approved protected mocked
backend only, and requires a server-side protection-bypass header remotely.
Do not widen that allowlist or publish a live frontend without separate approval.

## Vercel project

Root directory: repository root. Framework: FastAPI. Entrypoint:
`api.index:app` in `pyproject.toml`. Python 3.12, region Frankfurt (`fra1`).
Function duration remains 300 seconds. The frontend, tests, documentation,
credentials and local environments are excluded from backend uploads/bundles.

Configure backend secrets and limits using `.env.example` and
`deployment/vercel-preview.env.example`. Production must use Redis and valid
visitor signatures; memory admission is restricted to local/test environments.
Keep the existing per-visitor/global quotas, expiring leases, ingress limits,
request deadlines and private logs. Mock/free-model packaging remains isolated
and refuses Production or real provider credentials where previously required.

Local installation is necessary but does not prove cloud build or protection
settings. Remote verification and any new protected deployment need approval.
