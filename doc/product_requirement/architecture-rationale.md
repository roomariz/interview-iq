# CV-aware engine diagrams and design rationale

Historical design specification, preserved from `high-level-architecture.md` at Git HEAD
`8b3f21012f79d02ef8b076667796df038de0b317`, original lines 577–698.

This is an archival excerpt, not an implementation instruction or current contract.
Code blocks are historical illustrations only; no retired executable is restored.
Original dates, identifiers, examples and wording are retained for provenance.
See [classification and status](specification-preservation.md) and
[current runtime specifications](runtime-specifications.md) before implementation.

---

### CV-Aware Interview Engine Architecture

The CV-aware engine extends the core interview system by introducing structured personal context, controlled distribution logic, and targeted evaluation.

#### 1. CV Extraction & Structuring

![CV Extraction & Structuring](./architecture_&_flow_diagram/CV_Extraction_&_Structuring.png)

Key point
Extraction is not complete until schema validation succeeds. This ensures downstream determinism.

#### 2. Question Generation with Distribution

![Question Generation with Distribution](./architecture_&_flow_diagram/Question_Generation_with_Distribution.png)

Key point
Distribution is enforced at selection stage, not generation stage. This avoids drift.

#### 3. Gap Analysis & Targeted Questioning

![Gap Analysis & Targeted Questioning](./architecture_&_flow_diagram/Gap_Analysis_&_Targeted_Questioning.png)

Key point
Gap analysis is not static. It actively influences both question selection and follow-up depth.

---

### Solution Design Choices (What & Why)

#### 1. CV Integration via LLM (Not Rule-Based Parsing)

**What was chosen:**
- LLM-based extraction with enforced structured JSON output.

**Why:**
- CV formats are highly variable across PDF, text, and layout styles
- Rule-based parsing is fragile and does not generalise across formats
- LLM extraction enables semantic understanding, not just pattern matching
- Supports inference of seniority, domain exposure, and implicit skills
- Reduces maintenance overhead compared to rule-based systems

**Implementation:** #
- OpenRouter LLM with strict JSON schema enforcement
- Validation layer with retry on malformed output
- Output normalised before downstream use (FR-1.7)

---

#### 2. Weighted Question Distribution (40/30/20/10)

**What was chosen:**
- Deterministic distribution of question types across the session.

**Why:**
- Prevents excessive reliance on CV-driven questions
- Ensures coverage of role expectations, behaviour, and edge scenarios
- Reflects realistic interview structures
- Maintains consistency across sessions
- Supports redistribution where CV is not provided

**Implementation:**
- Distribution enforced at question selection stage, not generation
- Session-level tracking of counts against target allocation
- Closest-fit allocation applied across 5 base questions (FR-2.5)

---

#### 3. Problem-Solving Approach as a Core Dimension

**What was chosen:**
- A dedicated evaluation dimension assessing reasoning and decision-making.

**Why:**
- Interviews assess how decisions are made, not only outcomes
- Encourages structured articulation of reasoning
- Supports evaluation of trade-offs and alternative approaches
- Differentiates mid-level from senior-level performance
- Aligns with system design and behavioural interview expectations

**Implementation:**
- Included as a fifth scoring dimension (FR-4.1)
- Reflected explicitly in feedback and reasoning assessment sections

---

#### 4. CV vs JD Gap Analysis

**What was chosen:**
- Structured comparison between candidate profile and job requirements.

**Why:**
- Identifies missing or weak skill areas relevant to the target role
- Enables targeted questioning rather than generic coverage
- Reflects real interviewer behaviour in probing gaps
- Provides actionable direction for user improvement
- Increases relevance of both questions and feedback

**Implementation:**
- Normalisation of CV and JD skills into comparable categories
- Gap identification and prioritisation
- Used to bias question generation and follow-up prompts (FR-4.8)

---

#### 5. Session-Only CV Storage

**What was chosen:**
- Ephemeral storage of CV data within session state only.

**Why:**
- Avoids retention of sensitive personal data
- Reduces privacy and compliance burden
- Simplifies system architecture for MVP
- Aligns with stateless, session-driven design
- Eliminates need for data lifecycle management

**Implementation:**
- Stored in Streamlit session state
- Automatically cleared on session expiry or restart (FR-6.1)

---
