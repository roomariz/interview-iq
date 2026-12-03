# Specification preservation register

Compared with original Git HEAD `8b3f21012f79d02ef8b076667796df038de0b317`
on 3 December 2026. Scope: the two shortened product/architecture documents,
project instructions, security inaccuracies and cleanup records only.
This does not reopen technical acceptance or begin Phase 2 restructuring.

Every substantive original section is accounted for below. Original PRD lines
1–185 remain in the active PRD, with status clarified. Lines 186–524 and all
834 original architecture lines are preserved in companion excerpts; only trailing
whitespace and terminal blank lines are normalised. No substantive source passage is silently discarded.
Original terminology/spelling is retained in quotations for historical provenance.

Classification: **F** current functional requirement; **T** current architectural
or technical specification; **P** planned functionality; **H** historical design
decision; **O** obsolete Streamlit-specific implementation; **R** redundant
information preserved in current documents. A range can contain several classes;
labels below distinguish retained goals from superseded implementation details.
Historical excerpts are reference material, not active implementation instructions.
[Current runtime specifications](runtime-specifications.md) resolve differences.

## PRD section disposition (original line numbers)

| Original section/range | Class and disposition | Preserved location |
|---|---|---|
| 1–28 metadata and contents | H/R: original identity/April date and navigation retained; status clarified, not release certification. | [Active PRD](PRODUCT_REQUIREMENT_DOCUMENT.md) |
| 29–65 overview, vision, users, differentiators | F/P: role/context-aware practice, five dimensions, coaching, personas retained. Availability/cost/comparisons are product positioning, not measured SLAs. | Active PRD |
| 66–108 challenges and rationale | F/H: practice access, feedback, consistency, learning loop and role alignment retained as problem rationale. Cross-session aggregation is a planned solution. | Active PRD |
| 109–161 business/user value | F/P: learning, confidence, decision clarity and standardisation retained. Analytics, monetisation, licensing, integrations and longitudinal progress remain aspirations. | Active PRD; runtime status |
| 162–185 conclusion/MVP/readiness | F/P/H: interview simulation, adaptation, scoring, modes, reports, guards and five prompt techniques retained as product objectives, not completed release gates. | Active PRD; runtime status |
| 186–217 file structure | O/H: old folders and proposed file layout retired from active instructions; original layout archived for traceability. | [CV engine design](prd-cv-engine-design.md) |
| 218–255 upload/extraction delivery | F/P/O: CV context/privacy goals retained; PDF/TXT upload, LLM schema and profile design planned. Uploader/session snippets are obsolete illustrations only. | CV engine design |
| 256–293 gaps/distribution delivery | F/P/H/O: missing/matching skills and targeted questions retained; fractional targets and old session tracker are historical pseudocode, not current allocation. | CV engine design; runtime status |
| 294–332 reasoning delivery | F/T/H/O: five dimensions and reasoning explanation retained; old prompt/feedback shapes and UI calls archived. Current scoring source controls. | CV engine design; runtime status |
| 333–364 summary/gap reports | F/P/H: question/session reports and actionable recommendations retained; illustrated PDF/gap envelope is a design, not browser output contract. | CV engine design |
| 365–406 frontend/backend/testing/security/docs checklist | F/P/O: retain every checklist requirement, including CV formats, 40/30/20/10 validation, reasoning, reports, input/injection/session safety and prompt docs. Streamlit checklist is historical only. | [Acceptance design](prd-acceptance-design.md) |
| 407–450 integration points | H/P/O: retain configuration/questions/answers/gaps/distribution structure and generation/evaluation/report examples; old session ownership and proposed parameters are not active APIs. | Acceptance design |
| 451–478 success criteria | F/P: retain extraction correctness/no data loss, gaps/distribution/follow-ups, reasoning fairness, gap recommendations and PDF/JSON criteria; completion ticks are proposed criteria. | Acceptance design; runtime status |
| 479–499 testing strategy | F/T/P: retain unit, integration and user acceptance responsibilities, mocked providers, session clearing and report clarity. Persistence refers only to the active session unless separately implemented. | Acceptance design |
| 500–524 rollout and metadata | H/P: preserve six-week rollout, beta cohort of 50, original dates/document ID/reviewers/status verbatim as historical plans, not acceptance evidence. | Acceptance design |

## Architecture section disposition (original line numbers)

