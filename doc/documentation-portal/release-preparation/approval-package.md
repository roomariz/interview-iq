# Release-candidate approval package

7 December 2026, Europe/Berlin. Phase 8A local preparation. Branch `frontend-update`; HEAD `1b4bde7dd1079cf4fd814312245eec39d48cfeec` is the committed base, not the current release content. No remote execution or deployment authorisation.

## Proposed scope and identity

Preparation only. Existing branch frontend-update/base HEAD1b4bde7;68-path staged index and
extensive pre-existing work retained. Current raw-byte candidate is `iq-web-wt-b48b71d3f39ffb42e08455ab1a4d30ef595073fa0eb1dd624c9240d1f744d9f3`.
It is uncommitted and must not be labelled as the contents of HEAD or an approved deployment.
Review [exact scope](frontend-scope.md), private candidate-scope-reviewed.json, [source procedure](source-bound-tooling.md)
and [CI draft](remote-ci-proposal.yml). Do not publish internal reports/staged audits wholesale.

Recommend one frontend-only documentation release against the unchanged compatible backend.
No backend rollout, contract/scoring/provider/admission modification, Redis access or env change.
Expected public docs are https://interviewiq-lemon.vercel.app/docs plus its74approved suffixes;
all75exact URLs are in candidate-scope-reviewed.json. Root app remains the same public entry point.

## Approval sequence — commands are proposals, never execution permission

1. Human completes [AT checklist](screen-reader-checklist.md). Explicitly approve
   [indexing proposal](indexing-policy.md): Production75docs+root indexable,76-entry sitemap,
   trusted Production canonicals; Preview/private exclusions retained. Alternatively approve
   a deliberately noindex release. Metadata implementation then needs fresh build/budget tests.
2. Approve a selected-source local commit in a NEW clean isolated checkout, leaving this
   index untouched; approve the exact resulting diff and byte inventory. Do not commit just
   for an identifier. Apply approved CI proposal there; snapshot changes require renewed review.
3. Separately approve push/remote CI as [planned](remote-ci-plan.md), after confirming Git auto
   deployment suppression. Bind successful run to exact SHA and compare downloaded manifest.
4. Approve read-only personal-project/domain/protection/env-NAME/rollback-target preflight.
   No decrypted values or downloads are included. Current protection/rollback state is unknown.
5. Only after those gates pass, approve the frontend builder settings/secret access and a
   pinned Vercel CLI. In a declared isolated monorepo context linked ONLY to the verified
   frontend project/rootDirectory=web, proposed commands are `vercel build --cwd <context>`
   for matching Preview settings, then `vercel deploy --prebuilt --cwd <context> --scope roomas-projects`.
   These require explicit protected-Preview deployment authorisation; verify output root,
   project/environment and no public backend/private files before upload. No implicit link/create.
6. For Production, use an independently approved Production environment snapshot and
   `vercel build --prod --cwd <context>`, then proposed staging command
   `vercel deploy --prebuilt --prod --skip-domain --cwd <context> --scope roomas-projects`.
   Bind exact source/artefact/CLI/config/approval hashes; collect one-use immutable receipt.
   Run [bounded staged checks](hosted-protection-plan.md). A Preview artefact is not a Production
   artefact; source equality does not imply matching embedded environment settings.
7. Separate final approval for `vercel promote <verified-frontend-candidate-id> --scope roomas-projects`.
   Only use after owner/project/target/root/config/protection and [recovery target](rollback-plan.md)
   are confirmed. Post-release smoke uses the approved90-attempt ceiling, no inference/load.

No Vercel CLI is currently available on PATH; actual CLI version/options, build adapter/root,
environment handling and prebuilt output/receipt verification must be proven in the approved
staging context. This package establishes a reviewable procedure, not a fully tested deployer.
Do not run the old two-role/docs404 release operator. Current plans/receipts authorise nothing.

## Risk and remaining gates

Local runtime risk is limited by unchanged app/backend and retained full regressions; release
operational risk is material until AT, CI, indexing choice, source/builder binding, current
hosting protections and eligible rollback target are cleared. HTML margin remains only5,992
bytes, so approved metadata work must be measured. Live AI quality is separately tracked,
not waived and not intrinsic to the unchanged-AI docs-only rollout.
Retain sanitised source/build/artefact/route hashes, toolchain/audits, CI SHA/run IDs,
environment-name/protection snapshot, operator approval, one-use attempt and deployment/alias
receipts, smoke counts, rollback target and human AT task results privately. Stop on any drift.
No commit/push/CI/deploy/promotion/rollback/paid action is requested implicitly by this package.

## Phase 8B superseding decision — 7 December 2026

The user approved local Production indexing implementation and explicitly replaced mandatory
human audible/braille testing with comprehensive browser accessibility verification. Human
checks remain recommended future work; none was claimed passed. Preserve this document as
historical preparation. Current [acceptance](../release-candidate/acceptance-report.md) and
[approval checkpoint](../release-candidate/approval-package.md) govern the remaining actions.
All other release safeguards and external authorisation gates remain unchanged.
