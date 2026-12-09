# Documentation corrections report

5 December 2026. Original audit findings are preserved; this report supersedes
their current-status interpretation only where new source review supports it.

| Finding | Correction / disposition | Source or canonical guide |
| --- | --- | --- |
| F01 runtime/destination drift | README and HTTP integration now require Node 24.x; README explains trusted HTTPS origin and explicit personal-key opt-in | web/package.json; web/lib/proxy.ts; development/environment |
| F02 follow-up flow | Historical feature notice plus current probe-only guide; no answerable follow-up branch claimed | Feedback; guides/interview-workflow |
| F03 CV completion ticks | Dated backlog clarification; pasted text/keyword parsing distinguished from uploads/rich extraction | Setup; analyse_gaps; guides/cv-and-job-description |
| F04 exact weighted allocation | Current questions guide rejects guaranteed session percentages; historical diagram status is explicit | question route/sequence; guides/questions |
| F05 refresh/reset/expiry | Current workflow documents refresh loss, reset defaults and absence of inactivity expiry/recovery | useInterview; guides/interview-workflow |
| F06 reports/scoring | JSON downloads and browser summary printing verified; no generated PDF endpoint or readiness prediction; deterministic verdict explained | Summary/buildSummary/derive_overall_decision; guides/evaluation-and-feedback |
| F07 impact/fairness/scale | Product-intent notices and current intended-benefit framing; no achieved outcomes or capacity claim | introduction/problem-and-purpose; engineering |
| F08 historical diagrams | Adjacent notice added to old image index; originals retained, current SVGs authored separately | architecture/index; diagram-to-source matrix |
| F09 privacy/limits | Requirement notice and current character/byte, private-service-key versus personal-key distinctions | proxy/contracts/selection; security/privacy-and-data-lifecycle |
| F10 release evidence | Historical records preserved; current hosted state remains [Unverified], separate from local build acceptance | resources/revisions; acceptance report |
| F11 broken historical links | 36 occurrences replaced with verified Git-object file links; unsupported old line anchors removed | doc/project/self-preparation-sprint-1/app.md |
| F12 oversized specifications | Existing source-preservation splits retained; edited/new Markdown/code remain within 250 lines | prior specification-preservation record; closing size scan |
| F13 endpoint catalogue | HTTP guide includes providers POST and distinguishes application-public health from hosted access protection | api/interview.py; api/index.py; doc/http-backend-integration.md |

## Preserve provenance

Historical backlog ticks, original specifications, mock-ups, failed verification and
deployment records are not silently rewritten as current engineering evidence.
Added status notices direct readers to the current capability catalogue. Historical
source links resolve to objects checked with git cat-file; current existence and
original line correspondence are not conflated. The repair ledger is stored at
`.verification-local/docs-expansion/corrections.json`.

The original audit's broad JSON-only recommendation was incomplete: source review
of Summary found browser printing. The public foundation wording is corrected;
the historical audit itself is retained as a dated record rather than retroactively edited.

## Remaining limitations

Provider availability/prices, third-party retention, external URLs, independent
assessment, real Redis/load and current hosted-release provenance are not established
by source review. The hosted docs retrieval tool could not access the supplied route;
no HTTP status or publication claim is inferred. No remote mutation was attempted.
