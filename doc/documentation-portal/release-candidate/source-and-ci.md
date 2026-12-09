# Source-manifest and CI readiness

## Phase 8B.2 committed source and remote publication readiness

Local release SHA`9a4eea10300613eaedd40dd16a93f04eafd73447` oncodex/docs-release;
parent`1b4bde7dd1079cf4fd814312245eec39d48cfeec`; tree`bbcf65de15eb3eb6335c7b2d8ddfd69ea82a5e55`.
The commit contains exactly the152approved changes atop the complete base repository; it is
not a152-total-file repository. Every407input Git blob and all90approved content/asset bytes
match the prospective envelope; source checker passes before/after commit and independent build.
Candidate`iq-web-wt-a06b6644c4e4981a09ee168c22e588bf43d3e85ce51508be7827e406d80fa0d4`;
manifestSHA256b5f366e2aba07354224db0d655abd09d45dce885a05249f5f7e7fdc953df6c1e.
The envelope's historical uncommitted-byte identity is retained; commit/tree/archive receipts
separately attest which committed bytes match it. Nothing is described as remotely published.

Existing CI workflow is committed: .github/workflows/ci.yml, nameCI, push/pull_request trigger,
Ubuntu24.04backend/frontend jobs, no deployment jobs or provider/Vercel credentials. A direct
push of this exact SHA should trigger eventpush; no manual dispatch or main merge is proposed.
Require BOTH jobs successful, event/headSha equal approved SHA, no unexplained skips, dependency
audits and toolchains reviewed, and verified-source-<SHA> artefact/source-commit.txt matching the
committed envelope and approved SHA. Retain runID/URL/logs/conclusions/artefact hashes privately.
Local19-command exact-source success does not establish a remote Actions pass.

Both committed vercel.json and web/vercel.json retain git.deploymentEnabled=false; Phase8B.1
browser evidence verified the two deployed project configs likewise and no frontend deploy hooks.
Thus no automatic Vercel Preview is expected for these two projects while suppression remains
in force. The push DOES trigger cloud-hosted GitHub Actions. Remote settings/other integrations
were not freshly queried in this local-only phase: recheck both project integrations/suppression
immediately before a separately authorised push; stop if changed or any deployment is possible
without explicit side-effect approval. No push, remote CI or hosted build occurred.

## Historical record retained below

7 December 2026, Europe/Berlin. Local working tree; no remote CI execution.

The reviewable input envelope is [frontend-candidate.json](../../../release/frontend-candidate.json).
It binds prospective Git-checkout bytes, file inventory,75 approved routes, frontend/config/lockfiles, external source
references, tests/build/release tooling and unchanged backend compatibility inputs. It excludes
itself to avoid a recursive hash. Its own SHA256 must be bound to the future commit/approval.

The checker validates approval hashes, assets, AST/links and source/symbol/requirement references
before accepting snapshots or comparisons. Verification reconstructs trusted paths from current
code, rather than following paths supplied by a saved envelope. Rejects missing/changed/extra
inputs, forged identity, private paths, traversal, symlinks, unapproved public assets and stale
approvals. Tests retain negative cases; export verifies raw bytes before and after copying.
Tests/fixtures/root scripts and deployment test modules are declared, not silently inherited.

## Distinct identities

- HEAD1b4bde7 is the committed base, not the current documentation release.
- Original68 staged paths/blobs/modes and staged patch remain independently preserved.
- Working-tree candidate is the exact current uncommitted raw-byte envelope saved privately.
- Prospective checkout candidate is a separately sealed uncommitted Git-clean byte representation;
  actual Git object comparisons prove ordinary-source conversion, while all90 approved inputs
  remain byte-identical. Both forms are locally verified; neither is an existing commit.
- Future committed candidate does not exist; its SHA and checkout bytes require fresh binding.
- Future deployed artefact does not exist; build output/environment/CLI/receipt need separate binding.

Git-clean differences in ordinary source are not content approval drift. They were verified
locally against actual Git clean-object hashes, then independently tested on Linux. In the future
isolated checkout use per-command `-c core.autocrlf=false` for checkout/staging, copy the declared
Git-clean files, preserve approved bytes and compare to the prospective envelope before commit.
Run checker before and after the authorised commit, and from a fresh clean checkout of that SHA.
Stop on approved-content conversion; never change approval hashes to make the check pass.
If the checkout bytes differ, stop and obtain a newly reviewed envelope; never silently reseal drift.

## Workflow

The local unstaged `.github/workflows/ci.yml` implements the reviewed proposal. Push/PR triggers,
contents:read, separate Ubuntu24.04 jobs; Python from.python-version, Node24, pwsh>=7.2, isolated
pinned pip26.3/backend install, pip check, manifests, ruff, complete mocked pytest, installed-graph
pip-audit; frontend npm ci, lockfile diff, reviewed-manifest verify BEFORE checks, lint/types,
content/examples/publication tests, complete Preview browser/accessibility/performance cohort,
Preview output check, independent Production build plus all-route indexing regression/output,
npm audit, reviewed-manifest verify AFTER checks and exact-SHA manifest artefact.
Checkout uses the event SHA; record GITHUB_SHA and compare Actions headSha before acceptance.
Do not confuse a PR merge revision with the separately approved push revision.

Local YAML parsing/structure and command-equivalent execution establish local readiness only.
Source-bound remote jobs remain mandatory after separately approved commit/push. No Actions
run is claimed; CI may reveal runner-specific differences or newly published advisories.
Keep no provider/Vercel credentials in workflow, no Production Redis, no deployment jobs.
