# Protected Preview completion — 4 December 2026

Follow-up separately authorised: [frontend-only dedicated bypass recovery](frontend-bypass-recovery.md).
The evidence and stopped-gate conclusions below remain the historical record.

Scope: rotate only BACKEND_VISITOR_SIGNING_KEY across the two new application
Preview environments; one clean backend deployment and one conditional frontend
deployment. Preserve bearer, Redis and bypass credentials, old evidence, Production,
protection and `interviewiq-api-preview`. No live inference or paid resources.

## Reviewed preparation

- Application source remains committed `71c4c0d559899a8e25c895c628fb8bb2bf19e405`.
  A registered clean detached worktree under ignored local evidence isolates that
  source from the uncommitted recovery tools and reports. No commit/push is needed.
- Authentication and private logging source match the committed versions;
  temporary diagnostic instrumentation is absent from the clean application.
- Existing root/backend and `web/` frontend structure is preserved. Both projects
  retain their successful settings, personal Hobby owner and Preview protection.
- Corrected a local verifier defect: expected protection redirects must be returned
  without following them, rather than treated as transport failures.
- Deployment receipt recovery uses unique run/role metadata, avoiding unreliable
  CLI stdout formatting. Uncertain launch/rotation outcomes fail closed.
- Signing preparation generates 32 cryptographically random bytes, persists only
  DPAPI-protected inputs and preserves the original encrypted input file as backup.
  Secret values and their fingerprints are excluded from the new operation receipt.
- Targeted mocked Python/PowerShell regressions: **28 passed**, two existing
  dependency deprecation warnings. Targeted frontend proxy/provider tests:
  **9 passed**. Targeted Ruff and browser-probe syntax checks passed.
- Existing app lint, TypeScript and production-build evidence is reused from
  [the accepted preparation checks](vercel-preparation-verification.md); application
  source has not changed. The new Next.js production build also completed (READY).
- Reviewed online plan: `.verification-local/preview-completion/run/plan.json`;
  approval hash `739283363eda7df42fefdfa033289c377f0a75828d95c1c7acc3853eb35ba9a7`.
  Both settings patches are empty. Only the signing secret is rotated; missing
  frontend bearer/bypass inputs are copied from the verified protected inputs.
  Frontend backend URL/trusted origin are set only after mandatory backend checks.

## Incremental hosted evidence

- Signing rotation completed in both Preview projects. In-memory comparison
  confirms the bearer, Redis URL/token and both bypass inputs are unchanged.
  The original plan/receipt are unchanged; the original encrypted inputs match
  the protected backup. See `preservation.json` in the run directory.
- Exactly one clean backend was created: `dpl_ExwfmpBsD7b4hwP5t6g6WXDmZXA5`,
  `https://interviewiq-mha8uptw4-roomas-projects.vercel.app`, READY/fra1/FastAPI,
  matching the approved owner, project and run metadata.
- Receipt capture encountered older deployments without run metadata under
  PowerShell strict mode. The successful deployment was recovered by GET-only
  lookup; it was not deployed again. The lookup now ignores absent metadata,
  with regression coverage. Sixteen targeted recovery/control tests passed again.
- Resumption retains the immutable original plan/source and requires an explicit
  separately reviewed operator hash:
  `5e8abb69e362c758585ecb8afbc6392da3f4d801703f4e753a2bc3a72ae191bb`.
  This recovery path requires the interrupted backend receipt, its existing ID
  and no previous frontend launch. It retains all mandatory checks and budgets.
- Evidence is written under `.verification-local/preview-completion/run/` after
  each operation/check. Original and pre-recovery receipts are preserved.
- All mandatory backend gates passed before frontend configuration/deployment:
  health 200; protection 302 to Vercel sign-in; unauthenticated catalogue
  401/unauthorised; missing/incorrect visitors 401/visitor_identity; valid bearer
  and visitor catalogue 200. Personal-key mode is enabled and required, with
  non-mock provider options and no private inputs in the catalogue response.
- The real hosted catalogue incremented expiring visitor minute/day quotas and
  released its lease. Existing Redis PING succeeded. Unchanged admission Lua on
  isolated expiring verification keys enforced 10/minute and 100/day visitor,
  30/minute and 1,000/day global quotas, four concurrent leases, renewal, owned
  release, rejection of a non-owner and reusable released capacity. All isolated
  keys were deleted; zero leases remained after completion.
