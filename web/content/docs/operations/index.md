## Deployment topology

InterviewIQ has independently deployable Next.js frontend and FastAPI backend roots.
The browser reaches the frontend; only the server proxy holds backend credentials.
FastAPI coordinates Redis admission and the selected provider. Source configuration
selects Frankfurt (`fra1`); this is not a new verification of live placement.

![Deployment topology: Source-configured topology: independently deployable frontend and backend projects with external Redis controls and provider integration. This is not a claim about a newly deployed release.](/docs-assets/deployment-topology.svg)

Text equivalent: browser → Next.js project → protected FastAPI project → Redis and
external provider. Documentation is static content within the frontend build, with
no backend/session access. There is no new hosting service for the portal.

## Build and runtime ownership

| Root | Source settings | Responsibility |
| --- | --- | --- |
| `web/` | Next.js, npm ci / npm run build, Node 24.x, fluid functions | UI, same-origin proxy and approved static docs |
| Repository backend | FastAPI, `api.index:app`, Python 3.12, fluid function with 300-second max | Authenticated interview services and controls |
| External Redis | HTTPS REST configuration, required in production | Atomic quotas and owned work leases |
| Provider integration | Existing configured or request-selected adapter | External inference and provider-dependent processing |

Both Vercel configurations disable automatic Git deployment. Provider pricing,
retention, edge protection and actual environment values are operational facts
that cannot be inferred merely from these files.

## Operational references

- [Configuration and environment separation](/docs/operations/configuration-and-environments)
- [Source-bound releases and drift](/docs/operations/releases-and-drift)
- [Safeguards and recovery](/docs/operations/safeguards-and-recovery)
- [Troubleshooting](/docs/operations/troubleshooting)

Existing scripts implement planning, identity/runtime checks, receipts, deployment
and scoped recovery for separately approved operations. Their presence does not
authorise execution. Historical deployment evidence is distinct from current live
configuration, and no new documentation deployment is claimed.
