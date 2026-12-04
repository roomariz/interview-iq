# Protected bearer diagnostic Preview — 4 December 2026

User authorisation: one additional protected backend Preview of existing
`interviewiq-api`, personal Hobby owner `roomas-projects`, solely to diagnose
bearer authentication. No secret/environment/project edits, Production changes,
paid resources, live inference or `interviewiq-api-preview` changes are permitted.
Any further deployment or credential change requires separate approval.

## Preparation evidence

- Base source: `71c4c0d559899a8e25c895c628fb8bb2bf19e405`.
- Original deployment: `dpl_AM2Jy8Y9hpkHhoCBqk5PAkaQjaTK`; original plan,
  receipt, protected inputs and source context preserved.
- Temporary source changes: `api/security.py` and
  `interview_app_backend/utils/private_logging.py` only.
- Fixed events distinguish missing header, invalid format, rejected value and
  successful bearer authentication. A case-variant-presence event distinguishes
  an exact header lookup miss from a genuinely absent header. No credential,
  header value, fingerprint, length or token is recorded.
- Existing authentication comparisons/rejections and all later controls remain.
- `pytest tests/test_bearer_diagnostic_preview.py
  tests/test_hosted_provider_selection.py tests/test_anonymous_identity_logging.py
  -q --tb=short`: **17 passed**, two existing dependency warnings, exit 0.
- Targeted Ruff: passed, exit 0.
- Isolated context, source manifest and temporary test copy preserved under
  ignored `.verification-local/bearer-diagnostic/`.
- A separate launch receipt must be written before the sole deployment attempt;
  uncertainty must be resolved by inspecting that attempt, never launching again.

## Confirmed root cause

`BACKEND_API_SECRET` was updated after the original Preview was created.
The original deployment retained its earlier environment snapshot. The diagnostic
Preview inherited the current value and accepted the same supplied bearer.

| Event | UTC, 3 December | Berlin, 4 December |
|---|---|---|
| Original Preview created | 23:08:36.088 | 00:08:36.088 |
| BACKEND_API_SECRET last updated | 23:27:11.010 | 00:27:11.010 |
| Diagnostic Preview created | 23:40:07.353 | 00:40:07.353 |

