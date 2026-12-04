# Dedicated frontend bypass recovery — 4 December 2026

User authorisation: add frontend Preview `BACKEND_PROTECTION_BYPASS_SECRET` from
the existing backend token, and deploy exactly one corrected protected frontend.
No backend deployment, credential rotation, Production/protection/paid-resource
change or live inference is authorised. A mandatory failure stops the workflow.

## Correction and source review

The server proxy reads only `BACKEND_PROTECTION_BYPASS_SECRET` for cross-project
requests. It ignores `VERCEL_AUTOMATION_BYPASS_SECRET`, public-prefixed equivalents
and incoming browser bypass headers. Remote values must be printable header-safe
ASCII. The exact trusted HTTPS backend origin, bearer authentication, signed
visitors, provider restrictions and private session-key forwarding remain intact.

The frontend's own bypass is retained separately for automated access. Vercel's
system value and the historical manually installed variable are not edited or
revoked. Existing DPAPI inputs retain their original bytes; the loader maps their
historical backend-token label in memory. New input templates use the dedicated name.

The frontend-only recovery script binds an immutable committed base and the
allow-listed reviewed frontend patch to a complete staged file manifest. Apply
checks the exact plan/operator/source hashes, project identities, Hobby ownership,
production targets, protection and prior backend evidence. Source tampering,
ambiguous secret creation and uncertain launches fail closed. No commit/push is
performed. The original clean-commit two-application workflow remains available;
this scoped recovery never calls its backend synchronisation/deployment functions.

## Local checks

| Check | Result |
|---|---|
| Targeted Python/PowerShell deployment and recovery regressions | 24 passed |
| Frontend proxy/provider/privacy/runtime-mode unit tests | 17 passed |
| Provider selection and session credential browser regressions | 2 passed |
| Frontend ESLint | Passed |
| TypeScript route generation/typecheck | Passed |
| Next.js production build | Passed |
| Public assets: private values and server configuration markers | 11 scanned; passed |
| Targeted Ruff, PowerShell/JavaScript syntax, whitespace | Passed |

The local browser tests use synthetic providers and credentials. All four owned
fixture servers exited and released their ports. Their new traces live under
`.verification-local/frontend-bypass-recovery-local/`; previous evidence is preserved.
Hosted workflow checks must intercept every inference route locally, allowing
only real HTML/assets and same-origin provider catalogue traffic to the deployment.

## Hosted plan and incremental evidence

Reuse backend `dpl_ExwfmpBsD7b4hwP5t6g6WXDmZXA5` at
`https://interviewiq-mha8uptw4-roomas-projects.vercel.app`. Prior health, protection,
bearer/signature, personal-key catalogue and real Redis quota/lease evidence is
preserved under `.verification-local/preview-completion/run/`. Recovery checks its
identity, credential timestamps and evidence integrity without repeating data-plane
backend verification.

New evidence is stored separately under `.verification-local/frontend-bypass-recovery/`.
The script writes the operation receipt before its sole environment creation and
before its sole frontend launch. It records hosted catalogue/cookie/privacy and
browser gates incrementally. No private values, headers, tokens or credential
fingerprints are written to these records.

The following commands record this completed run. Do not rerun Apply; its
one-deployment allowance is exhausted. Preparation and Apply used the same state
and protected input paths:

Reviewed plan hash: `850101e1c52fb6289f98139e6f080e9a585988c5abd0c4e5cd6c4f4919ce1fdd`.
It permits one dedicated secret creation in frontend Preview and one frontend
deployment. Project settings, backend variables and all other secrets are preserved.

```powershell
pwsh -File scripts/recover-vercel-frontend.ps1
pwsh -File scripts/recover-vercel-frontend.ps1 -Apply -ApprovedPlanHash 850101e1c52fb6289f98139e6f080e9a585988c5abd0c4e5cd6c4f4919ce1fdd
```

If launch outcome is uncertain, preserve the receipt and recover its existing ID
with `-ResumeFrontendId`; never launch a replacement. A recorded mandatory failure
blocks further Apply. Existing secret records are not overwritten or rotated.

## Completed hosted verification

Final protected frontend: [InterviewIQ Preview](https://interviewiq-j3tqgkww2-roomas-projects.vercel.app).
Deployment: `dpl_AJ4HkxZGADrtDTJ5JzZXgWmY35Xj`, READY/Next.js/Node 24/fra1.
Exactly one frontend was deployed for this plan; zero backend deployments occurred.

- HTML renders InterviewIQ; protected root access requires authentication, with
  a 302 to Vercel sign-in without the automation credential.
- Real same-origin provider catalogue returns **200**. Bearer authentication,
  visitor signing and backend protection therefore succeed through the proxy.
  The earlier 401 is resolved using the existing credentials and backend.
- All four providers and their associated model options are selectable. Hosted
  catalogue confirms `mock_mode=false`, `allow_api_key=true`, `api_key_required=true`.
- The real visitor cookie is Secure, HttpOnly and SameSite=Strict; page JavaScript
  cannot read it. Both PowerShell and browser checks passed.
- Three inference actions were intercepted with synthetic responses. Personal
  keys travelled only in the intended private request header, cleared on provider
  change/restart/refresh, and were absent from browser storage, request bodies and
  downloaded reports. No inference request reached the hosted backend/provider.
- Browser privacy checks passed for **22 responses**, including **12 script
  responses**. Backend secrets were absent from browser requests and response
  headers/content. The earlier local public-asset scan checked 11 unique files.
- The only added environment key is frontend Preview
  `BACKEND_PROTECTION_BYPASS_SECRET`. No keys were removed. Both projects' settings,
  Production targets and protection are unchanged. DPAPI inputs, old backend
  receipt/control evidence and backend application source are unchanged.
- Available frontend runtime-log output contained no saved private input; no
  application log entries were returned. No diagnostic instrumentation was added.

The deployment and catalogue/cookie gates passed on the first attempt. The local
browser verifier initially failed to start because a Windows absolute Node ESM
loader path was not a `file://` URL (`ERR_UNSUPPORTED_ESM_URL_SCHEME`). No browser
application gate executed at that point. A targeted regression now checks this
bootstrap, and both script entrypoints use file URLs. The remaining browser checks
then passed against the **same deployment**, with no further remote write or
deployment. The original receipt/startup-failure marker remains intact; final
verification is recorded separately in `result.json`.

Exact unique local test count: **43** = 24 Python/tooling + 17 frontend unit +
2 browser tests. Tests rerun after corrections are counted once. Lint, TypeScript,
production build, privacy scans and hosted gates are reported separately.

Incremental evidence under `.verification-local/frontend-bypass-recovery/`:
`plan.json`, `receipt.json`, `frontend-catalogue.json`, `browser-bootstrap-recovery.json`,
`frontend-browser.json`, `preservation.json`, `final-hosted-checks.json`, `result.json`.
Original verification evidence is preserved in its previous directories.

## Remaining external requirements

Provider key validity, live response quality, actual provider account billing/free
tier eligibility and Production release remain separately gated. Personal-key
mode and ephemeral UI behaviour can be verified without a live inference call.
These gates are now verified. No remaining deployment blocker was observed for
the protected Preview. Live inference and Production readiness are not claimed.
