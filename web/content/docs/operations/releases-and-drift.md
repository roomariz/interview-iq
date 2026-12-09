## Source-bound release preparation

The deployment scripts separate local configuration checks, hosted read-only
inspection, reviewed plans and mutation-enabled application. `Test-LocalConfiguration`
checks Node/runtime/configuration and hashes the source inventory. Snapshot/plan
helpers compare expected project settings, environment metadata, target and protection.
The plan identifies proposed changes; it is not proof those changes were applied.

Archive staging uses committed source and verifies every expected file/hash, rejecting
unexpected files. Deployment receipts bind run metadata, project/owner/target,
framework, runtime, region and observed ready state. Private receipt IDs and values
are deliberately omitted from public documentation.

## Drift and interrupted operations

| Drift condition | Implemented response |
| --- | --- |
| Source differs from reviewed commit/archive | Stop before deployment |
| Project owner/runtime/region/target differs | Reject deployment identity |
| Preview environment metadata differs from approved plan | Require review rather than silently overwrite |
| Backend deployment predates relevant credential update | Block reuse of its older environment snapshot |
| Launch has uncertain receipt | Preserve pending state; inspect existing attempt rather than deploy a duplicate |
| Production/protection unexpectedly changed during Preview workflow | Stop and investigate; do not auto-rollback unrelated state |

`Publish-Preview` checks mutation permission and can reuse a saved deployment only
after identity verification. Recovery paths are scoped; they are not a generic
permission to rotate credentials or replace infrastructure.

## Documentation release incompatibility

The older production script `Test-PublicFrontend` expects `/docs` to return 404.
That assertion predates this portal and conflicts with a future docs release.
`Get-ReleaseEvidence` also binds earlier accepted source and requires clean committed
application source. The current uncommitted documentation cannot satisfy that old
plan. These are explicit future release-tooling gates; no deployment assertion was
weakened or script changed during documentation authoring.

A new proposal must review source/content/asset/generator membership, public route
expectations, headers, canonical/noindex policy, search output, accepted evidence
and a recovery candidate. Approval must apply to the concrete new source-bound plan.

## Historical versus current evidence

Historical protected Preview receipts demonstrate bounded checks on their original
artefacts. They do not establish current hosted configuration, a later portal build,
live provider quality or production release. The user-supplied application URL is
not proof that this working tree is deployed. No remote release or configuration
change is part of advanced documentation work.

Sources: `scripts/deploy-vercel.ps1`, `scripts/release-production.ps1`,
`scripts/vercel/preflight.ps1`, `deployment.ps1`, `production.ps1` and `recovery.ps1`.
Associated PowerShell/Python tests use synthetic transports and fixtures.
