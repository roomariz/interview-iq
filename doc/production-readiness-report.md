# Production readiness — 4 December 2026

**Prepared for separate release approval; not deployed.** Current Production is
not the accepted application. Release must close the exposure below, configure
Production and pass its smoke checks. Hobby compatibility is technically confirmed;
eligibility and current Redis plan/headroom remain conditional.

## Reused verification

Accepted backend `dpl_ExwfmpBsD7b4hwP5t6g6WXDmZXA5`; accepted frontend
`dpl_AJ4HkxZGADrtDTJ5JzZXgWmY35Xj`.
[All mandatory hosted Preview gates passed](frontend-bypass-recovery.md), including
backend bypass/authentication, signed visitors, Redis quotas/leases, provider/model
selection, cookie privacy and session key lifecycle. The user separately confirms
live inference works. No new AI call was made.

Release application source: `738a54fe91ce58ad37dc0cbb9c16bd03119c662e`.
Backend application/configuration/contracts match accepted source. Eighteen frontend
runtime/configuration files match its accepted manifest. Later CI fixture repairs
do not change the application. Existing lint/typecheck/build/browser/privacy and
Redis Lua evidence is reused; no complete audit or suite was repeated.

## Current Production and unintended exposure

Read-only CLI inspection confirms existing `roomas-projects` Hobby ownership and
Frankfurt. The connector lacked scope access (403); existing CLI access worked.
No connection, credential or remote setting was changed.

| Project | Production deployment | Deployed framework | Public domain |
|---|---|---|---|
| `interviewiq-api` | `dpl_J2erfqYH4ejH1kL6Ti6qFhXhAzmi` | FastAPI | `interviewiq-api.vercel.app` |
| `interviewiq` | `dpl_F4VoBMe4X2HTngH8E6N58RV68NBG` | FastAPI (incorrect frontend) | `interviewiq-lemon.vercel.app` |

Both old builds originate from `411763fe47b4c04a342a4f253f9fd32656776fc1` on `main`.
Current frontend project settings correctly select Next.js/`web`/Node 24 for future
builds, but do not repair the deployed artefact. Both projects have **zero Production
environment variables**; all listed records are Preview-only. Both retain Standard
Protection (`all_except_custom_domains`).

Twelve unauthenticated GETs without cookies/bypass observed identical results on
both Production domains:

| Path | Result | Assessment |
|---|---|---|
| `/` | 404 JSON | No public UI currently served |
| `/api/health` | 200 JSON | Public backend liveness |
| `/docs`, `/redoc` | 200 documentation | Unintended exposure |
| `/openapi.json` | 200 schema | Unintended route/schema exposure |
| `/api/interview/providers` | 503 `configuration` | Fail-closed configuration; no successful inference established |

No workflow submission, provider call or authenticated Redis write was performed.
This does not establish credential disclosure or constitute a forensic audit.
Generated deployment URLs were inspected as metadata; HTTP results concern the
Production domains. Sanitised evidence: `.verification-local/production-readiness/`
contains `snapshot.json` and `exposure.json`. Original Preview evidence is preserved.

## Minimum Production configuration

Create Production-only records from existing DPAPI-protected inputs. Do not edit
Preview, generate credentials or retrieve write-only cloud secret values. The new
operator refuses existing Production variables instead of overwriting them.

