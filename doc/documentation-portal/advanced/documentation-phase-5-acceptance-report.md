# Phase 5 advanced documentation acceptance report

7 December 2026, Europe/Berlin. Local working tree on `frontend-update`,
source base `1b4bde7dd1079cf4fd814312245eec39d48cfeec`. No commit/push/deployment.

## Decision

**NOT ACCEPTED as complete.** Advanced content is implemented and source-reviewed,
but two unchanged performance budgets fail. The production build succeeds; a build
pass is not a performance/release acceptance pass. No deployment, commit, push,
live inference, cloud configuration change or Phase 6 work occurred.

## Repository and scope

Start/end branch frontend-update, HEAD 1b4bde7dd1079cf4fd814312245eec39d48cfeec.
Starting 68 staged paths remain unchanged in the Git index; exact binary patch
comparison is in closing-checks.json. Prior uncommitted work and historical evidence
are retained. Runtime/backend/security/provider/scoring/deployment code is unchanged.
See closing-checks.json and implementation inventory for task-owned paths.

Local eligible pages: **35 → 65 of 75**; none newly deployed. Thirty assigned routes
authored: seven AI, five security, seven API, six testing and five operations. Existing
category/health/privacy pages bring totals to AI 8/8, security 7/7, API 9/9, testing
6/6 and operations 5/5. Ten future engineering/resource routes remain unpublished.

Topics cover provider adapters/prompts/adaptive questions/relevance/evaluation/scoring,
grounding/confidence/feedback/reliability, all five POST actions and health, contract
differences/errors, trust/threat/privacy, Redis atomic leases, testing/CI/evidence and
source-bound deployment/recovery. Twelve API JSON fixtures and seven score examples
are validated; four optional band mappings are additional calculation checks.

Five new static diagrams: provider adapters, generation branches, evaluation branches,
trust boundaries and lease lifecycle. Six existing diagrams are reused. The catalogue,
page-level source/symbol/test/requirement references and AI claim families are checked.
Review is self-review, not independent technical or publication certification.

## Actual verification

| Check | Result |
| --- | --- |
| Focused backend | 116 passed; zero failed/skipped; two pre-existing dependency warnings |
| Frontend units / bridge | 44 passed; zero failed/skipped |
| Full browser | 34 passed, one failed (search-index size); no retries/skips |
| Lint / types / focused Ruff / content | Passed |
| npm audit | Zero known advisories; no dependency changes |
| Production build | Passed with 65 static docs pages |
| Publication membership/safety | Source validators and independent output scan pass; no private canary/audits/IDs |
| Advanced accessibility | 16 automatic axe scans, zero violations/incomplete; manual conformance still open |
| Genuine evidence | 32 captures: eight pages × two themes × desktop/375px |
| Aggregate HTML budget | FAIL: 4,172,440 bytes > 2,000,000 |
| Search gzip budget | FAIL: 61,993 bytes > 50,000 |
| Shared static JS / assets | PASS: 221,860 /250,000; 380,008 /500,000 bytes |
| Throttled search / warm navigation | PASS: p95 64.2ms /100; median 90ms /500 |

Commands, date, exact environment/revision, warnings and failure history are in the
[verification log](documentation-phase-5-verification-log.md). Historical full backend
637-pass evidence was reused and is not added to current counts. The first browser
trace-path failures were corrected without weakening assertions; final single failure
is a real corpus-size regression. Performance samples are retained before failure.

## Closing pass 1 — completeness

All thirty assigned routes, eleven records, schema/score examples, diagrams, publication
metadata and traceability supplements exist. No placeholders were used to inflate
coverage. All categories requested are substantive. Completeness does not erase the
failed performance acceptance criteria; Phase 5 remains open for those blockers.

## Closing pass 2 — accuracy, safety and evidence

Checked current code/contracts/config/tests, branch-specific evaluation, normalised
feedback support, scores/formulas, differing defaults/coercion and layered errors.
Retained uncertainty/performance separation and all privacy/release boundaries.
No full internal prompts, secrets, private infrastructure IDs or operational receipts
entered public content. Technical explanations are not invented historical decisions.
No new live quality, fairness, adoption, research or personal contribution claim.

Nine earlier source-link metadata dispositions were corrected to label modified
working-tree sources rather than imply an exact older-commit version. Unchanged
article review dates were retained; this is a source-link correction, not a claim
of newly executed historical tests.

## Remaining gates and recommendation

Local blockers: aggregate HTML and search gzip budgets. Most HTML growth is repeated
navigation and RSC output plus the full expanded content. Do not increase budgets,
truncate full text, hide completed pages or change architecture without a reviewed
targeted correction. The current reader design is preserved; no performance waiver.

External/manual gates: screen reader, literal zoom, Linux CI, real Redis, load,
live-provider validation, hosted release and isolated server-only JS comparison.
Each has environment/method/acceptance/release implications in
[the gate register](outstanding-external-verification-gates.md).
Older release tooling's /docs-404 expectation also needs separate release preparation.

Recommended Phase 6 only after Phase 5 blockers are closed: separately authorised
engineering case studies and evidence/attribution review, then remaining resource
pages as approved. Do not begin contribution narratives or Production deployment.

## Genuine screenshot references

All paths below are local ignored evidence, not public downloads or generated mock-ups.

- [Evaluation/scoring, light desktop](../../../.verification-local/docs-advanced/screenshots/advanced/ai-evaluation-and-scoring-light.png)
- [Relevance/evaluation, dark phone](../../../.verification-local/docs-advanced/screenshots/advanced/ai-relevance-dark-mobile.png)
- [API reference, light desktop](../../../.verification-local/docs-advanced/screenshots/advanced/api-light.png)
- [Request/response examples, dark](../../../.verification-local/docs-advanced/screenshots/advanced/api-question-dark.png)
- [Security, light desktop](../../../.verification-local/docs-advanced/screenshots/advanced/security-authentication-and-identities-light.png)
- [Redis controls, dark phone](../../../.verification-local/docs-advanced/screenshots/advanced/security-redis-and-concurrency-dark-mobile.png)
- [Deployment, light desktop](../../../.verification-local/docs-advanced/screenshots/advanced/operations-light.png)
- [Testing, dark desktop](../../../.verification-local/docs-advanced/screenshots/advanced/testing-dark.png)

Manual visual inspection covered scoring light desktop, API examples dark, Redis
dark phone and deployment light; the complete capture set/axe scans is available.
No independent screen-reader, literal zoom or exhaustive conformance pass is claimed.

## Remediation addendum — 7 December 2026

The original failures above remain historical evidence. Phase 5A now satisfies
all mandatory local gates: 65 unchanged articles; HTML 1,858,695/2,000,000 bytes;
search gzip 41,149/50,000; 48 units and all 36 browser tests pass. Lint/types,
content/source/examples/output checks and restored production build pass; npm audit
has zero advisories. All 68 staged paths remain byte-identical. Local Phase 5 is
complete; this does not approve hosted release or begin Phase 6.

The [remediation acceptance report](../performance/documentation-phase-5a-acceptance-report.md)
records both closing assessments, eight reports, exact comparisons and evidence.
HTML headroom is 7.07%, below the preferred target; ten average future routes
would exceed the cap. External/manual gates remain accurately recorded. The paired
server-only comparison is now complete: 6,044-byte initial-JS gzip increment.
