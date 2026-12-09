# Documentation performance budget report

5 December 2026. Local production-build laboratory results only. No real-user,
hosted-service, Lighthouse score, mobile-device or capacity claim.

## Environment and protocol

Node v24.18.0, npm 11.16.0, Next 16.4.6, Chrome 158.0.8127.37;
Windows 11 x64, 28 logical CPUs, approximately 31.7 GiB RAM. Python 3.12.7
and installed psutil sampled build process-tree RSS every 250ms.

Three cold browser contexts per route at each of 1440px and 375px widths:
homepage, architecture and quickstart; 18 samples per cohort. Loopback transport,
no CPU/network throttle for navigation-load samples. PerformanceObserver records
LCP and CLS until the search interaction, not a long-lived field session.
Mobile here means viewport emulation, not physical-device performance.

Separate checks bundle the actual search function into a test-only browser script,
run 100 representative queries after index load under CDP 4× CPU throttling,
measure 20 warm client transitions and check lazy search with 150ms latency and
64,000 bytes/second download throughput. No test-only script enters public output.

## Baseline and final observations

| Metric | Seven-page baseline | 35-page final candidate |
| --- | --- | --- |
| Load event median / maximum, ms | 160.9 / 202.0 | 210.6 / 272.7 |
| Observed LCP median / maximum, ms | 124.0 / 480.0 | 150.0 / 264.0 |
| Observed CLS median / maximum | 0.0 / 0.0 | 0.0 / 0.0 |
| Search interaction median / maximum, ms | 44.5 / 61.0 | 73.0 / 95.0 |
| Full-text index gzip bytes | 5,571 | 25,699 |
| Initial homepage script gzip bytes, exact HTML scripts | 181,460 | 181,460 |

The initial laboratory script accidentally counted search.json as JavaScript because
it matched the substring .js. That raw baseline field is retained as a measurement
error, not used as a JS-growth claim. The final collector matches the .js extension;
exact initial scripts above are recomputed from built HTML and local chunk bytes.

## Enforced budgets and results

| Budget | Result | Gate |
| --- | --- | --- |
| Loaded decoded JS below 800,000 bytes | 612,978 | Browser assertions |
| Shared static JS gzip below 250,000 bytes | 220,917 | Built-output check; includes the application, not only docs |
| Docs HTML below 2,000,000 bytes | 1,585,071 across 35 pages | Built-output check |
| Reviewed asset total below 500,000 bytes | 370,130 | Built-output check |
| Full-text search gzip below 50,000 bytes | 25,699 | Browser measurement; stricter than proposed 300 KiB |
| Local load event below 3,000ms | 272.7ms maximum | Browser assertions |
| CLS at most 0.1 | 0 | Browser assertions, limited observation window |
| 4× CPU search p95 at most 100ms | 21.7ms; max 150.6ms | 100 actual-function queries |
| Warm navigation median at most 500ms | 110.0ms | 20 rendered transitions |
| Search interaction below 2,000ms | 95ms maximum | End-to-end local interaction |

Budgets use the measured foundation footprint, allow bounded headroom and retain
full-text coverage. No index truncation, accessibility removal or publication bypass
was used to meet them. Initial script gzip growth over the foundation is zero.
The proposed 80 KiB increment over an otherwise identical server-only reader was
not independently isolated: the seven-page foundation already contains client islands.
That architectural comparison remains [Needs Verification], not a claimed pass.

## Build performance investigation and correction

The source-accurate seven-page baseline was reconstructed from the preserved Git
index in an ignored directory. Both cohorts use the same remediated dependency graph.
Turbopack could not follow a dependency junction outside its isolated project root;
that failed attempt is retained. An isolated npm ci installation resolved the condition.

Each cohort had one warm-up and three warm-cache samples, preserving all build logs.
Baseline warm times: 13.765, 13.641, 13.656 seconds; median 13.656s.
Expanded candidate before correction: 27.703, 26.031, 21.297 seconds; median 26.031s,
exceeding the proposed 30% overhead target. Repeated catalogue parsing across metadata,
layout and article rendering was identified in source and static-generation timings.

React cache now reuses the same catalogue within a server render. CLI content and
output gates still validate fresh bytes; no global interview/session cache was added.
Corrected warm times: 11.266, 10.703, 11.063 seconds; median 11.063s,
19.0% below the preserved foundation median.
The observed 30% time-overhead budget is satisfied. Peak sampled warm process-tree RSS:
baseline 1,234,513,920 bytes;
corrected candidate 1,599,746,048 bytes.
This is sampled RSS, not OS-certified peak allocation. Source roots/corpus sizes
differ (seven versus 35 pages); these are practical expansion measurements, not a
controlled same-corpus algorithm benchmark. Final editorial-only changes were rebuilt;
the three-sample comparison remains identified with its measured source snapshot.

## Rendering, images and limits

All 35 approved routes are statically generated. Existing no-store headers remain;
static generation is not a CDN cache-hit claim. Four lossless synthetic PNG screenshots
total 360,165 bytes; six SVG diagrams bring the approved asset total to 370,130.
Images use intrinsic dimensions and lazy loading, with full-size PNG access. Diagrams
scroll locally at narrow widths. No remote image optimisation or paid service was added.

Commands/evidence: performance-baseline.json, performance-final.json,
throttled-search-navigation.json, build-benchmark.json, build-benchmark-optimised.json,
benchmark logs, final browser/output logs and metrics-summary.json under
.verification-local/docs-expansion/. Repeat with the same runtime/cache/transport
policy before extending budgets. Real devices, real-user latency, long-session CLS,
all-route image-load timing and externally hosted performance remain unverified.

## Advanced remediation addendum — 7 December 2026

The 35-page observations above remain historical. The 65-page Phase 5A candidate
passes the same definitions/limits: HTML 1,858,695 bytes, search gzip 41,149,
all shared static JS gzip 227,397 and approved assets 380,008. Search at 4× CPU
p95 is 80.6ms; warm navigation median 88.5ms. All36 browser cases pass.
The [paired comparison and growth estimates](../performance/documentation-phase-5a-performance-comparison.md)
record the 6,044-byte initial interactive JS increment and limited HTML headroom.
Ten additional average-sized routes would exceed the HTML cap; no future routes
were published. Current local success is not hosted performance or capacity evidence.


## Final release verification — 7 December 2026

Current75-route baseline was freshly reproduced asHTML1,990,433/searchgzip46,299bytes.
Editorial/reflow/metadata corrections remain under unchanged2MB/50KB limits; exact final
figures are in [regression](../release-readiness/automated-regression.md). The optional5%HTML
headroom target remains unmet. [Contributor investigation](../release-readiness/performance-headroom.md)
records actual overhead and why a larger architectural rewrite is unjustified. The65-page
paired JS comparison remains historical; do not represent it as a new75-page cohort.
