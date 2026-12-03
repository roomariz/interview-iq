# Independent Vercel applications

InterviewIQ has two independently deployable applications: the Next.js frontend
in `web/` and the FastAPI backend at `api.index:app`. Python requires 3.12;
Node.js requires 22 or newer. The browser calls the same-origin Next.js server
proxy, which alone holds backend authentication and visitor-signing secrets.
The backend owns validation, provider calls, scoring, quotas and Redis leases.

| Application | Project root | Framework | Runtime | Entrypoint |
|---|---|---|---|---|
| Backend | repository root | FastAPI | Python 3.12 | `api.index:app` |
| Frontend | `web/` | Next.js | Node.js 22+ | Next.js app router |

The root `.vercelignore` excludes `web/`; `web/.vercelignore` excludes frontend
tests and local output. Each root has its own `vercel.json`, Frankfurt region
and automatic Git deployments disabled. The backend dependency manifest is
independent of npm; the frontend uses its committed npm lockfile.

No deployment, push, live inference, paid fallback or credential changes are
authorised by these instructions. Keep existing personal Hobby ownership,
protected Preview access, inert Production bootstrap, free-only verification
budgets, authentication, visitor signatures, rate limits, Redis admission and
lease controls. Both Vercel configurations disable automatic Git deployments.
The frontend proxy permits loopback or the already approved protected mocked
backend only, and requires a server-side protection-bypass header remotely.
Do not widen that allowlist or publish a live frontend without separate approval.

## Review before any approved deployment

Confirm the intended personal Hobby owner and existing project. Preserve Preview
protection and the inert Production bootstrap. Install server-only proxy secrets
only in the approved environment. Review the exact source revision and mock
artifact manifest; package scripts intentionally read Git revisions, not an
uncommitted working tree. No cleanup result authorises upload or deployment.

Local production builds validate packaging, not hosted protection or remote
credentials. The existing mock-only remote allowlist remains unchanged.