Metadata and behavioural comparison jointly establish the stale credential
snapshot, rather than a mistyped saved input or missing/altered bearer on the
diagnostic Preview. Vercel confirms that [environment changes apply only to new
deployments](https://vercel.com/docs/environment-variables).
The recorded credential edit predates this diagnostic deployment/task; this task
issued no environment-variable writes. Its actor/value was not retrieved.

## Hosted evidence

- Exactly one diagnostic deployment: `dpl_GUwf7iWRRZKQ7niT1ceJF5Hf8xZk`.
- Protected origin: `https://interviewiq-4qrp6rrqe-roomas-projects.vercel.app`.
- Verified existing backend project/owner, Preview target, READY, fra1 and unique
  diagnostic run metadata; no frontend deployment was created.
- The CLI command completed but stdout was not a bare URL. The exact deployment
  was recovered with GET-only metadata lookup; the deployment command was not retried.
- Runtime logs contain all four fixed events: `auth_header_missing`,
  `auth_header_invalid_format`, `auth_bearer_rejected`, `auth_bearer_success`.
- No-header, Basic-format and deliberately incorrect bearer controls returned
  401/unauthorised. The correct original bearer logged success, then returned
  401/visitor_identity. The constant-time comparison therefore accepted the
  complete bearer bytes; it was not bypassed or weakened.
- Identical request values sent to the old Preview still return 401/unauthorised;
  the diagnostic Preview returns 401/visitor_identity.
- Uploaded authentication source matches both staged artefacts. Differences are
  temporary logging only; configured-provider source is identical.
- Clock skew from the response date was under one second. Python-signed visitors
  with lower/title-case headers and the existing frontend signing configuration
  also returned visitor_identity. These checks submitted no interview content.
- The operator confirmed the original backend signing key is unavailable.
  The remaining visitor failure cannot be corrected without recovering that key
  or a separately approved signing-key rotation. No signing bypass is acceptable.

The current catalogue is **not fully verified**: authentication is accepted on
the new Preview, but visitor validation stops it before Redis/admission/provider
execution. Real Redis readiness remains unverified. Eleven bounded data-plane
checks were made across the old and new deployments; no live inference occurred.

## Local correction and cleanup

The confirmed workflow defect was reusing a saved deployment without checking
whether its authentication/signing configuration had changed after creation.
`Assert-BackendCredentialSnapshot` now checks only relevant variable names and
update timestamps. Existing backend resume/verification fails closed with a
specific stale-snapshot explanation before any catalogue/Redis request. It does
not read secret values, rotate credentials or automatically redeploy.
The original `-VerifyBackendOnly -ResumeBackendId dpl_AM2Jy8Y9hpkHhoCBqk5PAkaQjaTK`
command was executed after this correction: it exits 1 with the explicit
BACKEND_API_SECRET stale-snapshot category before sending a catalogue request.

- Temporary logging was removed from `api/security.py` and the private log
  allow-list; both files have zero Git diff against the pre-investigation source.
- Temporary diagnostic tests were removed from normal test discovery. Their
  source and the exact instrumented artefact remain in ignored forensic evidence.
- Post-cleanup security/identity tests: **12 passed**, exit 0; two existing warnings.
- Recovery/diagnostic/guard tests: **10 passed**, exit 0. They cover stale metadata,
  no automatic deployment, private output and preserved state.
- Ruff, whitespace, source cleanup and saved-state integrity checks passed.
- Original plan, receipt and DPAPI input file remain byte-for-byte unchanged.
- Backend/frontend project settings, protection and Production targets match the
  pre-launch snapshot. The historical API-secret timestamp change occurred before
  this task's deployment and was not a write performed by this task.

Incremental evidence: `.verification-local/bearer-diagnostic/manifest.json`,
`receipt.json`, `verification.json`, `runtime-events*.json`, `comparison.json`,
`environment-timestamp-differences.json`, `completion.json`, source comparisons
and local test output. No credential values, complete headers, tokens or credential
fingerprints are retained in these diagnostic records.

## Exact recovery procedure and approval gate

Do not edit the original receipt to point at the diagnostic deployment: their
source/run metadata differ. Do not retry the old URL expecting a project secret
update to alter its environment. Its old signed resume command now reports the
stale snapshot rather than suggesting a secret mismatch.

The following only rechecks the existing diagnostic Preview; it currently stops
at 401/visitor_identity and makes no configuration/deployment changes:

```powershell
. ./scripts/vercel/secrets.ps1
. ./scripts/vercel/verify.ps1
$checkInputs = Read-SecretInputs './.verification-local/vercel/secrets.clixml'
try {
    Test-BackendPreview 'https://interviewiq-4qrp6rrqe-roomas-projects.vercel.app' $checkInputs
} finally { $checkInputs.Clear() }
```

Further recovery requires separate approval:

1. Recover the exact original Preview signing key from a trusted source; if it
   remains unavailable, approve rotation of BACKEND_VISITOR_SIGNING_KEY, matching
   the trusted frontend configuration when that frontend update is authorised.
   Preserve BACKEND_API_SECRET, Redis configuration, limits and Production values.
2. Approve a clean backend Preview using source with temporary instrumentation
   removed and a new explicitly reviewed receipt/plan. The one-deployment budget
   for this investigation is exhausted; no such deployment was attempted.
3. Verify health, rejected unauthenticated access and an authenticated catalogue
   returning 200 with personal-key mode, then assess Redis controls separately.
   Frontend environment changes/deployment require their own authorised scope.

The existing remote diagnostic Preview retains its value-free instrumentation
as forensic evidence. Removing it remotely requires a further approved deployment
or retirement; neither is authorised by this completed investigation.
