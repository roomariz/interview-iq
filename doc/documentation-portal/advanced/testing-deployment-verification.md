# Testing and deployment documentation verification

7 December 2026, Europe/Berlin. Local working tree on `frontend-update`,
source base `1b4bde7dd1079cf4fd814312245eec39d48cfeec`. No commit/push/deployment.

## Testing evidence

The public testing group distinguishes units, contract bridges, actual local HTTP,
provider/Redis doubles, browser/axe, real Redis, CI and release checks. Historical
5 December results retain date, base, dirty-tree status, command, Windows toolchain,
counts, warnings/skips and internal evidence location. They are not new passes.

Fresh advanced checks use Windows, Python 3.12.7, Node 24.22.3, Chrome 158.0.8127.108,
Next 16.4.6 and axe 4.14.1. No source hash is falsely described as a released commit.
Exact final command/results are in the advanced verification and acceptance records.

## Deployment source review

Reviewed independent Vercel roots, Frankfurt source configuration, Node/Python pins,
build commands, environment categories, private service communication, source archive
validation, reviewed plans/receipts, drift checks and scoped recovery. No scripts ran
against hosted resources and no secrets/configuration values were extracted.

Material unresolved incompatibility: production.ps1 Test-PublicFrontend still expects
frontend /docs 404; Get-ReleaseEvidence binds older accepted source and clean HEAD.
The new portal requires a new reviewed release plan/tooling update. Do not weaken
those assertions, reuse old approval or assume a historical bootstrap is a rollback.

## Performance and visual status

Production build succeeds. Existing aggregate HTML and full-text gzip-index gates FAIL.
Shared JS and approved-asset byte budgets pass. Browser interaction budgets measured
separately remain bounded; this does not convert the failed full performance test to
a pass. Sixteen advanced axe scans have zero automatic violations/incomplete items.
Thirty-two genuine captures cover eight routes × two themes × desktop/mobile.
Manual screen-reader/zoom and isolated server-only JS comparison remain unresolved.
