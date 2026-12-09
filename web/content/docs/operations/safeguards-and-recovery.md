## Operational safeguards

Release automation validates source, project identity, target, region, environment
metadata and service controls. It preserves plans and receipts before uncertain
operations, and refuses duplicate deployment after an ambiguous launch. Credentials
are handled as private inputs; public summaries must omit their values and receipts.

These checks reduce accidental deployment drift. They do not replace operator
approval, current hosted inspection or a complete incident-response programme.

## Recovery decision flow

1. Recover the original reviewed plan, receipt and source snapshot privately.
2. Compare deployment identity, source/runtime/region, protection and target.
3. Check environment metadata chronology: deployed functions retain their earlier
   environment snapshot when variables are later changed.
4. Perform only the authorised read-only diagnostics and bounded service checks.
5. If a replacement or credential change is needed, prepare a concrete scoped
   proposal; do not infer authority from an old approval or retry blindly.
6. Preserve the observed result and stop on a mandatory failure.

`Test-ExistingBackendPreview` explicitly requires remote mutations disabled.
Frontend bypass recovery and signing-key rotation have separate entry points and
guards. One recovery authorisation does not authorise another deployment or secret.

## Rollback limitations

Do not assume an old inert bootstrap or historical Preview is a viable rollback
candidate. A recovery plan must identify an accepted compatible frontend/backend
pair and configuration, account for environment snapshots and preserve protection.
The repository does not establish a universal automatic rollback procedure for the
new documentation portal. Restoring/redeploying a candidate needs separate approval.

No secret can be safely recovered from a public example, documentation page or
sanitised log. Missing original material is a gate, not evidence that a replacement
should be generated without authorisation.

## Residual operational threats

Operator error, stale plans, unexpected hosting changes, dependency issues and
partial network failure can defeat assumptions. Source validation and receipts
improve auditability but do not prove availability or prevent every incident.
Private logs expose safe categories rather than payloads, which limits diagnosis;
additional instrumentation must be carefully scoped and removed/reviewed afterwards.

Implementation references: release/recovery wrappers and `scripts/vercel/` helpers.
Tests cover source rejection, hidden-file staging integrity, guarded recovery and
synthetic hosted transports. No cloud mutations or current live recovery were
performed to verify these documentation claims.
