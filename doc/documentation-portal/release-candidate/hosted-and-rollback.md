# Hosted protection and rollback verification requirements

7 December 2026, Europe/Berlin. Prepared only; no cloud resource accessed in Phase 8B.
[Existing hosted plan](../release-preparation/hosted-protection-plan.md) and
[rollback plan](../release-preparation/rollback-plan.md) remain authoritative for safeguards.
Current owner/settings/deployment/rollback identities are unverified, not inferred from history.

## Exact read-only operations proposed for approval

Use the Vercel connector after explicit read-only authorisation, with slug `roomas-projects`.
Project identifiers below are names until the returned IDs and ownership are confirmed.
Do not call mutating/share-link/decrypted-environment tools.

1. `list_teams({limit:20})`: confirm personal Hobby owner and effective permissions.
2. `get_project({slug:"roomas-projects",idOrName:"interviewiq"})` and equivalent
   `interviewiq-api`: project IDs, roots/web vs backend, Node24/fra1/framework/build settings,
   Git repository/integration and deployment suppression, protection targets. Retain only
   whitelisted metadata; never dump embedded environment values or bypass tokens.
3. `list_project_domains({slug:"roomas-projects",idOrName:<frontend-id>,production:"true",limit:100})`:
   confirm `interviewiq-lemon.vercel.app`, verification and target. No domain mutation.
4. `get_alias({slug:"roomas-projects",idOrAlias:"interviewiq-lemon.vercel.app",projectId:<frontend-id>})`:
   capture actual current Production deployment. Resolve returned backend alias similarly.
5. `get_deployment({slug:"roomas-projects",idOrUrl:<returned-id>,withGitRepoInfo:"true"})`
   for frontend and backend: READY/target/project/source/runtime/protection compatibility.
6. Environment NAME/target review in the existing dashboard or metadata-only connector listing
   (`filter_project_envs`, decrypt disabled); never `get_project_env` or env download.
   Verify the six names in the prior plan, target scopes, trusted HTTPS backend association and
   personal-key opt-in with the operator; no values in evidence. Stop if response cannot be
   safely restricted to metadata or compatibility requires credentials outside approved scope.
7. `list_deployments({slug:"roomas-projects",projectId:<frontend-id>,target:"production",
   state:"READY",rollbackCandidate:true,limit:20})`, then `get_deployment` for the actual
   eligible target. `list_aliases({slug:"roomas-projects",projectId:<frontend-id>,
   rollbackDeploymentId:<candidate-id>,limit:100})` previews affected aliases read-only.
8. Confirm immediately previous eligible known-good Production target, retained artefact,
   source/environment/backend compatibility, access permissions and available recovery UI.
   Record the exact returned ID privately. No eligible target means rollback gate remains open.

After separate bounded HTTP authorisation, use concurrency1/no retries/no credential-bearing
redirects: GET root and docs current status, unknown docs/private paths, approved assets,
robots/sitemap and unauthenticated backend origins. Retain statuses/security-header categories,
never cookies/keys. Current docs may legitimately be absent until a new candidate exists.
The 90-attempt staged/post-promotion smoke ceilings in the prior plan remain separate budgets.
No inference/catalogue POST, Redis connection, settings writes or protected-share creation is
included. A catalogue probe requires its separate explicit admission allowance.

## Eligible recovery and builder gates

Project name/history alone is insufficient. Verify exact Production target and valid recovery
mechanism in the authorised read-only check. Do not invent IDs or execute rollback/promotion.
Authenticated Vercel builder/output verification needs separate settings/secret access and a
pinned CLI; local Next output is not Vercel Build Output API or hosted builder certification.

## Phase 8B.1 actual verification - 7 December 2026

The user authorised read-only execution of this plan. Both normal project lookups returned
403forbidden for the required personal scope; the connector lists only an unrelated scope,
which was not used. No environment, domain, deployment or rollback metadata was retrieved.
Seven credential-free public HTTP checks passed their current-site expectations: root200,
docs/robots/sitemap404, three sampled invalid/private/internal paths404, five security headers.
These observations do not confirm account/project/alias/backend/protection/rollback/builder
metadata. All such mandatory gates remain open. No secret retrieval, protected share link,
resource mutation, build/deployment, Git publication/CI, inference or Redis access occurred.
See [actual findings and acceptance](hosted-verification.md), including exact access blocker,
request counts, remaining checks and the separate authorisations still required.
