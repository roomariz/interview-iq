# Documentation Phase 5A acceptance report

7 December 2026, Europe/Berlin. Local working tree `frontend-update`; source base `1b4bde7dd1079cf4fd814312245eec39d48cfeec`.

## Decision

**Phase 5 COMPLETE LOCALLY; Phase 5A accepted.** All mandatory local criteria pass.
This is self-review, not independent certification or hosted release approval.
Phase 6 has not begun. No commit/push/deployment/inference/Production change.

All 65/75 reviewed pages remain statically published locally. The remaining ten
are unpublished. All canonical content/assets, source approvals and technical
examples are preserved. All 68 staged paths remain byte-for-byte unchanged.

## Acceptance evidence

| Requirement | Final result |
| --- | --- |
| HTML ≤2,000,000 bytes | 1,858,695; 55.45% reduction, 141,305 bytes headroom |
| Search gzip ≤50,000 bytes | 41,149; 33.62% reduction, 8,851 bytes headroom |
| Other existing budgets | JS 227,397/250,000; assets 380,008/500,000; browser latency/CLS/decoded JS pass |
| Original browser failure | Index-size cause resolved; unchanged isolated test and full 36-case suite pass |
| Frontend units / lint / types | 48 passed, lint and types pass |
| Content / publication / source alignment | 65 approved hashes, ASTs, links, refs, assets, examples and output canaries pass |
| API / scoring examples | 15 fresh Python tests plus frontend example tests pass |
| Search quality | All65 membership/text extraction exact; corpus + all-heading ranking/href/excerpt oracle passes |
| Accessibility | 24 automatic scans, zero violations; two homepage non-text contrast incompletes retained |
| Production build | Successful after exact restoration of paired reference experiment |
| Security / dependencies | npm audit zero advisories; lock/dependency declarations unchanged |
| Application regression | Mocked workflow, proxy/FastAPI and session/privacy browser checks pass |
| Index preservation | 68 staged paths; exact binary patch matches original |

## Closing pass 1 — performance and functional completeness

Recomputed all 65 built-file bytes and gzip/asset totals using original definitions.
Inspected the full browser results, search equivalence/corpus, source/example checks,
navigation/copy/TOC/theme/no-JS/keyboard tests and restored production build.
Budgets and page inclusion are unchanged. No assertions, timeouts or tests weakened.
The paired initial-JS increment of 6,044 bytes also closes its local comparison gate.

## Closing pass 2 — technical integrity

Separate integrity review compares start/end file hashes and exact staged binary
patch; all canonical documentation and assets are unchanged. Hash/AST checks remain
at build and render boundaries; static HTML contains complete articles, technical
tables/code/diagrams/anchors and source/revision metadata. The packed string is only
a Flight transport representation; expansion occurs during server rendering.
Search term membership/ranking is preserved and all 65 extracted original contexts
match canonical text. No private prompts, canaries, operational files or credentials
are added to public output. Runtime contracts/backend/security controls are unchanged.
Closing checks and task-owned file inventory are saved in closing-checks.json.
These are two separate agent assessment passes, not two independent human reviewers.

## Capacity and remaining gates

HTML headroom is 7.07%, below the preferred 15–20% optimisation target. At current
mean size ten routes project 2,144,648 aggregate bytes; only about four average-sized
pages fit today. Search linear projection is about 47,480 gzip bytes, with compression
uncertainty. Future expansion needs a new measured budget review; no capacity waiver.

External/manual gates remain: screen reader, literal zoom, fresh Linux CI, real
Redis, agreed load checks, separately authorised live-provider validation and hosted
release. Two homepage arrow contrast checks require manual resolution. Existing
source-bound release tooling's docs-404 expectation needs separate preparation.
No current hosting, live model quality, complete accessibility or scalability claim.
See [the dated gate addendum](../advanced/outstanding-external-verification-gates.md).

## Files and report map

Seven implementation/test files and these eight reports are new. Twenty-three
existing files are modified in this task: fifteen rendering/search/build/evidence
files, AGENTS.md, three manuals and four historical records with dated addenda.
The exact path list and byte-preservation results are in closing-checks.json.
Canonical content, approved assets, backend code, dependencies and lockfile are
unchanged in this remediation; existing unrelated work is preserved.

- [Root causes and implementation](documentation-phase-5a-root-cause-analysis.md)
- [65-route byte inventory](documentation-html-size-analysis.md)
- [Search representation](documentation-search-index-optimisation.md)
- [Search quality](documentation-search-quality-regression-report.md)
- [Browser failure resolution](documentation-browser-failure-resolution.md)
- [Exact performance comparison](documentation-phase-5a-performance-comparison.md)
- [Verification log](documentation-phase-5a-verification-log.md)

Raw evidence: `.verification-local/docs-performance/` (ignored, local only). Historical `.verification-local/docs-advanced/` evidence is preserved.
