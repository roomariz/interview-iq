# Portfolio evidence assessment

7 December portfolio supplement: [the contribution assessment](../../documentation-portal/portfolio/individual-contribution-evidence-assessment.md)
and [case verification](../../documentation-portal/portfolio/engineering-case-study-verification-matrix.md)
record the current project-level narrative. Private Git metadata remains excluded
from publication; personal corroboration and independent review are not invented.

Snapshot: `1b4bde7dd1079cf4fd814312245eec39d48cfeec`; 4 December 2026.
This assesses technical evidence quality only and makes no legal conclusions.

| Evidence category | Supported evidence | What it establishes | Missing evidence / legitimate next step |
|---|---|---|---|
| Implemented technical capabilities | Current proxy/API/evaluation/admission/provider source; original-ID traceability matrix | Working engineering mechanisms exist and can be inspected. | Deliver reviewer-friendly current architecture and reproducible synthetic walkthrough. |
| Demonstrated engineering competence | Regression suites, incident/correction reports, guarded release tooling | Non-trivial handling of model reliability, trust boundaries, concurrency and recovery. | Independent review, reproducible clean CI evidence and documented contributor explanations. |
| Verifiable individual contribution | 30 reachable commits; same email under two author-name variants; path-specific change history | Git records attribute particular changes to configured author metadata. | Identity confirmation, reviewed contribution statement, tool/collaborator disclosures, dated issues/design notes and independent attestations. No exclusive authorship inferred. |
| Measured application performance | Test durations and bounded timeout assertions; historical hosted status/timing reports | Particular tests/requests completed in recorded environments. | No representative p50/p95/p99 latency, error rate, throughput/cost or sustained load benchmark found. Use synthetic data, fixed models/configuration and a reproducible authorised protocol. |
| AI evaluation validity | Question-specific relevance, evidence support and verdict/confidence regressions | Expected behaviour for coded synthetic cases. | Blind independent human labels, inter-rater agreement, held-out scenarios, model/version disclosure, error analysis, fairness and calibration assessment. |
| Real-world adoption | [Not Found] reliable user counts, usage cohorts, repeat usage or organisational adoption records | No adoption conclusion supported. | Consent-based pilot, dated aggregate methodology, independently verifiable partner/user records and retention definitions. Do not collect PII merely for a portfolio. |
| Demonstrated outcomes | [Not Found] controlled learning gain, job outcomes, commercial revenue or cost savings | No effectiveness or economic-outcome claim supported. | Preregister a feasible pre/post or comparison evaluation; report sample size, uncertainty, confounders and negative findings. |
| Potential societal/economic benefit | PRD audience, preparation barriers and use cases | A plausible intended benefit: accessible structured practice for candidates/students/career changers. | Link credible external needs evidence and explain reach assumptions; potential is not demonstrated project impact. |
| Proposed future impact | Success metrics and growth backlog | Plans for analytics, cohorts and richer reporting. | Feasible milestones, resources, partnerships and measurement plan; keep unimplemented scope explicit. |
| Cloud/release evidence | Accepted protected Preview result and application hashes; prepared Production plan | A protected technical demonstration and operational preparation. | No verified public Production release or current uptime/adoption; independently reviewed sanitised receipts would aid portability. |
| Research/originality | Applied prompting, validation, Redis Lua and orchestration | Integration and engineering problem-solving. | No novel model, new scientific result, comparative research benchmark, publication or peer-reviewed originality evidence found. |

## Evidence portability and integrity

Many operational receipts live under ignored `.verification-local/` paths. Selected safe fields were inspected: the accepted result says `passed=true` and names the documented backend/frontend deployments. All 18 selected frontend source hashes match; backend application paths match the accepted base. This supports historical evidence reuse locally but does not make these ignored artefacts available to a fresh clone or independent reviewer.

Prepare a separately reviewed evidence bundle containing synthetic inputs, commands, dependency/runtime versions, source commit, sanitised result summaries, content hashes and a README explaining exactly what was mocked. Keep original private evidence preserved; exclude headers, secrets, personal CVs, provider keys, raw cloud output and credential fingerprints. A hash binds bytes; it does not independently prove who produced them or whether the reported external event occurred.

## Contribution ledger proposal

| Recorded change | Git evidence | Corroboration still needed |
|---|---|---|
| Next.js migration / retired frontend removal | `a6447e1`, `9ee6810` | Human-reviewed narrative of responsibility, design choices and assistance. |
| Distributed quotas / leases | `53e5428` | Review of Lua/lifecycle invariants, dated decisions and independent execution. |
| Personal provider selection / secure hosted preparation | `c80cb7a`, `411763f` | Contributor attribution and privacy review. |
| Protected Preview recovery | `b879da8` | Sanitised receipt provenance and explanation of bounded authorisation. |
| Production operator / CI fixes | `977a777`, `738a54f`, `1b4bde7` | Independent review and actual Linux CI result; no Production execution implied. |

Short IDs resolve in the audited Git history; published evidence should use full hashes and diffs. Git author metadata can be configured, and the repository contains agent instructions; neither proves nor quantifies human/AI division of work. Ask the contributor to validate attribution rather than inventing it.

## Priority evidence gaps

1. Current public-facing capability/status narrative that avoids design-as-delivery claims.
2. Reproducible, sanitised source-bound acceptance bundle and independent technical review.
3. Verified individual contribution records with assistance/collaboration disclosures.
4. Held-out human-labelled AI quality study and representative performance/reliability evaluation.
5. Consented adoption/outcome evidence and external corroboration of intended beneficiaries' needs.

Any future legal presentation should distinguish intended public benefit from independently established outcomes. Repository complexity and passing tests alone do not establish adoption, national significance or legal eligibility. No users, partnerships, research findings, commercial outcomes or quantitative benefits have been invented.
