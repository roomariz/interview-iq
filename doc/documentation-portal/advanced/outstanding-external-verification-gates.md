# Outstanding external verification gates

7 December 2026, Europe/Berlin. Local working tree on `frontend-update`,
source base `1b4bde7dd1079cf4fd814312245eec39d48cfeec`. No commit/push/deployment.

## External and manual gates carried forward

| Gate | Reason / required environment | Proposed method and acceptance | Release effect |
| --- | --- | --- | --- |
| Screen reader | Interactive NVDA/Chrome and physical mobile assistive tech review unavailable | Complete navigation/search/table/code/diagram tasks with no blocking findings | No complete conformance claim |
| Literal zoom | Viewport tests do not operate actual browser zoom | 200%/400%, focus/reflow/tasks, no inaccessible content | Manual release check remains |
| Linux CI | Candidate uncommitted; push/remote dispatch forbidden | Fresh Ubuntu pinned-install jobs green, skips reviewed | Windows is not current Linux evidence |
| Real Redis | No redis-server/docker; WSL inventory access denied | Isolated local server, atomic/expiry/concurrency/process suites, cleanup | No fresh real Redis/capacity claim |
| Load | No authorised isolated load environment or agreed numerical target | Synthetic bounded workload, resource/error/latency recording, agreed thresholds | No scalability claim |
| Live providers | No inference authorised, changing model/availability/retention | Separate consented synthetic cases, exact revisions, call/cost budget and rubric agreement | No current live quality/free availability claim |
| Hosted release | No deploy/cloud changes authorised | New source-bound approved release; bounded route/header/isolation checks | Portal not claimed deployed |
| Server-only JS comparison | No equivalent paired server-only reader cohort | Same corpus/toolchain/cache protocol, compare initial gzip increment | Proposed 80KiB increment unverified |

## Local results, not external waivers

Source/contracts/examples, lint/types/build, mocked browser, axe and responsive
viewport checks were achievable and executed. The known WSL block was not retried.
The reference docs site was retrieved read-only; hosted application /docs retrieval
through the web tool failed, so no remote release state was inferred.

Two additional LOCAL acceptance failures remain: aggregate docs HTML exceeds 2MB;
full-text index gzip exceeds 50KB. These are measured failures, not external access
blocks. Preserve the thresholds, complete content and current reader until targeted
optimisation can be reviewed and verified. Do not report Phase 5 fully accepted.

## Remediation gate update — 7 December 2026

The preceding status is the historical Phase 5 result. Phase 5A closes both LOCAL
budget failures: HTML 1,858,695/2,000,000 and search gzip 41,149/50,000 bytes. The
unchanged failed test and all 36 browser cases now pass. Local Phase 5 is accepted;
no external gate is waived. See the
[current acceptance](../performance/documentation-phase-5a-acceptance-report.md).

The server-only comparison row is also closed locally: same 65-page paired builds,
initial-JS gzip 187,679 interactive versus 181,635 reference; increment 6,044 ≤81,920.
Exact interactive sources restored; reference is an inert measurement fixture.
Screen reader, literal zoom, Linux CI, real Redis, load, live providers and hosted
release remain open with the methods/release implications in the table above.
Two automatic homepage non-text arrow contrast incompletes need manual review.
Historical source-bound release tooling still expects docs404; changing that
expectation requires separate release preparation. No release or Phase 6 authorised.

## Portfolio scope update — 7 December 2026

The subsequent user instruction authorises local Phase 6 documentation only. The
earlier no-Phase-6 statement remains a historical boundary, not the current scope.
Current local portfolio evidence is in [the acceptance record](../portfolio/acceptance-report.md).
Screen reader, actual zoom/reflow, both homepage arrow contrast incompletes, Linux
CI, real Redis, load, live providers and hosted release remain open with the methods
and release implications above. No unavailable infrastructure probe was repeated.
The paired JavaScript comparison remains closed for its original 65-page cohort;
it is not a new 75-page comparison. Fresh static JS remains under its existing cap.
No release tooling, deployed state or external gate is changed by portfolio work.

Portfolio axe also reports two incomplete contrast theme groups for the wide skills
matrix (short attribution labels and horizontally clipped cells). They remain in
raw results. Targeted190 cell contrast checks pertheme, keyboard horizontal scrolling
and actual right-column capture inspection supplement them; no automatic incomplete
is silently converted to a pass or independent conformance claim. See the portfolio
visual and verification records. The homepage-arrow manual gate is still open.


## Final release verification — 7 December 2026

The earlier open statuses remain historical. LocalLinux, isolated realRedis/load, actual zoom
and numerical homepage contrast now have fresh evidence. RemoteCI, human screen-reader tasks,
live AI-quality validation, current hosted controls and authorised source-bound release remain
open with precise methods/acceptance/release implications in the authoritative
[final gate register](../release-readiness/release-gates.md). Local acceptance never waives
release approval. Optional5%HTMLheadroom is unmet but mandatory byte limits remain unchanged.
