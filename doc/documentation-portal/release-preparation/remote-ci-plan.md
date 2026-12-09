# Remote CI execution plan

7 December 2026, Europe/Berlin. Phase 8A local preparation. Branch `frontend-update`; HEAD `1b4bde7dd1079cf4fd814312245eec39d48cfeec` is the committed base, not the current release content. No remote execution or deployment authorisation.

## Existing workflow and proposed change

`.github/workflows/ci.yml` triggers push/pull_request, not workflow_dispatch. It has separate
Ubuntu24.04 backend/frontend jobs, Node24, Python from.python-version, pinned pip requirements,
npm ci, ruff/pytest, frontend lint/types/units and Playwright production-build tests.
Build already runs docs generation/source checks; explicit output/security audit/evidence steps
are missing. It does not validate uncommitted local work. No workflow was triggered or edited.

[remote-ci-proposal.yml](remote-ci-proposal.yml) is a complete review draft, not active automation.
It retains existing action major versions and network-guarded synthetic fixtures; adds actual
runtime reporting/pwsh minimum7.2, isolated dependency/audit venvs, pip26.3 installer baseline,
explicit docs/output checks, npm/pip audits and a successful-source manifest artefact.
No Vercel/provider credentials, deployments, remote agents or Production Redis are used.
Actual audit findings must be assessed; never omit a failing advisory check for a green badge.

## Authorised execution proposal — NOT EXECUTED

1. Review/apply the draft in an isolated candidate checkout, not blindly over the original
   staged workflow/index. Explicitly approve selected commit/publication content first.
2. Record exact new commit SHA and manifest; approve Git push to a new `codex/docs-release`
   branch. Current configs set git.deploymentEnabled=false for both Vercel apps; verify hosted
   project/Git integration and branch deployment suppression before push, without changing
   settings implicitly. Push must not become an unauthorised deployment path.
3. After approval, `git push origin HEAD:refs/heads/codex/docs-release` in that isolated checkout
   triggers the push workflow. A PR is optional, not needed to dispatch CI; opening one is a
   separate publication action. Its synthetic merge SHA would need a separate source binding.
4. `gh run list --repo roomariz/interview-iq --workflow ci.yml --commit <approved-sha> --json databaseId,headSha,status,conclusion,event,url`.
   Select only the exact SHA/push event; `gh run watch <run-id> --repo roomariz/interview-iq --exit-status`.
5. `gh run view <run-id> --repo roomariz/interview-iq --json headSha,status,conclusion,jobs,url`;
   collect logs and `gh run download <run-id> --repo roomariz/interview-iq --name verified-source-<approved-sha>`
   into a new private evidence directory. Check both jobs, actual tool versions, test/skips,
   route/output/budget/audit results and candidate byte hashes against the reviewed checkout.

Git write access and Actions-enabled repository/minute availability are required; job token
needs contents:read and normal Actions artefact storage only. No paid resources proposed.
There is no supported current `gh workflow run ci.yml` path: manual dispatch requires a
workflow_dispatch trigger on the default branch and write access, according to
[GitHub documentation](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow).
Do not add a default-branch merge merely to obtain a run. Do not retry failed jobs automatically.

Acceptance: exact authorised SHA, both jobs successful,54expected frontend units (52retained
+2new),41browser cases, all75routes/output budgets, no unexplained skips or unresolved blocking
advisory. Backend live tests remain deselected; disposable Redis opt-ins may skip on remote CI,
with accepted Phase7realRedis evidence explicitly retained. Review actual counts, never assume.
This proposal has not been run remotely; local Phase7results remain historical by cohort/date.