| Application | Variables | Required values |
|---|---|---|
| Backend | `BACKEND_API_SECRET`, `BACKEND_VISITOR_SIGNING_KEY` | Existing independent strong credentials; match frontend |
| Backend | `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Existing verified HTTPS Redis service/token |
| Backend | `APP_ENV`, `BACKEND_RATE_BACKEND` | `production`, `redis` |
| Both | `BACKEND_ALLOW_SESSION_API_KEYS` | `true` |
| Backend | `BACKEND_RATE_NAMESPACE` | `interviewiq-personal-production` |
| Backend | `BACKEND_RATE_LIMIT`, `BACKEND_GLOBAL_DAILY_LIMIT` | `30`, `1000` |
| Backend | `BACKEND_VISITOR_RATE_LIMIT`, `BACKEND_VISITOR_DAILY_LIMIT` | `10`, `100` |
| Backend | `BACKEND_MAX_CONCURRENT`, `BACKEND_INGRESS_RATE_LIMIT` | `4`, `300` |
| Backend | `BACKEND_REQUEST_DEADLINE`, `LLM_TIMEOUT` | `150`, `60` seconds |
| Backend | `LLM_PROVIDER` | `open-router`; catalogue default, personal selection still required |
| Frontend | `BACKEND_API_SECRET`, `BACKEND_VISITOR_SIGNING_KEY` | Existing matching credentials |
| Frontend | `BACKEND_PROTECTION_BYPASS_SECRET` | Existing **backend** automation bypass |
| Frontend | `BACKEND_API_URL`, `BACKEND_TRUSTED_ORIGIN` | Same exact immutable staged Production backend HTTPS origin |

Seventeen backend and six frontend variables are explicitly pinned. Secret inputs
are sensitive; configuration is encrypted. No shared provider key or `NEXT_PUBLIC_*`
secret is installed. Vercel's automatic `VERCEL_AUTOMATION_BYPASS_SECRET` remains
project-scoped and untouched. No new model/integration or fallback is introduced.
Personal keys remain in tab memory/private request context; requests use the
same-origin proxy. Existing validation/privacy, bearer auth, signatures, deadlines
and fail-closed Redis controls stay intact. The namespace isolates Production
counters from Preview without changing limits; Redis capacity remains shared.

Retain backend FastAPI/root/Python 3.12, frontend Next.js/`web`/Node 24, Fluid
compute, `fra1` and backend max duration 300 seconds. Git auto-deployment stays off.

## Public access and backend security

During staging protect **both projects at `all`**, closing old documentation too.
Promote checked backend and frontend while protected; then restore only frontend
Standard Protection. Its existing Production domain becomes publicly accessible
without Vercel accounts, login cookies or bypass URLs.

Backend remains `all`, including Production and immutable URLs. The server proxy
supplies backend bypass/bearer/signed visitor headers. Bypass alone must still
receive 401 without bearer auth; bearer without a signed visitor must receive 401.
Vercel protection additionally covers health/docs/schema.
[Both scopes are available on Hobby](https://vercel.com/docs/deployment-protection).

## Release automation

`scripts/release-production.ps1` defaults to read-only plan generation/verification.
Apply requires the exact plan hash and **separate user approval**. The plan binds
source commit, operator helpers, accepted evidence, owner/domains/project settings
and original Production IDs. Drift stops before mutation. A durable operation
receipt prevents rerunning an attempted release, including uncertain launches.

Sequence: protect both projects; create backend Production variables; stage one
backend; verify controls; create frontend variables pinned to that backend; stage
one frontend; check HTML/catalogue/cookie/privacy; promote backend then frontend;
open frontend; check anonymous access/backend protection. Builds use
`--prod --skip-domain`, [supported by the CLI](https://vercel.com/docs/cli/deploy#skip-domain).

Budget: one deployment per app, four catalogue admissions, at most 38 smoke HTTP
attempts, four Redis reads, **zero inference**. No paid resource, project creation,
credential rotation, commit, push or `main` merge. Failure stops and attempts to
protect the frontend; backend remains protected. See
[the exact command and recovery runbook](production-release-runbook.md).

## Hobby compatibility and potential costs

Confirmed Hobby ownership supports existing Next.js/Python, Frankfurt, Fluid compute
and [300-second function duration](https://vercel.com/docs/functions/limitations),
above the existing 150-second application deadline.
[Hobby allowances](https://vercel.com/docs/plans/hobby): monthly 4 CPU-hours,
360 GB-hours memory, one million function invocations, one million CDN requests,
100 GB fast transfer and 10 GB origin transfer, shared across the team. Exhaustion
can suspend service until reset. Current remaining usage was unavailable from
project metadata. [Hobby terms](https://vercel.com/legal/terms) require personal or
non-commercial use; confirm eligibility before execution. No paid upgrade is proposed.

[Upstash Free](https://upstash.com/pricing/redis): 500,000 commands/month, 250 MB and
10 GB bandwidth. This database was previously verified free, but its **current
plan/headroom were not freshly verified**. Do not add a payment method or upgrade.
PAYG ($0.20/100,000 commands) is outside approval. Outage/exhaustion yields service
errors, never memory fallback. Admission/rejection/heartbeat/release use multiple
Redis commands; 1,000 admissions/day does not guarantee staying below monthly
allowances. Preview/other activity also consumes capacity.

Users pay their chosen provider according to their account/model terms. Successful
manual inference proves neither free usage nor all models' current availability.
No operator-funded provider key is installed. Anonymous/rejected traffic still
uses hosting/Redis; admission quotas are not a cash-spend cap.

## Outstanding risks and gates

- Separate approval remains outstanding. Public access/Production controls are
  accepted only after the approved smoke succeeds.
- Confirm personal/non-commercial eligibility and current Redis Free plan/headroom.
  If paid service is required, stop for a separate decision.
- Current public docs/schema remain exposed until a settings change is approved.
- Old Production bootstraps are unsafe public rollback targets. Initial recovery
  favours protected downtime; see the runbook.
- Reused credentials mean shared Preview/Production credential scope/Redis capacity.
- Anonymous cookies are not strong person identity. Fresh identities/public proxy
  traffic can exhaust global/ingress limits; backend quotas do not bound all CDN use.
- No SLA, sustained load capacity or provider billing status is asserted. Credential
  incidents require separately approved rotation/coordinated deployments.

## Additional verification

Three focused Python/PowerShell tests passed, with targeted Ruff, PowerShell
parsing and whitespace checks. Synthetic transport covers Production-only creation,
overwrite refusal, credential-free public smoke, backend docs protection,
secret-free receipts and uncertain-launch refusal. Eighteen accepted frontend
runtime files and backend equivalence were checked. No full audit, complete suite,
new frontend build or live provider test was repeated.
