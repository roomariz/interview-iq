# Documentation content strategy

Proposal: 4 December 2026. Content authoring/migration begins only after separate authorisation.
See [page catalogue](documentation-information-architecture.md) and [publication policy](documentation-security-publication-policy.md).

## Canonical ownership

Current technical truth remains implemented source, contracts and executed evidence.
Product intent remains the PRD; original designs stay intact with historical provenance.
During future migration, reviewed public articles become canonical in `web/content/docs/`.
Existing manuals remain authoritative until their corresponding replacement passes review.
Do not fork a second full copy into `doc/`: replace migrated current prose with short links only after
authorised migration and inbound-link checks. The user/developer/test manuals remain audience entry
points required by project rules, with concise pointers to canonical sections rather than repeated details.

Do not rewrite historical reports to match today's implementation. Keep them outside the public pipeline.
Public case studies use sanitised summaries linking only separately reviewed evidence or safe code permalinks.
The audit itself contains operational identifiers and is an editorial input, not a public release candidate.
This planning package is likewise not on the future content allowlist by default.

## Manifest contract

Single typed manifest drives routes, ordering, breadcrumbs, page neighbours, search, revisions and sitemap.
Each page entry must contain:

| Field | Requirement |
|---|---|
| `id`, `slug`, `group`, `order` | Unique stable ID, canonical segments, known group, deterministic reading order. |
| `title`, `description`, `audiences` | Unique human title, unique concise summary, audience codes from IA. |
| `sourcePath` | Explicit canonical Markdown path inside `web/content/docs/`; never user input/glob. |
| `publication` | `draft` or `approved`; default draft; reviewer and reviewed content SHA-256 required for approval. |
| `reviewedOn`, `contentRevision`, `sourceCommit` | ISO date, content revision, full source commit for technical claims. |
| `implementationRefs` | Repository paths and symbols with full commit permalink where publication-reviewed. |
| `evidenceRefs` | Reviewed public evidence IDs; absent evidence explicitly labelled. |
| `claimStatus` | Implemented, proposed, historical, partially verified or unverified. |
| `assets` | Explicit reviewed local assets with hashes and text alternatives. |
| `aliases` | Optional reviewed historical heading aliases; no arbitrary filesystem/URL aliases. |

Approval binds final Markdown and transitive public assets/projections, not just filename or draft title.
Changes to approved bytes invalidate approval. Reviewer identity is an editorial record, not proof
of independent review; identify self-review where applicable. Hashes never include credential material.
Release metadata binds manifest, source commit, content revision and generated output checksums.
No automatic promotion to approved during generation. Git commit timestamps are not invented review dates.

## Pipeline contract

```mermaid
flowchart TD
  H[Existing source, requirements and preserved evidence] --> R[Human editorial reconciliation]
  R --> C[Canonical public draft Markdown]
  C --> A[Content, privacy and source review]
  A --> M[Explicit hash-bound approved manifest]
  M --> V[Resolve fixed paths and validate safe AST/links/assets]
  V --> P[Static article, heading list, schema tables]
  V --> I[Plain-text search index]
  V --> D[Metadata and sitemap]
  P --> Q[Built-output publication and regression checks]
  I --> Q
  D --> Q
  Q --> G[Separate release approval]
```

Build fails on approved-entry errors; no partial silent omission. Drafts never enter generated artefacts.
Make generation deterministic with no network/provider calls, current-time stamps or environment reads
other than reviewed indexing environment selection. Regenerate cleanly to remove obsolete index entries.
Do not crawl build output or repository folders to discover additional content.

## Accuracy corrections required before content publication

