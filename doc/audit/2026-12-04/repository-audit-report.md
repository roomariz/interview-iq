# Repository audit report

Audit date: 4 December 2026 (Europe/Berlin).
Snapshot: `1b4bde7dd1079cf4fd814312245eec39d48cfeec`.
Scope: technical publication and portfolio evidence; no legal eligibility assessment.
Branch: `frontend-update`; initial tree clean. Final changes are ten untracked audit reports only.

## Assessment

InterviewIQ demonstrates a substantial full-stack interview-practice implementation, particularly in validated AI evaluation, request isolation, distributed admission and deployment recovery. Publication needs clearer separation of shipped behaviour, preserved designs, historical experiments and proposed impact. The repository does not establish learning effectiveness, adoption, national importance or production-scale reliability.

Protected Preview acceptance has supporting local receipts and matching application source. Public Production release remains prepared, not demonstrated by this audit. Historical reports describe exposed bootstrap documentation endpoints; their present remote state is [Needs Verification]. No remote requests were made.

## Scope and method

386 tracked files were inventoried recursively: 371 text files (including one empty tracked file) and 15 PNGs; 99 Markdown documents. All text entered structural/reference inventory; 195 Python files were syntax-parsed. Runtime boundary files and material claims were traced directly; document-level dispositions cover every Markdown file in the consistency matrix. All 15 images were visually inspected: five architecture diagrams and ten screen/report mock-ups, alongside their companion specifications. This is not a claim that every prose sentence or every image pixel received independent verification. External links, vendor terms, billing and live provider quality remain [Unverified].

Historical evidence was reviewed before selecting fresh checks. No full suite, install, browser build, hosted smoke, advisory lookup or real Redis check was repeated. New audit files are the only intended changes. Original specifications, source, tests, configuration and deployment state remain untouched.

## Current system boundaries

```mermaid
flowchart LR
  B[Browser: React state and personal key] --> N[Next.js same-origin proxy: Zod]
  N --> F[FastAPI: bearer and signed visitor validation]
  F --> R[Redis: expiring quotas and owned leases]
  F --> Q[Question validation and evaluation pipeline]
  Q --> P[Configured or request-selected provider]
  P --> Q
  Q --> F
  F --> N
  N --> B
```

The personal provider key is intentionally entered in the browser and forwarded in a private request header. Backend service secrets and visitor-signing material remain server-side. The diagram does not imply provider-side zero retention.

## Area coverage

| Area | Inventory | Material evidence and conclusion |
|---|---:|---|
| `api/` | 10 | `api/interview.py`: five authenticated POST actions; `api/index.py:health`; production validation, ingress and admission middleware. |
| `web/` | 44 | Next.js 16.4.6, React 19.3.1, TypeScript/Zod; ephemeral state, cancellation/retry, provider selection and JSON export. |
| `interview_app_backend/` | 71 | Four provider integrations; contract-bound question retries; relevance/evidence/scoring/feedback pipeline; parsers and report helpers. |
| `shared/`, `config/` | 15 | Pydantic contracts, deterministic verdicts, HMAC identity and model policies; source-defined defaults verified. |
| `deployment/` | 7 | Restricted mock/free-model overlays, egress guards and Redis attempt reservations; separate from ordinary service mode. |
| `scripts/` | 21 | Packaging, preflight, immutable plans, receipts, scoped recovery and approval-gated release. Never executed remotely here. |
| `tests/` | 91 | Mocked API/provider/regression checks, PowerShell synthetic transports and opt-in real Redis tests. |
| `doc/` | 109 | 92 Markdown, 15 images, two JSON evidence artefacts; includes original designs and operational history. |
| Root/instructions/CI | 18 | Manifests, environment examples, instructions, Git/packaging settings and two Ubuntu CI jobs. |

## Findings register

Severity concerns publication/operational interpretation; these are not CVSS scores. Count each finding once despite multiple affected documents: **3 high, 7 medium, 3 low**; no critical finding established.