- Frontend backend URL/trusted origin and missing bearer/bypass inputs were
  synchronised only after these gates passed. Exactly one frontend was deployed:
  `dpl_42wgEtEKBZjkxQuikMVZ7wckT89y`,
  `https://interviewiq-6zpktp7lw-roomas-projects.vercel.app`, READY/Next.js/Node 24/fra1.
- Its protected root returned 200 HTML containing InterviewIQ and no saved private
  input. Its mandatory same-origin catalogue failed **HTTP 401; category=request_failed**.
  The workflow stopped immediately; the browser/session probe did not run.
- Final GET-only metadata confirms exactly one deployment per role for this run,
  unchanged project settings, unchanged Production targets and unchanged protection.

## Stopped gate and corrective action

The frontend catalogue request reached the backend CDN at 00:27:20.397 UTC and
returned 401. There is no matching backend function invocation. Earlier successful
direct catalogues have both CDN records and function invocations. This confirms
rejection at deployment protection, before FastAPI bearer/visitor/Redis checks.
The old bearer/signing failure has been resolved on the clean backend.

The frontend proxy reads `VERCEL_AUTOMATION_BYPASS_SECRET` to access another
project. Both projects automatically expose system variables and select their own
distinct project bypass as `isEnvVar=true`. Boolean comparisons confirm those
selected secrets match the saved backend and frontend inputs respectively.
[Vercel automatically supplies this project-scoped system variable](https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation).
Using that same name for a separate project's credential creates a configuration
collision. The observed protection rejection is confirmed; the metadata API does
not reveal the resolved function environment, so no runtime credential value or
fingerprint was retrieved to claim a byte-level comparison.

The required correction is a dedicated server-only `BACKEND_PROTECTION_BYPASS_SECRET`
in the frontend, containing the **existing backend** bypass value. Update the proxy
and synchronisation/verification helpers to use that name; leave Vercel's automatic
variable for each project's own protection. Preserve bearer, signing and Redis
credentials, backend deployment and protection. No secret regeneration is needed.
This correction and a replacement frontend Preview require separate approval;
the current allowance of one backend and one frontend deployment is exhausted.
No post-failure remote write, replacement deployment or inference was performed.

Evidence: `final-gate.json`, `final-project-checks.json`, `protection-metadata.json`,
`backend-requests-sanitised.json`, `backend-invocations-sanitised.json`,
`backend-runtime-sanitised.json`, `frontend-runtime-sanitised.json`,
`backend-catalogue.json`, `backend-controls.json`, `preservation.json` and `receipt.json`
under `.verification-local/preview-completion/run/`. Only safe categories, numeric
statuses, paths, timestamps and non-secret comparison booleans are retained.

## Recovery procedure

Do not rerun Apply or rotate secrets again. The backend can be rechecked without
deployment/configuration writes when a further check is wanted:

```powershell
pwsh -File scripts/deploy-vercel.ps1 -VerifyBackendOnly `
  -StateDirectory .verification-local/preview-completion/run `
  -SecretsFile .verification-local/vercel/secrets.clixml `
  -ResumeBackendId dpl_ExwfmpBsD7b4hwP5t6g6WXDmZXA5
```

For frontend recovery, separately approve the dedicated-variable local correction,
targeted mocked tests/build, copying the existing backend bypass into that new
Preview-only name, and **one frontend-only replacement** against the existing
verified backend. Preserve these receipts and link a fresh reviewed recovery plan
to the existing backend ID. Then rerun the frontend catalogue and bounded browser
probe. The current two-application Apply workflow must not be used to create
another backend. An exact write command requires that new reviewed plan first.

## External verification requirements

Live inference, provider key validity, provider account billing/free-tier eligibility
and real model response quality remain outside this approval. UI workflow checks
must clearly distinguish synthetic inference responses from the real hosted
catalogue and proxy communication. Production release remains separately gated.

Currently blocked hosted checks: frontend-to-backend catalogue success, provider/
model UI binding, secure visitor cookie issuance, session-key lifecycle and report/
response privacy beyond the checked HTML. Local mocked proxy/provider tests passed,
but they do not establish these hosted outcomes. The frontend URL is a protected
deployed artefact, **not an accepted working end-to-end Preview**.
