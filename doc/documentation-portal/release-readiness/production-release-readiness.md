# Production release readiness package

7 December 2026, Europe/Berlin. `frontend-update`, source base `1b4bde7dd1079cf4fd814312245eec39d48cfeec`. Unreleased working tree; assisted self-review, not independent certification. Raw evidence: `.verification-local/release-readiness/` (excluded from publication).

## Decision and exact candidate

Recommended scope: **frontend-only**. Documentation/metadata/reflow changes require no backend
redeployment, schema/scoring/provider/admission changes or credential rotation. Existing dirty
work predates this phase; a release must bind the complete reviewed frontend candidate, not
only these edits or the old HEAD. `release-files.json` inventories exact SHA256/size of frontend
source/content/config/package/approved assets needed for build; generated search is rebuilt.
`changes.json` separately lists Phase7edits/new reports/tests. Dependencies/lockfile unchanged
against starting hashes. All68staged paths/index bytes preserved; no release commit exists.

Build root `web/`, Node24.x, npm ci, docs:check, lint, typecheck, units, build, output check,
full mocked browser suite and original performance collectors. Keep current pinned lockfile.
Do not upload.env, internal doc/, verification data, tests, node_modules or local.next output;
retain web/scripts/docs and all required lib/content/public assets. The release inventory is
a local review projection, not a deployment manifest authorised to mutate cloud resources.

Existing server-only variable names: BACKEND_API_URL, BACKEND_TRUSTED_ORIGIN,
BACKEND_ALLOW_SESSION_API_KEYS, BACKEND_API_SECRET, BACKEND_VISITOR_SIGNING_KEY,
BACKEND_PROTECTION_BYPASS_SECRET. Preserve installed values and exact approved backend origin;
read-only verify target scopes without retrieving values. Documentation itself requires no
new credentials. No Production config change is proposed implicitly.

## Prerequisites and release procedure (not executed)

1. Resolve [mandatory gates](release-gates.md), approve exact source-bound candidate and
   separately authorise commit/push/remote CI/release. Current source tree remains uncommitted.
2. Record current personal-Hobby frontend Production alias/deployment/source and accepted
   compatible backend. Verify protection/access, region/build roots and variable-name scopes
   read-only. Current cloud protections/rollback identity are unverified here.
3. Prepare/review frontend-only tooling: old `scripts/vercel/production.ps1` deploys both roles,
   binds previous evidence and expects frontend/docs404. Do not execute it for this candidate.
   New source-bound plan must expect all75docs200, unknown docs404, and keep backend docs blocked.
4. Choose indexing policy explicitly: keep reviewed noindex/no-canonical release, or separately
   implement/test public canonical/sitemap activation. This package does not activate indexing.
5. After authorisation, build a protected frontend Preview against the existing backend; collect
   exact source/artefact/route hashes, headers, budgets and75route results. No inference needed
   for documentation checks. Mocked full interview regression remains local; hosted inference
   needs its own fixed attempt/cost consent and synthetic cases.
6. With mandatory checks green and explicit Production approval, release only the reviewed
   frontend. Smoke GET root/docs/representative75routes/assets/unknown404, search keyboard,
   app↔docs links, headers/no-store and no accidental private paths. Do not load-test or call AI.
7. Record UTC/Berlin time, actor, immutable deployment/source/build IDs, alias, test exits,
   route/output hashes and sanitised receipts privately. Observe errors without collecting
   candidate answers/keys. Stop on mismatch; no automatic retries/deployments.

## Recovery

Before release, verify a known-good frontend deployment and compatible unchanged backend;
capture current alias mapping privately. If docs or application regression/security fails,
stop promotion; if already promoted, separately authorised operator restores the recorded
frontend alias/deployment only, then root/app/docs smoke tests. Do not rotate credentials or
redeploy backend as a generic recovery. No tested current rollback target is asserted here.
