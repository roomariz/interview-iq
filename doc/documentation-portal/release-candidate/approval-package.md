# Phase 8B approval checkpoint

## Phase 8B.2 completed local checkpoint; next approval NOT granted

One authorised local commit now exists oncodex/docs-release:
`9a4eea10300613eaedd40dd16a93f04eafd73447`, parent`1b4bde7dd1079cf4fd814312245eec39d48cfeec`.
Message`feat(docs): publish approved documentation portal and source-bound release checks`;date2026-12-07T21:55:54+01:00.
Exactly152changed paths; all407input blobs/75article approvals/15assets verified; local exact-source
checks/builds/budgets pass. See [acceptance](acceptance-report.md) and [actual checks](verification-log.md).
WorktreeC:/Users/rooma/.codex/worktrees/docs-release/interview-iq is attached to this chat.
No push, remote CI, hosted build or deployment occurred; stop before Phase8B.3.

Next proposal requires separate explicit approval for this exact SHA's non-force push:

```powershell
git -C 'C:\Users\rooma\.codex\worktrees\docs-release\interview-iq' push origin 9a4eea10300613eaedd40dd16a93f04eafd73447:refs/heads/codex/docs-release
```

Destinationorigin/codex/docs-release; local origin URL matcheshttps://github.com/roomariz/interview-iq.git.
No remote existence/fast-forward claim: non-fast-forward rejection must stop, never force.
Expected side effect: .github/workflows/ci.yml workflowCI, eventpush, backend/frontend jobs.
Require exact headSha, both jobs green, correct installer/audit/test results and matching
verified-source-<SHA> artefact/source-commit receipt before accepting remote verification.

Both exact-revision Vercel configs disable Git deployments, agreeing with preserved hosted
checks; automatic Preview is not expected for the two existing projects if those controls
remain unchanged. Recheck integration/suppression before approved push; unknown/drifted side
effects require explicit approval. Do not equate Git publication with no cloud-side activity.
No main merge is needed; main remains configured Production branch, frontend-update unchanged.

Later separate gates/approvals remain: authenticated Production environment/backend pin and
pinned Vercel builder/output verification, exact frontend-only staged upload/bounded smoke,
then exact Production promotion and recovery/alias rechecks. Preserve known-good current frontend,
immutable backend, retention/protections and immediate-previous eligibility conditions. Older
bootstrap remains unsuitable; no recovery execution. No new catalogue/Redis/inference permission.

## Historical record retained below

7 December 2026, Europe/Berlin. Local preparation only. No deployment approval.

## Exact Git scope proposed

Base branch `frontend-update`; HEAD `1b4bde7dd1079cf4fd814312245eec39d48cfeec`.
Original68-path index is preserved byte-for-byte, with the original staged patch and entries.
Future branch: `codex/docs-release`. Commit message:
`feat(docs): publish approved documentation portal and source-bound release checks`.
Exact changed-file scope: [selected-paths.txt](selected-paths.txt), with full
[classification](release-file-manifest.md) and [original staged exclusions](original-index.md).
Full source/build envelope: `release/frontend-candidate.json`. It is a prospective checkout
snapshot, not an existing commit or deployment. Review its identity and hash before approval.

## Proposed commands — NOT EXECUTED

Use a new isolated worktree; never stage/unstage/reset the original index. Before these commands,
verify all selected files/hashes and that destination does not exist. The original source and
export paths are fixed in the private verification receipt, not discovered from arbitrary input.
No deployment operator is invoked. Scope list/envelope hashes must match the final receipts.

```powershell
$Repo = 'D:\workspace\Turing_College_exexercises\interview-practice-app\interview-iq'
$Candidate = 'C:\Users\rooma\.codex\worktrees\docs-release\interview-iq'
$Scope = Join-Path $Repo 'doc/documentation-portal/release-candidate/selected-paths.txt'
$Export = Join-Path $Repo '.verification-local/release-candidate/proposed-source'
$Receipt = Get-Content -Raw (Join-Path $Repo '.verification-local/release-candidate/proposed-export-receipt.json') | ConvertFrom-Json
git -c core.autocrlf=false -C $Repo worktree add -b codex/docs-release $Candidate 1b4bde7dd1079cf4fd814312245eec39d48cfeec
```

Then attach the new checkout to this chat with `create_attachment` (future authorised action).
The exact152-file export is already prepared locally; its path/hash/byte receipt is private.
Verify scope/envelope/export-receipt hashes against the closing receipt before copying.
Do not copy the full dirty repository or any internal reports/env files.

```powershell
foreach ($relative in Get-Content -LiteralPath $Scope) {
    $inputFile = Join-Path $Export $relative
    $expected = $Receipt.files | Where-Object path -CEQ $relative
    if (@($expected).Count -ne 1) { throw 'Scope receipt mismatch' }
    if ((Get-FileHash -LiteralPath $inputFile -Algorithm SHA256).Hash.ToLowerInvariant() -cne $expected.sha256) { throw 'Source drift' }
    $outputFile = Join-Path $Candidate $relative
    New-Item -ItemType Directory -Force -Path (Split-Path -Parent $outputFile) | Out-Null
    Copy-Item -LiteralPath $inputFile -Destination $outputFile
    if ((Get-FileHash -LiteralPath $outputFile -Algorithm SHA256).Hash.ToLowerInvariant() -cne $expected.sha256) { throw 'Copy drift' }
}
```

