# CV-aware engine delivery design

Historical design specification, preserved from `PRODUCT_REQUIREMENT_DOCUMENT.md` at Git HEAD
`8b3f21012f79d02ef8b076667796df038de0b317`, original lines 186–364.

This is an archival excerpt, not an implementation instruction or current contract.
Code blocks are historical illustrations only; no retired executable is restored.
Original dates, identifiers, examples and wording are retained for provenance.
See [classification and status](specification-preservation.md) and
[current runtime specifications](runtime-specifications.md) before implementation.

---

## File Structure

```
interview-practice-app/
├── rrizwa-AE.1.5-main/
│   └── product_requirement/
│       ├── PRODUCT_REQUIREMENT_DOCUMENT.md  (this file)
│       ├── screen.md
│       └── mock_ups/
├── idea.md
├── suggestion.md
├── follow-up/
│   └── follow-up.md
├── high level/
│   └── high level.md
├── answer sample/
│   └── answer sample.md
├── current question/
│   └── current-question.md
├── json/
│   └── json.md
├── performance/
│   └── (performance notes)
├── screen 8a web view/
│   └── report.md
├── screen 8b pdf/
│   └── report.md
└── production-ready system prompt set.md
```

---

## Implementation Guide: CV-Aware Engine

### Phase 1: Core CV Upload & Extraction (Week 1–2)

#### Deliverables
1. CV upload UI component (Streamlit file uploader)
2. CV text parsing (PDF + plain text)
3. LLM extraction pipeline with enforced JSON schema
4. Session state storage for CV profile

#### Technical Tasks
```python
# 1. Create CV extraction prompt (prompt engineering)
cv_extraction_prompt = """
Extract structured data from the CV.
Output MUST be valid JSON with fields: skills, roles, projects, experience_years
"""

# 2. Implement CV upload handler
@st.sidebar
def cv_upload_section():
    cv_file = st.file_uploader("Upload CV (PDF/TXT)")
    if cv_file:
        cv_text = extract_text(cv_file)
        cv_profile = extract_cv_profile(cv_text)
        st.session_state.cv_profile = cv_profile

# 3. Store in session
st.session_state.cv_profile = {
    "skills": [...],
    "roles": [...],
    "projects": [...],
    "experience_years": X
}
```

---

### Phase 2: Gap Analysis & Question Distribution (Week 2–3)

#### Deliverables
1. CV vs JD comparison algorithm
2. Skill gap identification logic
3. Question type distribution tracker
4. Gap-aware question generation prompt

#### Technical Tasks
```python
# 1. Gap analysis function
def analyze_cv_jd_gap(cv_profile, jd_text):
    cv_skills = extract_keywords(cv_profile['skills'])
    jd_skills = extract_keywords(jd_text)
    gaps = jd_skills - cv_skills
    strengths = cv_skills & jd_skills
    return {"gaps": gaps, "strengths": strengths}

# 2. Question distribution tracker
st.session_state.question_distribution = {
    "cv_based_target": 2,
    "cv_based_asked": 0,
    "jd_based_target": 1.5,
    "jd_based_asked": 0,
    # ... etc
}

# 3. Question generation with type awareness
def generate_question(type, cv_profile, gap_analysis):
    if type == "cv_based":
        prompt += f"Reference this experience from CV: {random.choice(cv_profile['projects'])}"
    elif type == "gap_targeted":
        prompt += f"Focus on this skill gap: {random.choice(gap_analysis['gaps'])}"
    # ... call LLM
```

---

### Phase 3: Problem-Solving Approach Evaluation (Week 3–4)

#### Deliverables
1. Updated evaluation schema (5 dimensions)
2. Reasoning assessment system prompt
3. Problem-Solving Approach scoring logic
4. UI update for Screen 3 (new dimension + assessment section)

#### Technical Tasks
```python
# 1. Update evaluation system prompt
evaluation_prompt = """
Evaluate answer on 5 dimensions:
    [... existing 5 dimensions ...]
5. Problem-Solving Approach (0-10):
   - Logical flow and clarity of reasoning
   - Quality of decision-making explanation
   - Trade-off awareness and articulation
   - Justification of chosen solution

Also provide reasoning_feedback section:
{
  "clarity": "...",
  "alternative_approaches": "...",
  "trade_off_awareness": "..."
}
"""

# 2. Parse and display reasoning assessment
def display_reasoning_feedback(feedback_data):
    st.subheader("Problem-Solving Assessment")
    st.metric("Approach Quality", feedback_data['scores']['problem_solving_approach'])
    st.write("Observations:")
    for obs in feedback_data['reasoning_feedback']['observations']:
        st.write(f"• {obs}")
```

---

### Phase 4: Session Summary & Gap Insights (Week 4)

#### Deliverables
1. Question-level report for each evaluated answer
2. Session-level report with gap analysis
3. Skill recommendations based on gaps
4. Download functionality (PDF/JSON with gap insights)

#### Technical Tasks
```python
# 1. Generate gap-aware session summary
def generate_session_summary(session_data):
    summary = {
        "performance": {...},
        "gap_analysis": {
            "identified_gaps": session_data['gap_analysis']['gaps'],
            "strength_areas": session_data['gap_analysis']['strengths'],
            "recommendation": f"Focus on {top_gap}..."
        },
        "next_steps": [...]
    }
    return summary

# 2. Export to PDF with gap-aware formatting
def export_session_pdf(summary, cv_profile, jd_text):
    # Include gap analysis in report
    pdf.add_section("Skill Gaps Identified", summary['gap_analysis']['gaps'])
    pdf.add_section("Recommended Focus", summary['gap_analysis']['recommendation'])
```

---