| ID | Severity | Classification | Evidence and consequence | Corrective action for later approval |
|---|---|---|---|---|
| F01 | High | Inaccurate / Outdated | `README.md:4` and `doc/http-backend-integration.md:5` say Node 22+; `web/package.json:engines` and CI pin 24.x. README remote allowlist contradicts `web/lib/proxy.ts:backendConfig`. | Align entry-point instructions with exact supported runtime and trusted-origin opt-in. |
| F02 | High | Partially verified / Inaccurate | `doc/product_requirement/features.md` feature 7 promises selectable follow-up continuation; `web/components/feedback.tsx:Feedback` only displays a probe and advances a base question. FR-2.3/2.4 loop not delivered. | State current probe-only interaction and preserve loop as a requirement. |
| F03 | High | Unsupported claim | `doc/backlog/personalisation.md` completion ticks include PDF upload and full personalisation; `web/components/setup.tsx:Setup` accepts pasted text; `interview_app_backend/cv/extractor.py:extract_cv_text` is an identity function. | Replace present-tense completion interpretation with dated status/evidence after approval. |
| F04 | Medium | Partially verified | FR-2.5/diagram promise 40/30/20/10 session allocation; `llm/question_contract.py:distribution_for` cycles categories, not those percentages. | Distinguish utility weighting, request schema and actual session allocation. |
| F05 | Medium | Planned but not implemented | FR-3.1 refresh preservation, FR-6.1 inactivity expiry and FR-6.3 retained settings/confirmation differ from `useInterview.reset` and React-only state. | Document refresh loss, no inactivity timer and reset defaults. |
| F06 | Medium | Partially verified | FR-5.1–5.3 and mock-ups describe PDF, radar/trends/readiness. Browser uses `session.ts:downloadJSON`; backend PDF helper is not a routed export. Original feedback/report mock-ups also label a 5.4/10 score set as PASS and a 5.48/10 mean as 68%; these illustrative values are not current scoring evidence. | Publish JSON-only capability and mark richer reports as planned. |
| F07 | Medium | Unsupported claim | PRD comparative cost, fair evaluation, scalability and improved real-interview performance lack controlled measurements; NFR-1/3 and success metrics are targets. | Replace outcome implications with intended benefits and evaluation proposals. |
| F08 | Medium | Outdated / Historical | Diagram index lacks an adjacent historical warning; five diagrams show former Streamlit topology or richer CV/gap/loop designs. Current architecture page correctly labels them historical. | Add a current boundary diagram and contextual labels without erasing originals. |
| F09 | Medium | Partially verified | Security consideration ticks claim 50 KB CV and client-invisible API keys. HTTP context cap is 20,000 characters; personal keys intentionally enter tab memory. | Distinguish service secrets, personal keys, character/byte caps and third-party handling. |
| F10 | Medium | Requires runtime verification | `doc/production-readiness-report.md` records exposed old Production docs/schema and unexecuted release. Present cloud state, live quality, Linux CI and free-tier headroom not revalidated. | Retain a dated release-state table and verify only through separately scoped authorised checks. |
| F11 | Low | Broken reference | 36 local Markdown link occurrences in `doc/project/self-preparation-sprint-1/app.md`; relative depth resolves inside `doc/`, several targets were also retired. | Preserve history using commit permalinks; fix navigation separately. |
| F12 | Low | Inaccurate | `product-requirements.md` 491 lines; `user-interface--screens.md` 767; repository rule is ≤250. | Plan a traceable split preserving identifiers and original snapshots. |
| F13 | Low | Outdated / Partially verified | `doc/http-backend-integration.md` omits `POST /providers`; `/api/health` is public in FastAPI but hosted protection may block it. | Publish complete endpoint/method and application-versus-edge access table. |

No finding authorises an application fix. F10 is an unresolved operational verification item, not newly discovered credential disclosure. Existing historical labels are credited rather than treating all legacy mentions as current defects.

## Verification and provenance

Fresh checks: 195 Python AST parses, manifest agreement, `pip check`, Ruff, lockfile root agreement, document link/file-size scan, 18 accepted frontend hashes and backend source equivalence. Focused mocked regressions: **52 passed**, two dependency deprecation warnings, 3.20 seconds. See `verification-log.md` for exact commands, exits, scope and failed inspection attempts.

Application/configuration/contracts match backend accepted base `71c4c0d559899a8e25c895c628fb8bb2bf19e405`; all 18 selected frontend runtime/configuration manifest entries match the accepted recovery plan. These comparisons support reuse of the recorded Preview evidence, not current cloud health. CI-only commits `738a54f` and `1b4bde7` do not establish that remote Linux CI passed.

Git contains 30 reachable commits and two author-name variants for the same recorded email. Relevant commits include `a6447e1` migration, `9ee6810` cleanup, `c80cb7a` provider selection, `53e5428` admission, `b879da8` recovery and `977a777` release tooling. Metadata establishes attribution in Git, not exclusive human authorship or absence of assistance.

## Publication priorities and Phase 2 scope

1. Correct F01–F03 and publish an explicit implemented/planned/historical capability table.
2. Add current architecture, endpoint inventory, privacy boundaries and limitations; retain original designs with provenance.
3. Repair historical navigation and reconcile every requirement against the traceability matrix.
4. Develop the evidence-backed case studies with reproducible commands, commit/diff references and measured limitations.
5. Prepare a consent-based evaluation/adoption and contribution-evidence plan. No invented outcomes or legal conclusions.

Phase 2 should be documentation correction and case-study authoring only unless separately expanded. Deployments, feature implementation, provider experiments, adoption collection and Production release need their own scope. Phase 1 stops here.

## Audit deliverables

| Report | Purpose |
|---|---|
| [Repository audit report](repository-audit-report.md) | Scope, architecture, findings, priorities and acceptance summary. |
| [Documentation consistency matrix](documentation-consistency-matrix.md) | All 99 Markdown dispositions, defaults, 36 broken links and visual/JSON evidence. |
| [Technical skillset evidence matrix](technical-skillset-evidence-matrix.md) | Nineteen demonstrated disciplines and attribution limits. |
| [Requirements traceability matrix](requirements-traceability-matrix.md) | Thirty FR/five NFR IDs, 15 edge cases and additional security/operations requirements. |
| [Engineering case-study inventory](engineering-case-study-inventory.md) | Ten problem/constraint/approach/test/limitation narratives. |
| [Portfolio evidence assessment](portfolio-evidence-assessment.md) | Evidence strength, contribution/impact gaps and legitimate collection proposals. |
| [Documentation gap analysis](documentation-gap-analysis.md) | Reviewer questions, readability and unsupported claim families. |
| [Documentation restructuring plan](documentation-restructuring-plan.md) | Proposed Phase 2 documentation work only. |
| [Verification log](verification-log.md) | Fresh commands/results, historical reuse and environmental limits. |
| [Audit progress log](audit-progress-log.md) | Incremental ledger and completeness/accuracy passes. |