| Original section/range | Class and disposition | Preserved location |
|---|---|---|
| 1–8 overview and diagram | H/R: phased design and original diagram retained; Next.js/FastAPI overview replaces current topology claims. | [Original flow](architecture-original-flow.md) |
| 9–36 responsibilities | F/T/H/O: UI/session/model responsibilities retained as design rationale; Streamlit ownership and OpenRouter-only layering superseded. | Original flow; runtime status |
| 37–62 configuration/question/answer/evaluation/iteration/report flow | F/H/P: retain whole loop, context and exports; current evaluation only submits actual question/answer, PDF is planned. | Original flow; runtime status |
| 63–78 constraints and stack | T/H/O: structured output, privacy/isolation and no interview database retained; Streamlit stack and optional Docker/cloud topology are historical. | Original flow |
| 79–135 detailed five-step flow | F/T/H: setup, context-bound questions, validation, structured feedback and reporting retained; current API schemas supersede illustrative flow payloads. | Original flow |
| 136–158 API integration example | H/R: OpenRouter SDK/base URL/model example retained as provenance, not current routing, fallback or live-call authorisation. Current provider configuration controls. | Original flow |
| 159–302 session JSON | H/P: preserve configuration/CV projects, question metadata, answer/evaluation, reasoning, gaps, allocation and statistics. UUIDs/timestamps/expiry and confidence fields are illustrative. | [Session design](architecture-session-design.md) |
| 303–362 CV JSON | H/P: preserve raw text, skills, roles, projects/impact, certifications, education, seniority and experience structures; current regex parser differs. | [Input design](architecture-input-design.md) |
| 363–408 evaluation request | H: preserve metadata/question/user/CV/JD/constraints envelope; replaced as runtime authority by Pydantic/Zod requests. | Input design |
| 409–477 evaluation response | H/F/P: preserve scores/labels, feedback, reasoning, example, follow-up and gap insights; current normalised response differs. | [Output design](architecture-output-design.md) |
| 478–576 session report | H/F/P: preserve configuration, scores, trends, strengths/weaknesses, gaps, question recap, next steps and benchmarking schema. Benchmarking/readiness/peer cohort fields are not implemented browser contracts. | Output design |
| 577–603 CV engine and diagrams | F/P/H: preserve all three diagram references and extraction validation, selection-stage allocation and adaptive gap rationale; diagrams depict original design. | [Rationale](architecture-rationale.md) |
| 604–624 LLM extraction decision | H/P: preserve semantic extraction rationale, schema validation/retry/normalisation and FR-1.7 reference. Current parser is rule-based. | Rationale |
| 625–643 weighted distribution decision | H/P: preserve coverage, redistribution, closest-fit five-question allocation and FR-2.5. Current per-request contract differs. | Rationale; runtime status |
| 644–661 reasoning dimension decision | F/T/H: retain reasoning/trade-offs/alternatives and FR-4.1 rationale; current five-score verdict rule verified separately. | Rationale; runtime status |
| 662–680 CV/JD gaps decision | F/H/P: retain normalisation/prioritisation, targeted generation/follow-up rationale and FR-4.8; implemented skill comparison is narrower. | Rationale |
| 681–698 session-only storage decision | F/T/H/O: retain privacy, no retention/database, architectural simplicity and FR-6.1 rationale; old storage mechanism archived. | Rationale |
| 699–784 evaluator prompt | H/T: preserve full historical schema, score/decision thresholds, confidence, labels, feedback ordering, word counts and probes. Matching verdict thresholds remain current, but historical prompt/confidence/STAR/metric rules are not current contracts. | [Prompt design](architecture-prompt-design.md); runtime status |
| 785–834 question prompt | H/F: preserve context, scenario difficulty, type/gap/persona rules and validation. Original single-object shape/focus-area counts do not replace current explicit question contract. | Prompt design |

## What was retired from active instructions

Streamlit imports, decorators, upload widgets, session-state ownership, launcher
commands and the old proposed folder layout are obsolete. Historical snippets
remain only inside labelled documentation excerpts; no executable code, package,
launcher or frontend was restored. Duplicated summaries are replaced by links to
the overview/current source contracts. No broader documentation move occurred.

Historical decision rows in AGENTS.md retain original wording, dates, dependency
examples, branch names and deployment provenance. Its current application inventory
and commands remain updated. Precedence is consistently AGENTS.md, project rules,
then general rules. Explicit security/model-output/report verification is retained.
