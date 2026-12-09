# Documentation gap analysis

Snapshot: `1b4bde7dd1079cf4fd814312245eec39d48cfeec`; 4 December 2026.
Read alongside `repository-audit-report.md` and `requirements-traceability-matrix.md`.

| Reviewer question | Present evidence | Gap and recommended explanation | Priority |
|---|---|---|---|
| What is the project? | `README.md`; PRD product overview; `doc/manual.md` | Strong basic description; opening should consistently identify Next.js/FastAPI, personal-key versus mock mode and JSON-only reports. | High |
| Why was it developed? | PRD problem statement; `user-pain-points.md`; historical review script | Clearly states intended practice barriers; remove implication that this project measured their prevalence or solved them at population scale. | High |
| Who benefits? | PRD target users; `use-cases.md` | Intended students/career changers/professionals are described. Actual users and observed benefit [Not Found]. | High |
| How does it work? | `high-level-architecture.md`; `runtime-specifications.md`; current manual | No single current illustrated end-to-end narrative with all five POST routes, Redis and provider boundaries. | High |
| What is technically distinctive? | Evaluation reliability reports; Redis lease investigation; recovery reports | Explain problem/constraint/solution/test for the actual safeguards; avoid calling common integration original research. | High |
| Why these technologies? | Preserved `architecture-rationale.md`; sprint review | Original Streamlit/LLM-extraction rationale no longer explains the complete runtime. Add measured migration constraints and justify current Next.js proxy, Pydantic/Zod and Redis Lua from implementation. | Medium |
| What alternatives were considered? | `preview-deployment-investigation.md`; anonymous quota proposal; original rationale | Local investigations support alternatives; broader database/framework/model selection comparisons [Unverified]. Avoid inventing retrospective decision records. | Medium |
| What challenges occurred? | Relevance, question-count, progression, lease and bypass recovery reports | Excellent incident material but dispersed. Link a short problem-led case-study index to preserved evidence. | Medium |
| How were they solved? | Service modules; corresponding regression tests; commit log | Present implementation detail and changed invariants; distinguish harness errors from runtime defects, especially lease cleanup and baseline fixture repairs. | High |
| What were the trade-offs? | Fail-closed Redis, in-memory state, restricted inference, immutable deployment plans | Explain availability versus abuse control, restart loss versus persistence/privacy, schema duplication versus cross-language validation and conservative feedback withholding. | High |
| How was it tested? | `frontend-cleanup-acceptance.md`; `vercel-preparation-verification.md`; CI | Multiple dated totals can confuse reviewers. Publish evidence ledger keyed to source fingerprint, environment, test scope and skipped gates. | High |
| What limitations remain? | Production readiness; runtime spec; historical live-model failure | Front-load quality/bias uncertainty, no load/SLA proof, no refresh recovery, third-party retention uncertainty and resettable anonymous identity. | High |
| What results are demonstrated? | Accepted protected Preview receipts, mocked workflow tests and fresh static/52-case audit checks | Catalogue/HTML/cookie success is not live evaluation quality; historical provider 429 is not successful workflow validation. | High |
| What comes next? | Four backlog files and success metrics | Completion ticks conflict with current features. Prioritise evidence gathering separately from product expansion. | High |
| Who contributed what? | 30 reachable commits; selected path history | Add reviewed contribution ledger, dated design notes, independent review and declared tool/collaborator assistance. Sole authorship [Unverified]. | High |

## Readability

For technical reviewers, the source-level evidence is unusually detailed, but deployment chronology dominates the developer manual before local setup. Repeated setup/security blocks in README, integration guide and manuals have drifted. Use one canonical current command/configuration page and brief links from audience-specific entry points.

For non-technical assessors, explain a small number of capabilities in ordinary terms: validating AI output, preventing unsupported feedback, limiting shared resources and recovering safely from interrupted release operations. Pair each with a concrete before/after example and evidence boundary. Scores are application rubric outputs; they are not validated employment-readiness predictions.

Original requirements, diagrams, phase names and sprint scripts remain valuable historical evidence. Their preserved status should be visible at point of use; do not silently modernise historical claims or erase failed experiments. Preserve original identifiers even when an approved later split is necessary.

## Unsupported or overstated claims

| Claim | Location | Audit treatment |
|---|---|---|
| Materially stronger real interview performance | PRD “Why This Matters” | Unsupported as a project result; no study or outcome dataset found. |
| Objective/fair/consistent evaluation | `features.md` structured-evaluation value; PRD conclusion | Structured rubric exists; empirical fairness and repeatability remain [Needs Verification]. |
| High user volumes / efficient scale | PRD Business Value; NFR-3 | Architecture and limits are implemented; no 1,000-session capacity demonstration. |
| Low API cost, coaching price comparisons, 24/7 availability | PRD differentiator table/problem statement | Market/pricing/uptime claims [Unverified]; no fresh external validation. |
| Full personalisation/PDF completion | `doc/backlog/personalisation.md` | F03: current flow accepts pasted text; several ticks exceed routed behaviour. |
| Deterministic evaluation | `doc/backlog/advanced-evaluation.md` | Deterministic parsing/verdict rules do not make underlying model assessments deterministic. |
| Persistent progress, analytics, B2B/revenue | PRD and growth backlog | Roadmap/potential only; no deployed product or commercial evidence found. |

These are seven claim families, not seven independently measured defects. F07 groups publication overstatement; do not add them again to severity totals. Pricing, provider availability and legal/vendor terms are intentionally not endorsed by this audit.