```powershell
# Run from the isolated checkout after exact scoped copy; $Scope is the reviewed fixed list.
Push-Location (Join-Path $Candidate 'web')
npm ci
npx tsx scripts/release-inputs.ts verify ../release/frontend-candidate.json
Pop-Location
foreach ($relative in Get-Content -LiteralPath $Scope) {
    git -c core.autocrlf=false -C $Candidate --literal-pathspecs add -- $relative
    if ($LASTEXITCODE -ne 0) { throw 'Scoped staging failed' }
}
git -c core.whitespace=cr-at-eol -C $Candidate diff --cached --check
git -C $Candidate diff --cached --stat
# Compare exact staged paths and blobs to scope + manifest; review full diff and secret scan.
git -C $Candidate commit -m 'feat(docs): publish approved documentation portal and source-bound release checks'
git -C $Candidate rev-parse HEAD
```

Run the checker after commit and again in a fresh checkout of that exact SHA with autocrlf=false.
Require no staged/unstaged candidate-source drift. Compare every approved content/asset byte to
its original approval. Save base SHA, raw working-tree ID, prospective-checkout ID, manifest hash,
selected-list hash, final commit SHA and tests separately. Any discrepancy stops publication.
The original index must still match its saved binary/entries/patch; never reuse it as commit scope.

## Push and remote CI — separate approval

First perform the separately authorised read-only Vercel/Git-integration check below. Confirm
Git deployment suppression for both existing projects; stop before push if it could deploy.
Origin is locally confirmed as `https://github.com/roomariz/interview-iq.git` (no remote access).

```powershell
git -C $Candidate push origin HEAD:refs/heads/codex/docs-release
# Push triggers .github/workflows/ci.yml, name CI. No manual dispatch/default-branch merge.
gh run list --repo roomariz/interview-iq --workflow ci.yml --commit <approved-sha> --json databaseId,headSha,status,conclusion,event,url
gh run watch <verified-run-id> --repo roomariz/interview-iq --exit-status
gh run view <verified-run-id> --repo roomariz/interview-iq --json headSha,status,conclusion,jobs,url
gh run download <verified-run-id> --repo roomariz/interview-iq --name verified-source-<approved-sha> --dir <new-private-evidence-directory>
```

Inspect both jobs, actual toolchains, tests/skips, advisory results and exact source envelope.
Downloaded manifest must equal the reviewed manifest; run headSha must equal the approved SHA.
PR merge commits need separate binding. Preserve logs, run ID and artefact hashes privately.
No remote CI result is inferred from local results; do not retry failed jobs automatically.

## Authorisations still required

1. Exact selected copy/staging/local commit in the new isolated worktree, preserving original index.
2. Read-only hosted scope was authorised in Phase8B.1. Execution is blocked by connector403
   for `roomas-projects`; restore normal access and complete the already-authorised
   [remaining checks](hosted-verification.md). This is an access blocker, not pending read approval.
3. Push of the exact reviewed new SHA to `origin/codex/docs-release` and its source-bound CI run,
   only after Git deployment suppression is verified. No PR/main merge is included.
4. Authenticated hosted builder/settings/secret access and bounded candidate deployment/smoke
   require their own later approval. Current local Next build is not hosted builder verification.
5. Production staging/promotion/rollback/settings changes remain unauthorised and require a
   later exact artefact/target approval after all mandatory gates clear. No Phase 8C.

Audible screen-reader/physical braille testing is recommended future work under the user's
explicit acceptance revision; it is not a remaining mandatory gate or a claimed human pass.
All other pre-release gates, including hosted controls, eligible rollback, exact-source remote CI,
source-to-hosted-builder binding and candidate smoke, remain mandatory and open.
See [actual verification and measurements](verification-log.md) and [acceptance](acceptance-report.md).

## Phase 8B.1 checkpoint update - 7 December 2026

Public root availability/security headers and sampled404boundaries are verified. Project,
current deployment/domain association, backend/Preview protections, environment metadata,
Git deployment suppression, eligible rollback target and hosted builder settings remain
unverified because both project lookups returned403forbidden. Do not push merely because
local vercel.json disables Git deployment: actual hosted integration is still unknown.
The exact152-file scope/export and candidate identities are unchanged. No staged/committed/
pushed/remote-CI/deployed revision exists. See [actual acceptance](hosted-verification.md).

## Signed-in browser checkpoint - 7 December 2026

The user's browser confirms correct personal Hobby ownership, Owner role, project/domain/current
Production identities, expected frontend build settings, Node24/fra1, Python3.12/fra1 backend,
required Production environment names, connected repository and git.deploymentEnabled=false
in both deployed configs. Frontend working branch is frontend-update; Vercel Production branch
is main; the current CLI deployments can carry feature-source metadata. Preserve that separation.
Connector authorisation is still403/404; normal browser access is a separate verified channel.
Sampled backend/immutable URLs redirect to Vercel authentication without credentials or bypass.
Rollback candidate/action metadata is identified privately; known-good compatibility remains open.
Before a future explicitly approved push, retain both Git suppression configs in the exact new
revision. No commit/push/CI permission is implied. Origin/credential/admission agreement, any
backend Preview completeness, rollback compatibility, actual hosted builder/artefact and candidate
smoke gates remain pending. See [current findings](hosted-verification.md). No Phase8B.2.
