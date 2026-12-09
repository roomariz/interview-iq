# Phase 8B.1 hosted compatibility and recovery verification

7 December 2026, Europe/Berlin. Phase 8B.1C acceptance checkpoint. One authorised catalogue request and read-only CLI checks.
**Phase 8B.1 COMPLETE, subject to the tracked pre-promotion recovery conditions. Production
release NOT READY / NOT AUTHORISED; remaining release gates stay OPEN. No Phase 8B.2.** This report supersedes earlier access-only blockers
only where evidence below establishes a finding. No substantive gate is waived.

## Backend credential and origin agreement

**Verified through local source inspection:** browser POSTs only to same-origin
`/api/interview/{action}`. `web/lib/proxy.ts` pins the remote HTTPS origin using
BACKEND_API_URL and BACKEND_TRUSTED_ORIGIN; credentials/query/path/fragment are rejected.
Remote configuration needs BACKEND_API_SECRET, BACKEND_VISITOR_SIGNING_KEY and
BACKEND_PROTECTION_BYPASS_SECRET; personal keys additionally require explicit
BACKEND_ALLOW_SESSION_API_KEYS=true. Bearer/signing keys must be distinct and strong.
The server sends Bearer auth, X-Interview-Visitor and x-vercel-protection-bypass; redirects
are rejected. Provider keys are private temporary headers, never browser backend credentials.

`api/security.py` validates the bearer then the HMAC-SHA256 signed visitor. Node/Python
visitor format, signature algorithm and 86,400-second validity agree. It then uses ingress
Redis and admission before dispatch. `api/interview.py` supports providers/context/question/
evaluate/example-answer POSTs; `web/lib/contracts.ts` validates request/response shapes.
Health is outside application authentication and cannot establish credential agreement.
Neither an invalid frontend request nor a Vercel-auth redirect proves backend credentials.

**Verified through historical evidence tied to the current pair:** the completed existing
Production receipt identifies exactly the frontend now observed as Current and the backend
identified in the earlier signed-in browser checkpoint. Its plan configures both origin
variables to the immutable staged backend origin, not merely the mutable backend alias.
The expected exact origin and both deployment IDs are retained privately in
`.verification-local/hosted-compatibility-final/findings.json`; no secret values are included.
The receipt records backend controls, staged frontend and anonymous Production/protection
passes. Inspection of the operator shows these gates require signed catalogue200, frontend
catalogue200, expected provider contract and Secure/HttpOnly/SameSite=Strict cookie checks.
Its five referenced historical evidence files still match their recorded SHA256 hashes.
This supports historical origin/bearer/signing/bypass agreement for this exact deployed pair.
It is stronger than environment names, but is not a fresh runtime or uploaded-byte attestation.
The present operator aggregate differs from the historical plan; it was not replayed or treated
as newly authorised. Historical receipt assertions remain historical, not independent certification.

## Fresh controlled catalogue compatibility - Phase 8B.1C

7 December 2026, 20:37:16–20:37:22 Europe/Berlin (19:37:16–19:37:22 UTC).
Exactly one POST to the public frontend `/api/interview/providers`, body{}, matching Origin
and same-origin fetch metadata, no provider key, concurrency1/no retries/no followed redirects.
HTTP200, JSON and the actual frontend Zod catalogue contract passed. Four expected providers
were present with nonempty model arrays (counts1/2/1/1); default selection belongs to catalogue.
Expected flags passed: mock_mode=false, allow_api_key=true, api_key_required=true.
Visitor cookie issued with Secure/HttpOnly/SameSite=Strict, path/ and max-age86400; no-store passed.
No unexpected request error. Only sanitised booleans/counts/times were retained; no cookie value,
credentials, private headers, raw response or sensitive model values were saved.

Preflight inspected proxy, route, security/admission, provider dependency and catalogue helpers.
The empty selection bypasses client creation; providers builds settings-derived metadata only.
No live inference, paid provider usage or configuration mutation occurs. Established same-origin
Next proxy supplies server-owned bearer/visitor/bypass to the pinned HTTPS FastAPI backend.
Expected incidental effects: ingress throttle, one admitted visitor/global quota operation,
owned lease acquisition/release path and visitor cookie. No direct Redis access was performed.
HTTP200 supports admission success; exact counters, lease cleanup and Redis internals were not
independently observed. No additional application request was made to check them.

Fresh success supports working deployed proxy/backend routing, bearer/signing/bypass agreement,
accepted frontend origin and valid catalogue processing for this one request. It does not
independently reveal the exact backend origin: the retained exact-pair receipt and immutable
origin binding supply that historical evidence. No uploaded-byte attestation, negative-origin/
invalid-auth test, full backend correctness, scalability or live AI quality is claimed.
Future build environment/immutable-origin equivalence remains a separate mandatory gate.
The current deployments retain historical Git revision738a54f; local HEAD1b4bde7 has no committed
proxy/contract/backend runtime differences per reused inspection. Metadata alone is insufficient.
All407candidate inputs remain unchanged. Current environment names do not prove future values.
Sanitised receipt: `.verification-local/hosted-compatibility-cli/catalogue.json`.

