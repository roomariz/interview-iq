# Vercel frontend deployment proposal — awaiting approval

## Candidate and scope

Create a separate Next.js frontend project, proposed name `interviewiq-web-preview`,
in the personal `roomas-projects` Hobby owner. The owner and protection settings
must be verified read-only immediately before execution. This task has not created
a project, installed secrets, pushed code or deployed anything.

The 30 November local API single-step and Uvicorn logging corrections are recorded
in the source manifest for review. This frontend-only deployment proposal does
not authorise updating the existing hosted backend; publishing those backend
corrections would require a separate reviewed proposal and approval.

The candidate is the reviewed local `web/` directory plus documentation and
packaging ignore changes, recorded in [the SHA-256 source manifest](vercel-frontend-source-manifest.md).
This proposal accompanies the local candidate commit. Verify the manifest before publication; do not deploy an unspecified
future branch tip. The current branch is `feat/streamlit-vercel-backend`.

Retain the existing Python backend project, deployments, protected mocked Preview,
inert Production bootstrap, provider settings, quotas and leases. Retain the
Streamlit app as a rollback option. Do not merge main, promote Production, install
provider credentials, enable live inference or buy paid services.

## Proposed project settings

| Setting | Candidate value |
| --- | --- |
| Owner | `roomas-projects`, personal Hobby, subject to verification |
| Project | `interviewiq-web-preview` (new, availability not checked) |
| Framework | Next.js |
| Root directory | `web` for a repository deployment |
| Local source upload | Only the reviewed `web/` directory |
| Node.js | 24.x, matching local validation |
| Install | `npm ci --ignore-scripts` |
| Build | `npm run build` |
| Output | Next.js default |
| Region | `fra1` |
| Route duration | 300 seconds; backend fetch deadline 180 seconds |
| Git automatic deployment | Disabled in `web/vercel.json` |
| Access | Vercel Authentication on deployment URLs and Previews |
| Target | One protected Preview; no Production promotion |

Use [Vercel's monorepo root-directory settings](https://vercel.com/docs/monorepos)
to select the frontend. Do not replace the repository root FastAPI configuration.
Next.js [route handlers](https://nextjs.org/docs/app/getting-started/route-handlers)
keep backend credentials server-side. The handler exports its
[maximum duration](https://vercel.com/docs/functions/configuring-functions/duration).
Check plan availability and [Vercel Authentication](https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication)
before creation. If a protected Preview cannot be created on the free plan without
a Production bootstrap, stop and present that exact requirement separately.

## Preview-only server variables

| Variable | Source / purpose |
| --- | --- |
| `BACKEND_API_URL` | Existing approved mocked Preview URL below |
| `BACKEND_API_SECRET` | Existing private backend authentication value |
| `BACKEND_VISITOR_SIGNING_KEY` | Existing separate private visitor signing value |
| `VERCEL_AUTOMATION_BYPASS_SECRET` | Existing private backend protection bypass |

Backend URL:
`https://interviewiq-api-preview-28ndht991-roomas-projects.vercel.app`.

Verify that this still resolves to the permanent mocked artefact before installing
secrets. Use private environment-variable entry; never put values in source, shell
history, browser code, screenshots or reports. Verify frontend protection before
installing secrets. Do not change any existing backend variable or protection.

## Proposed bounded hosted verification

After explicit approval, publish only the exact reviewed candidate, create the
protected Preview and verify unauthenticated access is denied before an interview.
Use synthetic data for one five-question workflow: context, five questions and
five evaluations = 11 backend requests. Permit at most one additional deliberate
manual retry: 12 data-plane HTTP attempts / 12 admissions maximum. Skip the example
request during this bounded hosted check; its local mocked workflow is verified.
Do not run concurrent probes, timeout experiments or automatic retries. Respect
the existing 10/minute visitor quota and global quotas; pause between requests
when necessary. Stop on unexpected status, budget limit, backend identity drift,
protection failure, secret exposure, lease anomaly or any attempted live call.

Check visible demo labels, correct progression, consistent scores/recaps,
downloaded JSON labels, Secure/HttpOnly/SameSite cookie flags, absence of secrets
in client bundles and console, mobile layout, exit and refreshed-session clearing.
Report sanitised results and the exact deployment/source IDs; stop afterwards.

## Approval requested

Approve the exact reviewed candidate for one new protected mocked frontend Preview
under `roomas-projects`, the four Preview-only server variables, and the bounded
12-request verification above. Publication method, exact source revision and owner
access must be recorded before executing. Existing Production resources and all
live inference remain outside this proposal.
