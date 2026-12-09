# Hosted protection verification plan

7 December 2026, Europe/Berlin. Phase 8A local preparation. Branch `frontend-update`; HEAD `1b4bde7dd1079cf4fd814312245eec39d48cfeec` is the committed base, not the current release content. No remote execution or deployment authorisation.

No account/project/deployment/env endpoint was accessed in Phase8A. Only public vendor
documentation was read. Current hosted state remains unverified; historical IDs are not reused
as current proof. Read-only hosting access and bounded data-plane checks require explicit scope.

| Stage | Checks and acceptance | Access / effect |
| --- | --- | --- |
| Before release, public | Root200/HTML/brand; current headers and non-invasive current docs status | Future approved bounded GETs only; current docs need not yet be200 |
| Before release, authenticated metadata | Existing personal roomas-projects Hobby owner, frontend interviewiq/backend interviewiq-api, root/framework/Node24/fra1, existing Production targets/domain mapping/Git deployment suppression | Read-only names/settings/IDs/scopes; no project creation, decrypted values or configuration writes |
| Before release, protection | Frontend public intended domain, Preview/candidate restricted; backend protected on immutable and alias origins | Expected unauthenticated401/403 or verified hosting-auth redirect; do not follow unexpected redirects with private headers |
| Before release, variables | Existing six frontend server-only names in correct target, exact trusted backend origin and personal-key opt-in reviewed by operator without logging values | No env download/secret installation/rotation; mismatch stops plan |
| Protected staged candidate |75docs200, unknown docs404, approved assets, source/output hashes, no private paths, headers, search/focus and app links | New frontend deployment approval required; backend deployment remains forbidden |
| Application proxy boundary | Existing synthetic local tests reused; if separately approved, one hosted providers catalogue POST with exact same-origin headers | No inference; at most1admission; acknowledge ephemeral quota/cookie effects, no direct Redis access |
| After promotion | Domain resolves exact candidate; repeat root/docs/header/search/404/private-boundary checks, backend still protected | Separate promotion authorisation; stop on drift, no automatic repair |

Proposed per-stage smoke ceiling:90HTTP attempts, concurrency1, no retries. Includes75route
GETs, root, one unknown route, three approved assets, three private/retired path404 checks,
two unauthenticated backend protection GETs and optionally one separately approved catalogue
POST; remaining allowance only for documented redirects within this same ceiling. A failed
check stops immediately. Do not probe arbitrary paths, perform hosted load or call question/
evaluation/example-answer generation. Do not connect directly to Production Redis.

Expected frontend headers retain no-store, nosniff, no-referrer, DENY and restrictive camera/
microphone/geolocation policy; do not invent a CSP currently absent from next.config.ts.
If catalogue approved, verify HttpOnly/Secure/SameSite=Strict cookie and stable schema/error
privacy without recording cookie/credential values. Origin/authentication negative cases
remain local unless an explicit additional request budget is approved.
Evidence: sanitised status/header names/categories, immutable project/deployment/source IDs,
exact attempt counter, route hashes, gate outcomes and timestamp. Store outside public roots.
Publication exposure/credential concern immediately stops promotion and invokes separately
authorised recovery; never weaken protection to make checks pass.
