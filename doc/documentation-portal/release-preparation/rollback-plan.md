# Frontend-only rollback and recovery plan

7 December 2026, Europe/Berlin. Phase 8A local preparation. Branch `frontend-update`; HEAD `1b4bde7dd1079cf4fd814312245eec39d48cfeec` is the committed base, not the current release content. No remote execution or deployment authorisation.

**Procedure prepared; actual recovery target and rollback are unverified/unexecuted.**
No historical deployment ID is assumed current. Before release, an authorised operator reads
the frontend Production alias/target, immutable deployment/source/build metadata, READY status,
existing environment snapshot and backend compatibility. Record the exact target privately.
Verify it is retained, functional and eligible in the existing personal Hobby project.

On [Vercel Hobby](https://vercel.com/docs/instant-rollback), Instant Rollback is limited to the
immediately previous eligible Production deployment; a generic old Preview ID is not a valid
assumed target. Account retention and current eligibility must be checked, not inferred.
No usable known-good target means no Production promotion until a separately reviewed recovery
path exists. Check operator ownership/Production rollback permissions before starting release.

| Trigger | Required action |
| --- | --- |
| Root app or material routing regression | Stop staging/promotion; if promoted, restore verified previous frontend |
|75docs missing/failing, search/links broken | Stop; compare immutable route/source hashes; restore on material release failure |
| Unexpected backend communication/auth failure | Stop; preserve backend/environment; do not redeploy/rotate backend to conceal drift |
| Private publication boundary violation | Stop public promotion; if public, approved containment/recovery immediately; private incident evidence |
| Credential exposure | Stop and contain under explicit incident scope; rotation is separate approval, never log/repost values |
| Critical AT/focus/content-access regression | Stop; restore previous frontend if already public, then source-bound fix/retest |
| Environment/protection/domain drift | Stop; preserve settings/evidence; no automatic configuration overwrite |

Before promotion, a failed staged candidate is simply not promoted; preserve its receipt and
diagnose without automatic deletion/redeployment. After promotion and explicit recovery
authorisation, use the existing frontend project's dashboard Instant Rollback, verify the
recorded immediately previous eligible target, execute once, and confirm the alias returns
to that exact deployment. A different promotion mechanism requires its own reviewed exact
command/target; do not substitute the old two-role Production script.

Post-recovery checks: root200/brand/app setup, expected prior docs behaviour (the old target
may legitimately return404), private/retired-path boundaries, security headers, protected
backend origins, known frontend/backend schema compatibility and metadata/source identity.
Optional hosted catalogue needs its own single-admission allowance; no inference/direct Redis.
Retain previous/current candidate IDs, operator/approval hash, timestamps, outcomes, target
alias before/after and sanitised attempt receipt. No backend/config/env mutation in this plan.
A documented procedure is not a completed rollback drill or current cloud verification.
