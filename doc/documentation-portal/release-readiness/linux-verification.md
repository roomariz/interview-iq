# Linux CI readiness and verification

7 December 2026, Europe/Berlin. `frontend-update`, source base `1b4bde7dd1079cf4fd814312245eec39d48cfeec`. Unreleased working tree; assisted self-review, not independent certification. Raw evidence: `.verification-local/release-readiness/` (excluded from publication).

Ubuntu24.04 WSL2, Linux6.18.58.1/glibc2.39, Python3.12.3, privately extracted official
checksum-verified Node24.22.3 and PowerShell7.7.0. Disposable `/tmp` mirror uses the current
working files and separate Git metadata/venv/node_modules. Fresh pinned pip install and npm ci;
no system package/configuration mutation. Official portable tool/package hashes retained.

Full Linux backend: **682passed,0skipped,3deselected,2warnings**. Real Redis variables enabled.
Separate58-test Redis/isolation cohort overlaps that total. Frontend fresh-install lint,
type generation,52units, static generation/build/output checks passed. Final browser result
is recorded in [regression](automated-regression.md), with Chromium build1255 installed privately.
Case-sensitive imports, shell/Python paths, documentation assets/source checks and search run
on the native Linux filesystem, not Linux tools over Windows node_modules.

Existing CI uses ubuntu24.04, Python from.python-version, Node24, npm ci and Playwright
install --with-deps chromium. The local run additionally supplies portable pwsh required by
an existing unconditional recovery fixture; initial missing-pwsh failure is preserved and was
resolved without changing tests. An old private apt package list404 was fixed with refreshed
private metadata. Node22 was not silently accepted as the requested Node24 baseline.
CI's installer bootstrap should be audited/upgraded before release; the disposable pip24
bootstrap advisories were removed by updating only that verification venv to pip26.3.

No remote workflow was triggered. Current candidate is uncommitted; historical remote outcomes
do not establish this candidate. Required next step is separately authorised source-bound push
and green complete Linux jobs, with exact commit, skips, logs, lockfile and artefact hashes.
