# Documentation restructuring plan

Proposal only; no existing documentation moved, renamed, split or rewritten.
Snapshot: `1b4bde7dd1079cf4fd814312245eec39d48cfeec`; 4 December 2026.

## Proposed reader paths

| Audience | Entry | Content and evidence |
|---|---|---|
| New user | README → user manual | Purpose, current features, session privacy, personal-key billing responsibility and access status. |
| Developer | README → developer manual | Exact Python/Node requirements, offline tests, current boundary diagram, endpoint/schema/configuration index. |
| Technical reviewer | Technical overview → case-study index | Problems, decisions, alternatives actually recorded, implementation/test references, commit attribution and limitations. |
| Portfolio assessor | Plain-language project brief → evidence ledger | Implemented capability versus measured result; contribution provenance; independently corroborated outcomes when available. |
| Operator | Deployment guide → dated runbook | Reviewed plans, ownership/protection, immutable source/receipts, failure recovery and remaining release gates. |
| Historian/maintainer | Preservation register → original designs | Unaltered design snapshots, historical reports, retired paths and dated experiment failures. |

## Proposed organisation

```text
doc/
  manual.md                       user tasks and limitations
  developer-manual.md             current engineering entry point
  test-manual.md                  manual acceptance steps
  architecture/                  proposed current diagrams/contracts/decisions
  case-studies/                  proposed evidence-backed engineering narratives
  evidence/                      proposed sanitised reproducibility ledger
  product_requirement/           preserve vision, IDs and original designs
  operations/                    proposed index; retain historical report URLs
  audit/2026-12-04/               this immutable Phase 1 snapshot
```

Directories above other than this audit are proposals. Existing files should remain in place until an approved migration maps every inbound link and preserves provenance. An index can reduce navigation problems without moving historical files.

## Ordered correction plan

| Step | Scope | Acceptance criterion |
|---|---|---|
| 1 | Correct F01/F02/F03 and label delivery status | README says Node 24.x/trusted HTTPS; current UI describes displayed probes, pasted CV and JSON reports. No product behaviour changes. |
| 2 | Publish current runtime overview | Browser → Next proxy → FastAPI → Redis/providers diagram; five POST methods plus health; key/cookie boundaries and byte/character limits. |
| 3 | Consolidate commands/defaults | Link to canonical setup; source defaults and environment overrides explicitly separated; no unverified model availability/free-tier claims. |
| 4 | Reconcile requirements | Preserve all 30 FR and five NFR identifiers; keep multi-clause partial statuses and test limitations. Add separate acceptance cases for unmet clauses. |
| 5 | Repair navigation | Resolve 36 broken link occurrences; historical deleted targets use commit-bound links, not recreated legacy modules. Check anchors and all local links. |
| 6 | Split oversized design documents | Each resulting file ≤250 lines; preserve original heading/requirement mapping and original commit references. |
| 7 | Write case studies | At least evaluation reliability, migration/contracts, admission lifecycle and deployment recovery; every result tied to executed evidence. |
| 8 | Curate portfolio evidence | Sanitised test summaries/manifests, attribution ledger and evaluation protocol; obtain consent before collecting user data. |
| 9 | Revalidate documentation | Local path/anchor/symbol checks; clean diff; no application/config/test edits; independent technical review where available. |

## Editorial rules

Use British English and define jargon once. Distinguish “implemented”, “tested locally with mocks”, “historically verified on protected Preview” and “proposed”. Prefer repository-relative paths plus symbols and full commit identifiers in evidence records. Keep historical numerical results verbatim with their date and source; never aggregate unrelated test runs into one passing suite.

A decision record must distinguish recorded contemporary rationale from a later explanation inferred from code. Do not invent benchmark comparisons or abandoned alternatives. Contribution narratives must disclose their evidential basis and permit correction by the contributor.

Do not publish raw `.verification-local/` directories: plans, transport details or traces can contain private material. Create separately reviewed sanitised excerpts and hashes; never include credential values or fingerprints. Existing Git history alone is insufficient proof of exclusive personal authorship.

## Out of scope

No application fixes, new PDF/CV features, persistent storage, live LLM benchmarking, public release, cloud changes, secret rotation, commit or push are part of this plan. Phase 2 requires a separate instruction.
