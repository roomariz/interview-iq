# Dependency security remediation report

Registry/advisory investigation: 4–5 December 2026. Local frontend tooling changes only.
No force upgrades, advisory suppression or runtime/provider changes.

## Findings and minimal fixes

| Package / installed before | Advisory / actual severity | Exposure conditions | Patched / installed after |
| --- | --- | --- | --- |
| cross-spawn 7.0.6 | CVE-2026-137199 / GHSA-ghv9-86vm-4v8m, critical | Windows untrusted arguments routed through cmd.exe/batch files | Fixed 7.1.0; compatible resolved update 7.1.2 |
| cross-spawn 7.0.6 | CVE-2026-137198 / GHSA-m6qr-m48x-3xhh, high | Windows argument injection from incorrect backslash escaping | Fixed 7.1.0; installed 7.1.2 |
| minimatch 11.0.9 | CVE-2026-141514 / GHSA-3924-r96c-gp9w, low | Untrusted options can poison process-local matcher-cache decisions | Fixed/installed 11.0.10 |

Primary sources: [cross-spawn command injection](https://github.com/advisories/GHSA-ghv9-86vm-4v8m),
[argument injection](https://github.com/advisories/GHSA-m6qr-m48x-3xhh) and
[minimatch cache issue](https://github.com/advisories/GHSA-3924-r96c-gp9w).

## Dependency paths and deployed exposure

cross-spawn is transitive through eslint@9.39.5, a development dependency.
The affected minimatch instance is nested under eslint-config-next → typescript-eslint.
Both lock entries are development-only. No active interview route invokes these tools.
The Windows conditions are a build/developer concern; they are not demonstrated in
the deployed request path. Current remote artefacts were not inspected, and the local
patch does not update an existing deployment. No blanket hosted-security certification
is inferred from development-only classification.

The newly recorded minimatch advisory appeared in the later registry audit; it was
not caused by the cross-spawn version update. Both fixes satisfy existing dependency
ranges. The exact package comparison against the preserved index found only these
two changed package entries; root dependency pins and all other entries are unchanged.
The compact lockfile representation is retained.

## Commands and verification

`npm update cross-spawn --ignore-scripts`, followed by the separately investigated
`npm update minimatch --ignore-scripts`, applied the compatible resolutions.
The initial sandbox audit failed DNS; authorised registry calls succeeded.
Final full `npm audit --json` reports zero vulnerabilities in all severity categories.
Saved evidence: audit-authoritative.json, dependency-update.log, audit-final.json,
minimatch-update.log and audit-remediated.json under `.verification-local/docs-expansion/`.

The isolated benchmark dependency installation used npm ci --ignore-scripts with
the remediated lockfile: 465 packages added, 466 audited, zero vulnerabilities.
It is a fresh frontend dependency installation, not a Linux CI or backend install.

Final lint/types/unit/build/browser and lock-consistency results are in the
[verification log](documentation-phase-4-verification-log.md). Existing deprecation
warnings and external Redis/live-provider gates remain separately recorded.

No unresolved known npm advisory remains in the audited graph. This does not claim
that every package or every future advisory is risk-free.
