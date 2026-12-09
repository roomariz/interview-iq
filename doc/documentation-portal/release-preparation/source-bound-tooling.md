# Source-bound release tooling assessment

7 December 2026, Europe/Berlin. Phase 8A local preparation. Branch `frontend-update`; HEAD `1b4bde7dd1079cf4fd814312245eec39d48cfeec` is the committed base, not the current release content. No remote execution or deployment authorisation.

## Confirmed discrepancies

`scripts/release-production.ps1` and helpers require clean committed application paths,
bind previous Preview receipts and use `git archive HEAD`. The frontend context includes only
web/, and `production.ps1` expects frontend/docs404, deploys both roles, writes Production
variables/protection and directly reads Production Redis. It is not safe for this candidate;
even its read-only preflight accesses cloud resources. It was neither run nor patched.

`web/scripts/docs/generate.ts` imports check.ts, which validates implementation/test/symbol
references and the root requirements document. A web-only source upload omits required build
references; `.vercelignore` excludes several of them. Phase 7's simple web-only upload advice
therefore needs this build-context qualification, without changing its local acceptance.

Git core.autocrlf=true would clean-convert eight approved CRLF Markdown files. Read-only
`git hash-object --path` proved the discrepancy. New `.gitattributes` preserves exact docs
Markdown bytes; all eight now clean-hash identically. The same rule protects hash-bound assets
from checkout conversion. No index or existing content changed.

## Small local solution and identity

`web/scripts/release-inputs.ts` snapshots sorted path/raw-SHA256/byte inventories for frontend,
build references, verification and unchanged backend compatibility. It rejects private/traversal/
linked inputs, refuses snapshot overwrite and verifies an exact saved envelope without reading
paths supplied by that envelope. It has no Git mutation, hosting or credential operations.
Generated outputs are rebuilt; private reports/envs/caches/unapproved content are not inputs.

Current local candidate: `iq-web-wt-b48b71d3f39ffb42e08455ab1a4d30ef595073fa0eb1dd624c9240d1f744d9f3`.
Counts: 141 frontend, 111 external build-reference,
42 verification and 96 backend-compatibility
entries; categories may overlap. Full private file list: `.verification-local/release-preparation/candidate-scope-reviewed.json`.
This raw-byte identity is not a commit, release approval, deployable artefact or hosted receipt.
Any later Git line-ending transformation of code changes its identity: regenerate/review the
candidate after checkout rather than normalising mismatches away. Docs byte approvals persist.

## Source → build → deployment procedure

1. After separate approval, create an isolated clean checkout from the recorded base. Copy only
   the reviewed frontend/necessary build-reference/verification changes; keep the original
   68-path index untouched. Never commit all staged audit material or copy the whole dirty tree.
2. Review exact diff for publication, secrets and scope, create a separately authorised commit,
   and regenerate/approve its byte inventory. Record base HEAD, local candidate and new commit
   separately. CI checks the exact new SHA; a PR merge commit is a different candidate.
3. Use a clean full verification checkout for tests. Use only declared frontend/build references
   in the controlled builder with pinned dependencies; root remains the monorepo context,
   existing frontend project rootDirectory=web. Do not remove docs:check or fake source files.
4. Proposed deployment path is a frontend-only Vercel prebuilt output. Build locally in that
   context only after explicit hosting/settings/secret-read approval; verify CLI/root/environment
   and output shape first. All reference source stays build-only. Reject backend functions,
   raw internal documents/secrets and unexpected public files in `.vercel/output`.
5. Bind source inventory, lockfile, toolchain, selected existing environment metadata, CLI/
   operator/procedure hash, public route hashes and full artefact hash to a reviewed plan.
   Verify immediately before upload; collect one-use attempt/immutable deployment receipt.
   No receipt guessing, automatic redeploy or promotion after an uncertain result.

[Vercel build](https://vercel.com/docs/cli/build) prepares Build Output API artefacts;
[prebuilt deploy](https://vercel.com/docs/cli/deploy#prebuilt) uploads that output. System
build-time variables and Preview/Production snapshots differ; never relabel a Preview build
as a Production build. Actual authenticated builder/receipt validation remains future work,
not a completed source-to-hosted attestation. No Vercel CLI is currently resolved on PATH.
