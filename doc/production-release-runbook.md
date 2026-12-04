# Production release and recovery

Prepared only. Read [the readiness report](production-readiness-report.md).
Separate approval must cover the exact plan before execution.

## Read-only preparation

From repository root, PowerShell 7/Node 24 and existing CLI login:

```powershell
pwsh -NoProfile -File scripts/release-production.ps1 -StateDirectory .verification-local/production-release-reviewed
```

Plan: `.verification-local/production-release-reviewed/plan.json`. Default mode
makes metadata GETs only; an existing matching plan is verified without overwriting
it. Existing encrypted inputs stay at `.verification-local/vercel/secrets.clixml`.
Do not print/export them, pull cloud secrets, generate keys or change credentials.

## Exact execution after separate approval

Reviewed plan hash:
`dcfefa4860ba21f7b4bbb4246a5f8e97ba2e17d58f83ee507b72d5cd6e7fdd8e`.

After explicit approval and confirmation of Hobby eligibility/Redis Free headroom:

```powershell
pwsh -NoProfile -File scripts/release-production.ps1 `
  -StateDirectory .verification-local/production-release-reviewed `
  -Apply -ApprovedPlanHash dcfefa4860ba21f7b4bbb4246a5f8e97ba2e17d58f83ee507b72d5cd6e7fdd8e
```

Approval covers closing both exposed bootstraps, temporary frontend downtime during
staging, 23 Production-only variables from existing credentials, one backend/one
frontend Production build, their promotions, anonymous/catalogue smoke and the
failure action that protects the frontend. No inference, paid service, commit,
push, `main` merge or credential rotation is covered.

Applications come from `git archive HEAD`; operator helpers are separately hashed.
Drift or an existing operation receipt blocks execution. Underlying staging commands
run in isolated archives with explicit owner/project links:

```powershell
vercel deploy --prod --skip-domain --scope roomas-projects --yes
```

Do not run the generic command in an arbitrary directory. The wrapper sets child
`VERCEL_ORG_ID`/`VERCEL_PROJECT_ID`, selects each config/root and saves run/role
metadata before resolving the ID. Frontend pins the immutable new backend URL.
Promotion uses `vercel promote <recorded-id> --scope roomas-projects --yes` per
explicit project. Do not substitute direct promotion of the accepted Preview.

## Bounded Production acceptance

Check bypass-only bearer rejection, bearer-only visitor rejection and signed
catalogue success. Four Redis reads confirm fresh Production visitor minute/day
counters, minute expiry and zero remaining leases. Reuse accepted Lua quota,
concurrency/outage behaviour. Staged HTML/catalogue/privacy and Secure/HttpOnly/
SameSite=Strict cookie checks must pass.

After promotion, `https://interviewiq-lemon.vercel.app` must serve InterviewIQ HTML
and same-origin catalogue without Vercel cookies/account/bypass headers. Frontend
`/docs`, `/redoc`, `/openapi.json`, `/api/health` must return 404. Backend domain and
immutable URL must reject anonymous health/docs/schema at Vercel protection.
Generated frontend deployment URLs retain Standard Protection. No custom domain
purchase, new interview or provider call is needed.

## Failure or uncertain operation

1. Stop at the first mandatory failure. The operator attempts frontend `all`,
   retains backend `all` and saves a sanitised receipt. This may leave public
   service unavailable. If that protection write fails, inspect actual settings
   promptly; the receipt records uncertainty.
2. Never rerun Apply, delete the receipt or create another directory to evade the
   deployment budget. Inspect operation, IDs, created variable names and passed
   gates in `receipt.json`. Uncertainty does not establish failure.
3. GET-only lookup with `interviewiqRun=<plan-hash>`/`interviewiqRole` metadata can
   recover a missing ID. Confirm owner/project, Production target, READY state,
   region and timestamp before accepting it.
4. Preserve all receipts/evidence and encrypted inputs. Do not rotate credentials
   or overwrite variables to resolve uncertainty.
5. Prepare a narrow recovery plan against completed operations. Further deployment,
   settings or credential changes need approval. Never replay creation/promotion/
   inference automatically.

Read-only CLI examples:

```powershell
vercel inspect <recorded-deployment-id> --scope roomas-projects
vercel api '/v9/projects/prj_dqIeatR9h5QgnM2qxNdQn1aE2GU5?teamId=team_zoD1onU2GTJgvvZfKmwLnP0d' --method GET
```

Do not publish raw project/env output or secret-bearing traces. The operator prints
sanitised outcomes and keeps evidence under ignored local state.

## Rollback

| Role | Previous Production ID | Safe public rollback? |
|---|---|---|
| Frontend | `dpl_F4VoBMe4X2HTngH8E6N58RV68NBG` | No: FastAPI/docs exposure, no UI |
| Backend | `dpl_J2erfqYH4ejH1kL6Ti6qFhXhAzmi` | No: unconfigured bootstrap |

For this first release protect frontend before rollback and retain backend `all`.
Bootstrap rollback is an emergency shutdown, not a working restoration. Prefer
protected downtime and the accepted Preview for authorised operators while fixing.
No automatic rollback restores these unsuitable artefacts.

For later releases with a verified previous working pair, the approved command in
the correctly linked project context is:

```powershell
vercel rollback <immediately-previous-production-id> --scope roomas-projects --yes
```

Roll back frontend first: it pins its matching immutable backend; preserve that
deployment. Backend alias rollback alone does not change the pinned destination.
Retain matching environment snapshot/protection and verify public HTML/catalogue
plus backend authentication before reopening. Do not delete recovery deployments.

[Hobby permits Instant Rollback only to the immediately previous Production](https://vercel.com/docs/instant-rollback).
It restores the old build/environment snapshot, not current project env edits,
and does not undo secret/protection changes. It may disable automatic domain
assignment, restored by an approved promotion. Git auto-deploy remains disabled.
Any fresh fix needs a separately reviewed Production plan/build.