| Audit finding | Public treatment | Verification source |
|---|---|---|
| F01 | Node 24.x; trusted HTTPS origin and explicit personal-key opt-in | `web/package.json`; `web/lib/proxy.ts` |
| F02 | Feedback displays a probe; no selectable follow-up-answer continuation | `web/components/feedback.tsx`; W in IA |
| F03 | Pasted CV/JD and regex/keyword parsing; PDF upload/rich extraction planned | `web/components/setup.tsx`; `interview_app_backend/cv/extractor.py` |
| F04 | One question per adaptive step; no guaranteed 40/30/20/10 session split | `interview_app_backend/llm/question_contract.py`; session source |
| F05 | Ephemeral state; refresh loss; Back preserves setup, Restart clears it; no inactivity timer | `web/lib/use-interview.ts` |
| F06 | Browser JSON exports; richer PDF/radar/trends/readiness remain design | `web/lib/session.ts`; `web/components/summary.tsx` |
| F07 | Intended benefits distinguished from measured adoption, fairness, effectiveness and scale | Audit portfolio evidence assessment; no supporting study found |
| F08 | New current topology diagram; original Streamlit-era diagrams labelled historical | Current architecture; preservation register |
| F09 | Context 20,000 characters; browser personal keys differ from server service secrets | `shared/api_contracts.py`; `web/lib/proxy.ts` |
| F10 | Historical accepted Preview versus unverified current release/CI/Redis state | Audit verification log; no release claim from a readable welcome page |
| F11 | Repair/replace public links through reviewed permalinks; leave history intact | Audit consistency matrix; link checker |
| F12 | New pages ≤250 lines; split oversized legacy text only in authorised migration | Line-count gate; preservation mapping |
| F13 | Five POST actions plus backend health; application versus edge access | `api/interview.py`; `api/index.py`; proxy source |

These are documentation treatment requirements, not authorisation to fix application features.

## Page templates and evidence language

Task guide: purpose, prerequisites/cost/privacy, steps, expected result, failure recovery, limitations, source/revision.
Concept page: problem, current mechanism, diagram/text flow, responsibilities, trade-offs, references.
API page: boundary/method/path, authentication, schemas/defaults/limits, synthetic examples, errors, fixture status.
Operations page: public-safe architecture and failure categories, approval boundaries, sanitised verification;
no usable secrets, private IDs, raw operator files or runnable mutation commands with real destinations.

Case-study template, required in order:
1. Problem and context.
2. Engineering requirements.
3. Constraints.
4. Alternatives considered (recorded evidence; mark retrospective inference explicitly).
5. Selected approach.
6. Technical implementation.
7. Design rationale.
8. Trade-offs.
9. Verification methodology.
10. Demonstrated results (date, source commit, environment, mocks/skips).
11. Remaining limitations.
12. Relevant technical skills.
13. Source and supporting evidence.

Initial studies: evaluation integrity (CS-01/02/03), frontend/contracts (CS-04/07), distributed admission
(CS-05), deployment/recovery (CS-08/10). Avoid repeating the complete security narrative in each.
CS-09 release safeguards may be added inside recovery only as preparation, never a successful release claim.
Use full hashes resolved by the audit verification log for source permalinks.

Contribution ledger columns: change/date, full commit/diff, attributable responsibility, supporting artefact,
assistance/collaboration disclosure, contributor approval, independent corroboration and limitations.
Git metadata supports recorded attribution, not sole authorship or original research. Until corroborated,
publish technical changes with attribution limits; dedicated individual contribution pages remain draft.
Do not invent measured outcomes, impact, adoption, novelty or beneficiary testimonials.
Keep immigration/petition strategy and private discussions entirely outside public content.

## API content derivation

Generate public-safe field tables from Pydantic `model_json_schema()` and compare browser Zod expectations
with existing contract tests. Never call hosted `/openapi.json` or enable backend Swagger for this portal.
Generate selected schemas in an isolated test environment; importing `shared.api_contracts` requires no
provider client. Export only approved models and ordinary field metadata; strip any environment/config values.
Review arbitrary dictionary/extra-field semantics rather than implying all optional feedback is guaranteed.
Describe Python defaults separately from required browser fields where Zod differs.

Endpoint examples must be synthetic and validated in tests, not claimed captures of live responses.
Use mocked FastAPI/TestClient responses and actual Next proxy tests for end-to-end envelope examples.
Examples for every action include valid request/response, validation failure and relevant service failures.
`POST /api/interview/providers` uses the request model (for example `{}`), not an undocumented GET.
Evaluation answer length is 50–2,000 characters; scores are five integers 0–10; verdict is independent
of uncertainty. Backend request cap is 131,072 bytes; proxy request cap 65,536 bytes, output cap 1,048,576.
Limits are different layers, not a promise that maximum context fields fit together in one request.

## Revision and evidence ledger

Use evidence records with ID, date, exact command, runtime/source fingerprint, environment, result,
mocked components, skips/limitations, reviewer and sanitised artefact link/hash.
Do not add counts from unrelated runs or relabel historical tests as fresh passes.
Reuse the audit's focused 52-pass record as historical local evidence, with its source/date/scope.
Protected Preview evidence does not establish current cloud health, live quality or public release.
Roadmap entries retain “proposed” until source and executed verification support a status change.
