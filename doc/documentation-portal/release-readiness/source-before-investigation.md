# Hosted source-before investigation — 8 December 2026

Status: blocked; approval checkpoint. No further hosted execution is authorised.
Release remains `6cbc49fa2daf15c8082bbaccaedd8b4234d1cb06`.
Both `dpl_6cNaAREfmVxRMqW7W9fRy5NDafDA` and
`dpl_5bVDi8eUQZnwALDDFMhCDmdfZobX` remain ineligible for promotion.

## Established findings and limits

The precise hosted source failure remains **unresolved**. The confirmed diagnostic defect is the
verifier's bare `catch`: it discards the original exception and replaces it with a stage-only error.
The nested restoration catch also discards its exception. Earlier fault tests asserted only the
stage, so they could pass while losing the failing check, pathname and operating-system error.
No application correction is justified by the available evidence. Only deployment-recipe
diagnostic reporting has been corrected; no source hash, approval or budget has changed.

Read-only CLI66.5.0 `inspect <failed-ID> --logs --scope roomas-projects` recovered the full available
build log. Its nonzero exit reflects the failed deployment. The connector returned scope403;
the initial sandbox CLI attempt could not resolve the API hostname. The permitted network-enabled
CLI read succeeded without credential retrieval, authorisation changes or hosted writes.
The fresh log adds no underlying exception beyond the preserved historical log.

Evidence: [historical build log](../../../.verification-local/release-candidate/corrected-staged-build/build-latest.private.log),
[source inventory](../../../.verification-local/release-candidate/corrected-staged-build/failure-source-evidence.json),
[historical checkpoint](../../../.verification-local/release-candidate/corrected-staged-build/checkpoint.md).

## Exact source-before sequence

1. Derive repository root from the verifier URL; require actual cwd to equal root/web.
2. Reject stale attestation; read and hash the exact uploaded config; permit only the approved
   buildCommand overlay. Enforce Linux/Node24.22.3/npm11.19.1, Production flags, project identity,
   optional Git SHA and non-placeholder credential presence.
3. Read/hash the sealed source envelope; require407 unique inputs and75 routes; validate embedded
   canonical config/.gitignore against the envelope.
4. Restore committed web/vercel.json inside the disposable workspace. Restore .gitignore only
   if absent; an existing incorrect file is rejected rather than overwritten.
5. Emit source-before; for each407 input rows in envelope order, lstat the resolved file,
   reject a non-file/symbolic link, read bytes and require the approved SHA256.
6. Only after every row passes, synchronously execute Node with
   `node_modules/tsx/dist/cli.mjs scripts/release-inputs.ts verify ../release/frontend-candidate.json`,
   cwd=root/web, inherited managed environment,600s timeout and16MiB output bound.
7. Require successful child completion. The original source checker resolves its repository root
   from its own file URL, validates catalogue/traceability, membership and links, rehashes inputs
   and compares the sealed manifest. It performs no Git operation.
8. Backend validation/build/output/security/budgets/source-after/attestation follow only on success.

Hosted timestamps: command16:35:15.965UTC; runtime16:35:16.020; canonical-source16:35:16.126;
source-before16:35:16.128; failure16:35:16.140. No child output or successful source receipt exists.
The12ms interval is consistent with a file-loop failure; it cannot establish a pathname or exclude
a subprocess failure. Upload equality is not proof of materialised workspace equality.

## Environment comparison

| Area | Evidence and remaining uncertainty |
| --- | --- |
| Working directory/root | Hosted entry guard passed: cwd matched verifier-derived root/web. Metadata rootDirectory=null does not establish a physical path. Local relocated Linux tree passes. |
| Paths/structure | Uploaded inventory matches408/408 paths and SHA1 identifiers;3 critical files matched decoded bytes. Hosted materialisation, omissions or cache mutation of other files remain unobserved. |
| Git metadata | No Git call exists in either source check. Local integration passes with no .git directory. Optional hosted Git SHA guard passed or was absent. |
| Permissions/links | Remote inventory does not prove host permissions/parent links. Local missing file, wrong type, changed bytes, symlink, parent loop and real unprivileged EACCES cases fail closed with precise diagnostics. |
| Configuration | Config overlay and canonical-envelope guards passed on host. Config restoration completed before source-before; subsequent config hashing was not individually recorded. Local config restoration passes on success and source/child failures. |
| Manifest resolution | Envelope read/hash succeeded before hosted source-before. Child manifest path resolves relative to web; local real child passes in a relocated tree. Missing-manifest fault identifies the sealed relative pathname. |
| Runtime/subprocess | Hosted strict runtime guard passed. Local Node24.22.3/npm11.19.1 matches. Hosted CLI68.6.0 differs from client66.5.0; child CLI uses process.execPath and a relative tsx file. Missing module/nonzero exit/signal tests fail closed. |
| Cache/build machine | Hosted iad1,2cores/8GiB,restored cache from the first failed candidate;fra1 is the configured function region. Prior local integration used a fresh workspace. Cache-related workspace differences are a hypothesis, not a proven cause. |
| Dependencies | Hosted npm ci completed,466 packages/Next16.4.6. Local reused the earlier pinned offline Linux install; this is not a new clean dependency-install claim. No new dependencies were introduced. |

## Corrective diff