## Known-good rollback compatibility and recovery permissions

**Verified through fresh browser inspection:** current frontend remains Ready/Production/
Current, created4December2026, domain interviewiq-lemon.vercel.app, CLI source metadata
frontend-update/revision738a54f. Exact identity is private. Existing signed-in evidence
confirms personal Hobby ownership and Owner role. Deployment history retains the current
and two earlier Ready Production records. The immediately previous record still exposes
enabled Instant Rollback and Promote actions. Menus only were inspected, no action selected.
The Current record's own Instant Rollback/Promote actions are disabled; that is not evidence
of missing Owner permissions or eligibility after a future replacement. No execution was tested.

**Verified through historical evidence:** the current pair passed the recorded public app/
catalogue/cookie/protection gates. The immediately previous frontend is the unsuitable
FastAPI/docs bootstrap identified by the existing Production runbook. Enabled rollback action
therefore does not make that older target known-good. Do not select it as working recovery.
The current frontend is a historically known-good recovery candidate for a docs-only release,
provided its immutable backend, environment snapshot and protections remain compatible.
Fresh catalogue function now passes; future candidate environment equivalence remains unverified.

[Instant Rollback](https://vercel.com/docs/instant-rollback) on Hobby permits only the
immediately previous eligible deployment. A target must have served a Production domain and
remain retained. Rollback restores its old build/environment, not later project env edits;
external APIs and protection/credential changes still matter. Retention age starts at creation,
not replacement. Existing browser metadata records30days; history shows a retention warning.
Recheck actual retention/eligibility immediately before release and recovery; no assumed expiry.

**Permission status:** Owner plus enabled recovery controls verified at UI level; final backend
permission enforcement and a rollback drill are unexecuted. **Eligibility status:** current
frontend has Production-domain history and is retained, but is Current, not a selectable
previous target today. Its future immediately-previous eligibility cannot be certified before
a new promotion. Confirm that exact target and affected aliases after any authorised promotion;
intervening Production promotions or deletion invalidate the assumed Hobby recovery chain.

**Documented procedure:** existing frontend-only rollback plan remains applicable. Preserve
current frontend ID and immutable backend; reject failed staging before promotion. After an
explicit recovery approval, verify exact previous frontend/alias/eligibility and use dashboard
Instant Rollback or reviewed linked-project CLI rollback once. Verify alias/root/headers/private
boundaries and old docs404behaviour; catalogue requires its separate admission permission.
No backend redeployment/rotation or old bootstrap substitution. A procedure and visible controls
are distinct from verified future eligibility and actual rollback execution; neither was executed.

## Confirmed frontend-only release mechanism and branches

The existing source-bound/prebuilt procedure is compatible in principle with rootDirectory=web,
include-outside-root, Node24/fra1 and the complete reviewed build-reference context. It can
release an exact verified candidate from codex/docs-release without merging into main or
changing the configured Production branch. frontend-update remains the development branch;
main is Vercel's Git Production branch. Historical CLI Production deployments from a feature
branch demonstrate this distinction; branch metadata is not proof of uploaded source integrity.
The old two-role Production Apply script is excluded: it writes settings/variables, deploys
backend and frontend, reads Redis and expects docs404. It must not be reused for this release.

After separate approvals, the release sequence remains:

1. Isolated152-file scoped checkout/commit; preserve the original index. Compare all407inputs,
   75route/90content-and-asset approvals, scope/envelope/export hashes and clean checkout bytes.
2. Push only the exact approved SHA on codex/docs-release; require both source-bound remote CI
   jobs green and matching SHA/manifest/artefacts. No PR/main merge or manual dispatch implied.
3. Retain git.deploymentEnabled=false in BOTH project configs in that exact revision. Current
   deployed configs and local configs agree. [This suppresses automatic Git deployments for
   all branches](https://vercel.com/docs/project-configuration/git-configuration#git.deploymentenabled).
   Otherwise a non-main push can create Preview deployments in either connected project.
   Recheck suppression before push; GitHub Actions push CI remains separate and expected.
4. Verify pinned CLI, authenticated personal scope/project, complete context/root, correct
   Production environment and Build Output API shape. [vercel build --prod](https://vercel.com/docs/cli/build)
   selects Production rather than default Preview. Pull/build can retrieve env values; none
   was run here. Further authorisation and private handling are required; never print secrets.
   Explicitly verify VERCEL_ENV=production indexing behaviour and necessary system variables.
5. Proposed upload shape only, NOT EXECUTED: vercel deploy --prebuilt --prod --skip-domain
   --scope roomas-projects, in the verified frontend-only linked context. [Prebuilt deploy](https://vercel.com/docs/cli/deploy)
   uploads .vercel/output; skip-domain prevents automatic domain promotion. Verify actual CLI/
   adapter/root handling first; ordinary Next output alone is insufficient. No backend functions,
   private sources or unexpected assets; bind full output hash and environment/toolchain identity.
6. Bounded protected staged smoke against the exact new Production-built artefact, followed
   only under separate exact approval by [vercel promote](https://vercel.com/docs/cli/promote).
   A Preview build cannot be relabelled Production: Preview promotion can create a new build.
   Verify public alias and staged/post-promotion evidence, and recheck immediate recovery target.

Required evidence: base/raw/prospective/new commit identities,152scope/407input/approval hashes,
CI run/headSha/logs/manifest, project/root/environment/CLI/procedure identity, artefact digest,
one-use upload receipt/deployment ID, immutable smoke outcomes, alias before/after and retained
compatible recovery pair. CLI source labels or a Git SHA alone cannot establish that chain.
No executable frontend-only deployment operator has been certified for this candidate yet.

## Remaining gates, access and exact further authorisations

The [gate register](../release-readiness/release-gates.md) classifies evidence and pending work.
Connector403/consent404 is historical; no retry occurred. Connector restoration is NOT mandatory:
normal browser metadata/recovery UI and a supported authenticated CLI can supply the evidence.
Existing cached Vercel CLI66.5.0 was located and invoked directly with Node, without installation
or upgrade. It is absent from PATH; use its explicit reviewed path. Existing login succeeded;
read-only teams/project/inspect confirm roomas-projects Hobby, interviewiq, rootweb/Next.js,
Node24/npm ci/npm run build, Production branchmain and the exact expected Ready Production
frontend from the historical receipt (functions fra1). Initial sandbox DNS failure was resolved
by authorised network-enabled execution; no connector retry or secret retrieval occurred.
Local help confirms build --prod, deploy --prebuilt --prod --skip-domain and promote/rollback
syntax. This establishes command availability, authentication and metadata access, not actual
builder/root/adapter/output certification or permission enforcement for future mutations.
Pin/recheck this exact CLI and project context in separately approved builder work. Never use
--verify: its help permits creating an automation bypass secret. Supported login if the session
later expires is `node <reviewed-vc.js-path> login`; no login was needed or executed today.
Sanitised CLI receipt: `.verification-local/hosted-compatibility-cli/cli.json`.

Separate authorisation is still required for: exact isolated copy/stage/commit; exact branch push/remote CI; candidate environment/
settings/secret handling and pinned builder/output verification; one bounded staged frontend
upload/smoke; later exact Production promotion and any recovery execution. No backend Preview
build is required by the Production-environment staging path; Preview completeness remains
unverified and mandatory if a Preview build is separately chosen. None of these permissions
is inferred from this bounded verification task. No credential rotation or settings change is proposed.

## Reused browser findings and historical access limitations

Earlier browser evidence establishes correct personal projects/domain association, Owner/Hobby,
frontend rootweb/Next/npm ci/npm run build/Node24/fra1 and backend root/FastAPI/Python3.12/fra1,
one function/max300seconds. Project overview regioniad1 and generic backend Node26 setting do
not override deployment-bound fra1/Python3.12. Both repos/configs suppress Git deployment;
frontend has no deploy hooks. Six required frontend env names exist in Production/Preview;
backend Production control names exist. Only two backend Preview rows were visible; no values
were revealed. Frontend Standard Protection/backend All Deployments remain verified settings.

Historical seven public checks: root200, docs/robots/sitemap404, three private/invalid paths404,
five security headers. Four additional credential-free requests (three GET/one HEAD), concurrency1,
no redirects/bodies, sampled protected URLs returning302to HTTPS Vercel SSO. Initial401/403-only
helper stopped on302; an explicit HEAD classified the permitted redirect, not a protection bypass.
These are earlier observations, not fresh checks or proof of application bearer authentication.

Earlier connector list_teams exposed only an unrelated scope; expected project lookups403.
Subsequent get_auth_user404and supported slug/known-ID consent404returned no authorisation URL.
No unrelated resources were substituted, link fabricated, access bypassed or secrets fetched.
Normal signed-in browser access superseded that metadata blockage; connector access stayed broken.
Original evidence directories and receipts remain unchanged. Exact pre-update report/register
copies are retained privately under .verification-local/hosted-compatibility-final/*.before;
prior detailed access/protection observations are preserved there rather than duplicated here.

## Repository preservation and acceptance

Branch frontend-update/HEAD1b4bde7, exact original68-path index binary/entries/staged patch,
407raw candidate inputs,75routes/90approved content-and-asset hashes,152-file scope and export
remain unchanged. Only this verification report, the existing gate register and required
AGENTS.md constraint log changed; all are outside candidate publication inputs. No application
code or approved documentation content changed. Focused hash/link/line/whitespace checks passed;
accepted application tests reused. Closing receipts are private in hosted-compatibility-final/.
Exactly one authorised catalogue data-plane POST and its incidental Production admission occurred.
No secret retrieval, direct Redis connection, inference, configuration/cloud change, Git publication,
remote CI/build/deployment/promotion/rollback or Phase8B.2 occurred. Phase8B.1 complete conditionally;
recheck retention/exact target immediately before promotion and eligibility immediately afterwards.
Stop before isolated source commit/publication until separately authorised.
