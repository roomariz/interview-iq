# Sealed prebuilt release assessment - 8 December 2026

## Recommendation and feasibility

Recommend one path: **exact approved source -> credential-free Linux standalone Vercel build ->
sealed complete Build Output API inventory -> one protected Production-targeted prebuilt candidate ->
genuine runtime validation and bounded smoke -> separately approved promotion**.
This is conditionally feasible without application-source or hosted-setting changes. It is not yet
execution-ready: the full adapter build/output,late-bound credential injection and revised acceptance
boundary remain unverified. No build,secret retrieval,hosted API operation or deployment ran in this
assessment. No existing requirement is silently waived; proposed revisions below need approval.

Do not continue the root-config fingerprint loop. Prebuilt upload avoids another hosted source build;
all source checks instead bind the actual local compilation and complete packaged output. Vercel
supports local/CI Build Output API generation and prebuilt upload; standalone output contains function
dependencies within .vercel. [Build documentation](https://vercel.com/docs/cli/build),
[prebuilt deployment](https://vercel.com/docs/cli/deploy#prebuilt).

## 1. Exact CI-approved source and evidence reuse

Pin release6cbc49fa2daf15c8082bbaccaedd8b4234d1cb06,not the development branch/working tree.
Keep envelope SHA256d873acbbebf2b9c144a11c9deac7b7792e55d6ea74e30a55d9059b87d9c56919,
407 input hashes,75 article approvals,15 assets and111 external references unchanged.
Materialise only the sealed407 Git blobs and original envelope into a fresh disposable build context;
do not upload a full checkout,private docs,an old diagnostic context or the dirty68-path index.

Reuse CI47932351516/artefact16111465097:both exact-SHA jobs passed,57frontend units,44Preview browser
cases,4Production indexing cases,652backend cases and accepted Redis/live exclusions. The approved
two-file keyboard correction is already included. No audit,full regression or CI rerun is requested.
CI ZIPcb5a5060... binds the committed source envelope;it is not a deployable frontend package.
Reuse later local source/build/output checks and58guard cases as historical support. Only the new
credential-free adapter/output boundary and any resulting differences need focused validation.
[Existing evidence](../../../.verification-local/release-candidate/remote-ci-correction/final-preservation.json).

## 2. Immutable source versus administrative configuration

The build context retains every original committed byte,including both vercel.json files. Existing
source checker must run immediately before/after npm run build and again after adapter completion.
Any input drift,including root configuration drift,still stops the local build;there is no root
hash exception,JSON-equivalence fallback or reconstruction of unknown contents.

Place local .vercel/project.json,non-secret target declaration,tool/cache directories and the separately
hashed operator config outside the407-input inventory. The source verifier already permits generated
.vercel/.next/docs projections without treating them as source. Permanent project settings stay intact.
Use the existing CLI's external --local-config only for a reviewed buildCommand wrapper invoking the
original source checker,build and output checker. Committed web/vercel.json remains unchanged.
This local priority is supported by recovered66.5.0 code;hosted materialisation is no longer involved.

The upload directory contains only sealed output,non-secret association and a canonical frontend
config copy. No backend source,root FastAPI config,.env file or release diagnostic helper is uploaded.
The canonical build/input evidence stays private and separate from that deployable directory.

## 3. Sensitive-variable limitation and secure runtime injection

The original prebuilt attempt never built:Production pull produced literal[SENSITIVE] for
BACKEND_API_SECRET,BACKEND_VISITOR_SIGNING_KEY and BACKEND_PROTECTION_BYPASS_SECRET. Its mandatory
local secret-strength/separation check correctly failed. This was an assurance-placement blocker,
not evidence that application compilation intrinsically requires those values. Do not retry pull,
decrypt,rotate,downgrade protection,copy old environment files or use those markers as credentials.
[Original receipt](../../../.verification-local/release-candidate/production-build/acceptance.json).

Keep all backend credentials **absent** locally. Source POST -> proxyInterview -> backendConfig
reads process.env during an actual request;there is no module-level credential validation. The
same code retains32-byte strength,separation,HTTPS/trusted-origin,bypass and fail-closed503 checks.
next.config.ts supplies no env embedding map. This is source-level feasibility;the actual packaged
server must still demonstrate dynamic lookup with no credential literals or overrides.
[Exact-source inspection](../../../.verification-local/release-candidate/prebuilt-assessment/source-assessment.json).

Existing protected Production project variables remain platform-managed. Function configuration
adds to project environment variables;omit backend keys from .vc-config.json.environment,vercel.json
env/build.env and upload --env/--build-env flags. Thus no local value can shadow the existing secrets.
Secrets are write-only;legacy Sensitive values retain protection. No policy conversion is proposed.
[Secret policy](https://vercel.com/docs/environment-variables/sensitive-environment-variables),
[function environment contract](https://vercel.com/docs/build-output-api/primitives#serverless-function-configuration).

Metadata alone cannot prove genuine values. After separately authorised staging,require unchanged
Production env versions/pin receipt and one protected candidate providers POST. The unchanged server
validator then checks real values,and successful backend auth/visitor identity/protection bypass
provides end-to-end evidence. Save status/flags/cookie attributes,never values. This request consumes
one incidental Production quota/lease admission;it needs explicit fresh approval and no inference.
It replaces neither backend tests nor the later complete candidate acceptance checks.

## 4. Build-time and runtime environment separation

| Requirement | Build | Protected candidate runtime |
| --- | --- | --- |
| VERCEL_ENV | Explicit production declaration;verify canonicals/robots/headers | Genuine Production target/system metadata |
| VERCEL_TARGET_ENV/project ID | Non-secret intended-target declaration in admin settings | Verify actual deployment identity/target |
| Git SHA | Verified407 blobs + exact source marker | Bound upload receipt/metadata;metadata alone is not proof |
| Production origin | Source constant https://interviewiq-lemon.vercel.app | Correct canonical domain;candidate still SSO-protected |
| BACKEND_API_URL/TRUSTED_ORIGIN/ALLOW_SESSION_API_KEYS | Absent;not needed for static docs compilation | Existing Production configuration;immutable origin/opt-in gate |
| Three protected backend credentials | Absent;no marker or fake substitute | Existing genuine secrets injected and validated on request |
| Provider/user keys | Absent | Ephemeral user session only;no live calls in release checks |
| Generated deployment URL/OIDC/deployment ID | Do not invent genuine platform values | Platform-managed;check adapter requirements before accepting output |

Prebuilt frameworks may depend on system variables unavailable at build time. App code uses
VERCEL_ENV for indexing;it does not use a generated deployment URL/OIDC token. The pinned adapter
and any skew/deployment-ID requirement still need output inspection. Missing framework requirements
are blockers,not permission to spoof a dpl_ identity. [Platform caveat](https://vercel.com/docs/cli/deploy#prebuilt).

## 5. Actual deployable output and fixed budgets

Use Linux Node24.22.3/npm11.19.1,CLI66.5.0 and its pinned @vercel/next31.0.1. Preserve web lockfile
pins,including Next16.4.6. Recovered CLI package/importer pins establish selection,not a successful
Linux adapter installation. Use an isolated cache;never repair the earlier Windows cache permissions.
vercel build --prod --standalone is the intended packaging operation. No output currently exists for
this release from a successful full Vercel adapter build;raw .next is insufficient.

Run the original docs output checker and methods;then map every approved public projection to the
actual adapter output/config routes. Require byte equality or stop for review. Hash every deployable
regular file,relative path,type/mode and contained link target;reject dangling/escaping links,devices,
unexpected functions,Python/backend resources,raw private sources,.env files and secret overrides.
Bind the entire .vercel/output tree and a sealed archive,not just .next/static or observed chunks.
Check function runtime/handler/maxDuration/fra1/size and routing/security/cache rules. Packaging may
include legitimately required server code;only static/client projections must be publicly safe.

| Unchanged budget/method | Historical exact-source bytes | Required new packaged-bound result |
| --- | ---: | --- |
| Aggregate75documentation HTML <=2,000,000 |1,994,973|Measure new build;bind all75 served projections |
| Search gzip <=50,000 |46,351|Same gzip method;bind actual shipped search index |
| Sum gzip of ALL shared static JS <=250,000 |238,026|Include all matching chunks;no sampled subset |
| Approved15assets <=500,000 |380,008|Exact approved membership/bytes |

No budget is raised,no route is removed,and historical values are not new adapter/hosted measurements.
Fresh workspace + no secret input + bounded tracing/output inventory + runtime-env lookup inspection
replace impossible local comparison against unavailable real secret strings. Retain private/public
canary and credential-shape checks. Existing runtime/dependency audits are reused;only new toolchain
provenance and packaging differences need focused checks. No independent certification is implied.

## 6. Source -> output -> staged deployment binding

Seal one receipt containing release/envelope/407 input identities,lockfile/tool/adapter versions,
operator/admin config hashes,public build-target declaration,output inventory/archive digests and
all four measurements. No secrets or environment values enter it. Recheck all bytes immediately
before one-use upload;any change creates a different candidate and requires review.

Use deploy --prebuilt --prod --skip-domain against existing roomas-projects/interviewiq. No hosted
application source build or post-upload source-restoration helper runs. Keep direct directory
association,explicit project/scope and native --prebuilt --dry inventory confirmation;66.5.0 code
supports prebuilt dry enumeration and rejects mismatched builds.json targets. This combination has
not yet been executed against a real Next package. Inspect the dry-selected .vercel/output path.

Retain a one-attempt command/response and immutable deployment ID;bind artifact digest via metadata
and independently inspect source/resource/delivered-file evidence. Metadata is operator testimony,
not a server-signed full-bundle hash. Verify available uploaded file identifiers and all public
asset/projection checksums,plus actual frontend function resources. Any missing mandatory evidence
stays a gate. The accepted limitation on checksumming Vercel's final platform wrappers remains
explicit;do not relabel a pre-upload complete artifact hash as a complete final hosted-bundle hash.

## 7. Backend,protection and recovery compatibility

No backend deployment/provider/auth/quota/lease change is needed. Retain trusted immutable backend
https://interviewiq-51ayc40sg-roomas-projects.vercel.app and existing key opt-in. Before upload,
freshly recheck safe configuration/version metadata,owner/Hobby,protection,aliases and retained
recovery pair;last saved metadata is evidence of the prior check only. No secret-value endpoint.
Require anonymous candidate root/robots/sitemap to be denied by existing Standard Protection before
any authenticated smoke;do not alter protection or create/read bypass credentials. Use owner SSO.
Propose fresh bounds:60control-plane reads,250candidate requests,one providers admission,concurrency1,
no retries/inference/direct Redis. These are future approval limits,not current permission.

Reuse exact-SHA CI/browser acceptance;run only mandatory hosted route/header/indexing/protection/
delivered-byte and focused intercepted interview checks. Backend runtime proof must precede promotion.
Last observed Production frontend dpl_3ScpABJWWL13FuEasgtJEutKgupu and backend
dpl_UmYLWUXPSpacpj3Yj4bg3wc3MRd3 remain the intended compatibility/recovery pair. Recheck retention,
permissions,backend/env compatibility immediately before any separately approved promotion,and
immediately-previous Production identity afterwards. New rejected candidates are never recovery targets.
No automatic promotion/recovery or reuse of the old two-role/Redis-reading production operator.

## Explicit acceptance revisions proposed - not yet approved

| Existing requirement | Proposed equivalent safeguard and trade-off |
| --- | --- |
| Genuine secrets validated locally before build/upload | Keep them absent;validate unchanged real runtime code via protected staged request and stable env metadata before promotion. Moves proof later;staged creation must precede it. |
| Hosted407-input source-before/source-after and build attestation | Same full checks around actual local compilation and after packaging,plus complete output binding and staged receipt. No host source build exists to attest;trust shifts to sealed local builder/operator. |
| Hosted projection-only resource/budget attestation | Complete pre-upload Build Output inventory + actual measurements + delivered-byte/resource checks. Final proprietary wrapper checksum limitation remains qualified. |
| Scan output against actual build-injected secret values | No secret acquisition/input,clean sealed context,bounded output traces,no env overrides and dynamic runtime lookup inspection. Direct real-value comparison is impossible;runtime auth proof remains mandatory. |
| Platform build-time environment provenance | Explicit non-secret Production declaration + original output/indexing checks + target-matched builds.json and actual staged identity. Generated system-variable dependencies must be absent or satisfied through documented mechanisms. |
| Fixed source config must select verification wrapper | Keep committed config bytes;separately hash external local buildCommand wrapper/admin settings. No permanent setting or application change. |

These revisions are boundary changes,not completion claims. All authentication,source/publication,
accessibility,performance,private-data,backend and recovery requirements remain. If revisions are
declined,the prebuilt path remains blocked;do not downgrade secrets or skip root verification.

## Exact remaining blockers and next approval

1. Approval of the explicit revisions and hashed local recipe/admin manifest;this assessment is not that approval.
2. Isolated native Linux66.5.0/@vercel/next31.0.1 toolchain/cache and a successful credential-absent
   standalone build with407 checks before/after actual compilation and after adapter completion.
3. Complete output/routing/environment-lookup/no-overrides inspection,all four new measurements,
   sealed artifact inventory/archive and correct prebuilt dry selection;no such accepted package yet.
4. Fresh metadata/protection/recovery checks,one separately approved staged upload and protected
   genuine-runtime/authentication/delivered-output proof,including explicit one-admission approval.
5. Supported existing operator authentication for the same Linux upload CLI,without exporting tokens.
   Current confirmed CLI authentication is Windows;Linux availability is unverified. If absent,stop
   for separately authorised operator setup;do not copy credentials or assume cross-OS output portability.
No extra CI push,audit rerun,secret retrieval,source correction or hosted diagnostic is recommended.
Next smallest action:approve revisions and one scoped local packaging validation only. A candidate
upload is a later exact-artifact approval checkpoint. [Conditional commands](sealed-prebuilt-procedure.md).