New private recipe directory: `.verification-local/release-candidate/source-before-investigation/`.
Historical recipes, payloads and receipts are unchanged.

- [Exact diagnostic diff](../../../.verification-local/release-candidate/source-before-investigation/diagnostic-reporting.patch)
  adds trusted check/relative-path/expected-result context, source progress receipts, operating-system
  exception name/code, child exit/signal/spawn details and configuration-restoration outcome.
- Arbitrary exception messages/stacks and child output are not published. Child exceptions use
  recognised static error labels/codes and approved source-path matches only. No environment values,
  credential values, absolute workspace paths or untrusted message fragments are logged.
- The original407 SHA256 checks and original source-checker invocation remain mandatory, before
  and after a full build. No fallback, changed source identity, relaxed approval or budget exists.
- [Diagnostic-only delta](../../../.verification-local/release-candidate/source-before-investigation/diagnostic-only.patch)
  adds an unconditional nonzero stop immediately after source-before. It cannot reach backend
  validation/build/output/attestation, even when source passes. This candidate cannot be accepted.

Example actual simulated diagnostic: stage=source-before,check=source-type,
path=web/app/layout.tsx,expected=regular file; no symbolic link,exception=Error/ENOENT.
Changed bytes report source-sha256 and the approved hash; unreadable bytes report EACCES.

## Local results

[Receipts](../../../.verification-local/release-candidate/source-before-investigation/local-results.json):
11/11 new diagnostic faults;45/45 existing fail-closed/runtime/security/budget tests;
2/2 diagnostic-only controls. Real original source/build/output integration passed with synthetic
credentials and the existing outbound Node network guard; no network attempt was recorded.
Both real source passes matched407 inputs;75 approved routes/15 assets remained intact.
Initial harness attempts corrected a hard-coded first manifest pathname and Linux identity handling;
their logs remain preserved separately. They do not establish hosted defects.

| LOCAL mocked-environment measurement | Bytes | Unchanged cap |
| --- | ---: | ---: |
| Documentation HTML |1,994,973|2,000,000|
| Search gzip |46,351|50,000|
| Static JavaScript gzip |238,026|250,000|
| Approved assets |380,008|500,000|

These are local results; no hosted budget or acceptance claim is made. Full adapter/function-bundle
attestation limitations and all existing release/recovery gates remain unchanged.

[Preservation verification](../../../.verification-local/release-candidate/source-before-investigation/final-preservation.json)
passed: original68-path binary index/entries/staged diff and clean approved release are unchanged;
952 historical evidence files retain their bytes. No application source was changed. Only this report,
the required instruction/manual notes and a new private diagnostic directory were written.

## Smallest proposed hosted execution — separate approval required

One diagnostic-only frontend Production-targeted `--skip-domain` candidate, using the same sealed
base407 inputs,75 approvals,canonical envelope and config overlay. Only the release helper differs
from the latest failed payload. Keep existing cache behaviour to investigate the observed conditions.
Use existing managed injection; no credential retrieval, env writes, settings changes, build retry,
backend request, catalogue admission, inference, promotion or recovery. Proposed cap:30 read-only
control-plane requests;0 candidate HTTP requests;0 catalogue admissions. Stop at the first failure.
An intentional diagnostic-stop is successful evidence collection, never release acceptance.

Sealed [recipe identities](../../../.verification-local/release-candidate/source-before-investigation/recipe-review.json):
recipe `93b117cb5588e21f3101e920d421be3be1db76f953a30d103a711f200e92d081`;
diagnostic-only helper `9544becf22152552adfc924acef2b0876beb05270a746dafd619530ca4dba4fc`.

Before any approved execution, independently recheck all payload hashes, source identity, CLI version,
existing project/root/protection/environment metadata, aliases and old-candidate retention; fail closed
on drift. Do not fetch secret values. No upload/build/deployment command below has been executed.

```powershell
$vc = 'C:/Users/rooma/AppData/Local/npm-cache/_npx/69f9afb961c37556/node_modules/vercel/dist/vc.js'
$review = Join-Path (Get-Location) '.verification-local/release-candidate/source-before-investigation'
$source = Join-Path $review 'diagnostic-source'
$config = Join-Path $source 'web/vercel.json'
$ceilingBefore = $env:GIT_CEILING_DIRECTORIES
$env:GIT_CEILING_DIRECTORIES = $review
try {
  # Conditional proposal only: requires separate one-candidate diagnostic approval.
  node $vc deploy --prod --skip-domain --json --no-wait --scope roomas-projects `
    --project prj_dqIeatR9h5QgnM2qxNdQn1aE2GU5 --cwd $source --local-config $config `
    --meta githubCommitSha=6cbc49fa2daf15c8082bbaccaedd8b4234d1cb06 `
    --meta githubCommitRef=codex/docs-release `
    --meta releaseRecipeSha256=93b117cb5588e21f3101e920d421be3be1db76f953a30d103a711f200e92d081
} finally { $env:GIT_CEILING_DIRECTORIES = $ceilingBefore }
```

Collect sanitised detailed logs, compare the exact failing path/check with the sealed input and stop.
If source-before passes, record that the old materialisation failure was not reproduced; do not infer
the cause or continue into a full release build. Any corrective hosted build needs separate approval.
No automatic retry, suppression of source-before or promotion of either failed candidate is permitted.
