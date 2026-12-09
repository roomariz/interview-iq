## Status and priorities

Everything below is proposed verification or development. There are no promised delivery dates. The current implementation is described in [capabilities](/docs/introduction/capabilities); the portfolio explains [potential applications](/docs/engineering/applications-and-future) without claiming measured impact.

Complexity is a qualitative engineering estimate, not a schedule: medium involves several boundary checks; high involves interacting state, privacy, provider or operational changes.

## Verification before release claims

| Problem and expected value | Dependencies / complexity | Required verification and current status |
| --- | --- | --- |
| Screen-reader interaction, zoom/reflow and homepage contrast | NVDA/Chrome, mobile assistive tech, actual 200%/400% zoom; medium | Complete navigation/search/table/code tasks with no blocking findings; manual gate open |
| Candidate portability and clean installation | Fresh pinned remote Ubuntu jobs; medium | Local isolated Ubuntu checks pass; remote CI still requires execution |
| Redis expiry and cross-process concurrency | Managed-service release environment; high | Isolated real Redis checks pass; hosted REST/control verification remains separate |
| Production capacity | Agreed hosted/provider workload, safety bounds and numerical targets; high | Bounded local synthetic load verifies controls; Production load gate remains open |
| Provider reliability and retention | Explicit consent, call/cost budget, exact model revisions and data policy; high | Synthetic labelled cases, malformed outputs and human agreement; live validation open |
| Hosted release provenance | Separately approved source-bound release and updated release tooling; high | Route/header/isolation checks, protection and rollback review; current documentation unreleased |

The equivalent 65-page server-only JavaScript comparison was completed locally during performance remediation. That historical gate is closed; it does not establish the incremental cost of every future subsystem. Automated axe/reflow checks do not replace the manual items above.

## Product and reliability development

| Proposed improvement / value | Dependencies / complexity | Required verification / status |
| --- | --- | --- |
| Empirical evaluation benchmark and clearer confidence interpretation | Consent, diverse labelled answers, assessor protocol; high | Report agreement, error cases and calibration limits; not implemented |
| Stronger injection resilience | Threat model, adversarial cases and provider boundaries; high | Measure bypass/false-rejection trade-offs; existing filters remain fallible |
| Answerable follow-up loop and exact category allocation | Session/contract changes, explicit count semantics; high | Branch/progression/diversity tests and retained scoring; planned |
| CV upload and richer extraction | Parser isolation, file limits, privacy review; high | Malformed files, extraction quality and deletion lifecycle; pasted text only today |
| Refresh recovery or durable history | Explicit persistence/retention/access design; high | Consent, expiry, isolation and reset tests; ephemeral session today |
| Dedicated reports and richer visual summaries | Report contracts and accessible export design; medium | Cross-format accuracy and privacy checks; JSON/browser print today |
| Provider expansion or schema generation | Approved capability/version policy; high | Adapter isolation and cross-language compatibility regressions; no universal integration claim |

## Release boundary

The portfolio completes local documentation coverage only when its unchanged content, publication, search, accessibility, build and size gates pass. It does not authorise release, infrastructure changes or live inference. Future preparation should recover the final local evidence, address external/manual gates and prepare a reviewable source-bound proposal. See [verification scope](/docs/testing/evidence-and-gaps).
