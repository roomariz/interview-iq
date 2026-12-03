# High-level architecture

InterviewIQ has two independently deployable applications: the Next.js frontend
in `web/` and the FastAPI backend at `api.index:app`. Python requires 3.12;
Node.js is pinned to 24.x. The browser calls the same-origin Next.js server
proxy. Backend bearer credentials and the shared visitor-signing key remain
server-side in the proxy/backend environments; neither key is sent to the browser.
The backend owns validation, provider calls, scoring, quotas and Redis leases.

## Request flow

The browser holds ephemeral interview state and sends same-origin JSON requests
to Next.js route handlers. The server proxy validates inputs and responses,
adds bearer authentication and a signed visitor identity, and calls FastAPI.
The browser holds an HttpOnly signed token; FastAPI independently verifies the
bearer secret and, when configured (required in production), the visitor signature
and expiry before applying anonymous quotas. FastAPI
validates contracts and admission before invoking question/evaluation services.
Provider results pass existing grounding, relevance, score and trust validation.

Redis stores expiring quota counters and admission leases, not CVs or answers.
The API remains stateless with respect to interview navigation. The frontend
owns question progression, answer history, summaries and JSON exports.

## Deployment

The applications deploy independently with separate Vercel project roots and
runtime manifests. Region remains Frankfurt. Automatic Git deployments remain
disabled. Existing protected mock restrictions and free-model budgets remain.
See [deployment requirements](../vercel-frontend.md).
The approval-gated PowerShell workflow pins the two existing project identities,
corrects project roots/frameworks through the supported API and stages independent
CLI contexts. Dry-run is read-only; actual Preview changes require explicit approval.

Detailed [current runtime specifications](runtime-specifications.md) identify
source contracts and implementation limits. [Preserved design specifications](specification-preservation.md)
retain the original schemas, rationale, prompts, diagrams and planned acceptance
criteria; historical diagrams depict the original design, not the current topology.
