# Original responsibilities and request flow

Historical design specification, preserved from `high-level-architecture.md` at Git HEAD
`8b3f21012f79d02ef8b076667796df038de0b317`, original lines 1–158.

This is an archival excerpt, not an implementation instruction or current contract.
Code blocks are historical illustrations only; no retired executable is restored.
Original dates, identifiers, examples and wording are retained for provenance.
See [classification and status](specification-preservation.md) and
[current runtime specifications](runtime-specifications.md) before implementation.

---

## High-Level Architecture

### System Overview

![High-Level Architecture](./architecture_&_flow_diagram/High_Level_Architecture.png)

The architecture supports phased feature rollout. Phase 1 operates as a session-based system with the core interview loop. Later phases add personalisation, advanced evaluation, and growth features without requiring architectural redesign.

### Architectural Responsibilities

**Frontend (Streamlit)**
- Handles user interaction and UI rendering
- Manages session state lifecycle
- Orchestrates API calls to the LLM API layer
- Displays questions, answers, feedback, and reports

**Session State (In-Memory)**
- Stores all session data for the duration of the session
- Maintains continuity across screens and interactions
- Holds configuration data in Phase 1
- Adds CV profile and gap analysis data in Phase 2
- Cleared on session expiry or restart

**LLM API Layer (OpenRouter)**
- Routes requests to selected models
- Applies model parameters (e.g. temperature)
- Returns structured responses for downstream parsing

**LLM (Model Layer)**
- Performs:
  - question generation
  - answer evaluation
  - reasoning assessment
  - follow-up generation
- Produces structured JSON outputs for deterministic handling

### Data Flow Overview

1. **User Configuration**
   - User inputs role, difficulty, persona, and response style in Phase 1
   - Optional CV and job description inputs are added in Phase 2
   - Stored in session state

2. **Question Generation**
   - Session context and prompt sent to LLM API
   - LLM returns structured question
   - Question stored and rendered

3. **Answer Submission**
   - Input validated locally
   - Submitted with full context to LLM

4. **Evaluation**
   - LLM returns structured evaluation (scores, feedback, follow-up)
   - Stored in session state and displayed

5. **Iteration**
   - Follow-up or next question generated based on evaluation

6. **Reporting**
   - Aggregated session data formatted into basic or advanced PDF/JSON output depending on phase

### Architectural Constraints

- All LLM interactions enforce structured JSON output for deterministic parsing and UI rendering
- No persistent database is used in MVP; all data resides in session state
- Session data is isolated per user and cleared on expiry or restart

### Technology Stack

| Layer         | Technology                | Purpose                                                   |
| ------------- | ------------------------- | --------------------------------------------------------- |
| Frontend      | Streamlit                 | Interactive UI with minimal frontend overhead             |
| Backend       | Python                    | Application logic, prompt orchestration, API coordination |
| LLM API       | OpenRouter                | Model access and routing across providers                 |
| Deployment    | Docker + Cloud (optional) | Containerised deployment and scalability                  |
| Session State | Streamlit Session State   | In-memory session storage (MVP, no database)              |

### Data Flow

#### 1. Setup Phase

```plaintext
User Input (role, difficulty, persona, JD, CV)
  → Stored in session state
  → Available for downstream processing
```

#### 2. Question Generation

```plaintext
System Prompt
  + User Configuration
  + CV Profile (if available)
  + Gap Analysis (if JD provided)
  + Question Type
  → API call (OpenRouter)
  → LLM returns structured question
  → Stored and rendered in UI
```

#### 3. Answer Submission

```plaintext
User Answer
  → Real-time validation (length, relevance)
  → If valid: proceed
  → If invalid: inline warning (no interruption)
```

#### 4. AI Evaluation

```plaintext
Evaluation Prompt (structured)
  + Question Context
  + User Answer
  → API call (OpenRouter)
  → LLM returns structured JSON:
      - scores
      - feedback
      - improvements
      - example answer
      - follow-up question
  → Parsed and displayed
```

#### 5. Report Generation

```plaintext
Session Data Aggregation
  → Template rendering (Markdown/HTML)
  → Export as PDF or JSON
  → Delivered to user
```

### API Integration

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.getenv("OPENROUTER_API_KEY"),
    base_url="https://openrouter.ai/v1",
)

def call_llm(system_prompt, user_prompt, model="google/gemma-4-31b-it:free", temperature=0.7):
    response = client.chat.completions.create(
        model=model,
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_prompt},
        ],
        temperature=temperature,
    )
    return response.choices[0].message.content
```
