# CV-aware engine acceptance and testing design

Historical design specification, preserved from `PRODUCT_REQUIREMENT_DOCUMENT.md` at Git HEAD
`8b3f21012f79d02ef8b076667796df038de0b317`, original lines 365–524.

This is an archival excerpt, not an implementation instruction or current contract.
Code blocks are historical illustrations only; no retired executable is restored.
Original dates, identifiers, examples and wording are retained for provenance.
See [classification and status](specification-preservation.md) and
[current runtime specifications](runtime-specifications.md) before implementation.

---

### Implementation Checklist

#### Frontend (Streamlit)
- [ ] CV upload component (sidebar)
- [ ] CV profile display (optional)
- [ ] Screen 2: Question type indicator (e.g., "CV-based question")
- [ ] Screen 3: Problem-Solving Assessment section
- [ ] Screen 3: Updated evaluation breakdown (5 dimensions)
- [ ] Screen 6: Gap analysis section in summary
- [ ] Download functionality updated

#### Backend (Python/LLM)
- [ ] CV extraction LLM prompt + enforced JSON schema
- [ ] Gap analysis algorithm (CV vs JD)
- [ ] Question generation with type awareness
- [ ] Question distribution tracking
- [ ] Updated evaluation prompt (5 dimensions + reasoning)
- [ ] Reasoning feedback parsing
- [ ] Session summary with gap insights

#### Testing
- [ ] CV upload with PDF files (various encodings)
- [ ] CV upload with plain text
- [ ] Gap analysis accuracy (test cases)
- [ ] Question distribution validation (40/30/20/10)
- [ ] Reasoning evaluation consistency
- [ ] Session summary report generation
- [ ] Edge case testing (see Edge Cases section)

#### Security
- [ ] Input validation for all user-submitted content
- [ ] Injection detection for off-topic and prompt-injection attempts
- [ ] Session safety controls for CV data and interview state

#### Documentation
- [ ] API documentation for CV extraction
- [ ] Prompt engineering documentation (5 techniques)
- [ ] User guide for CV upload feature
- [ ] Admin guide for gap analysis tuning

---

### Integration Points

#### 1. Session State Structure
```python
st.session_state = {
    "configuration": {..., "cv_profile": {...}},
    "questions": [{..., "type": "cv_based|jd_based|..."}],
    "answers": [...],
    "gap_analysis": {...},
    "question_distribution": {...}
}
```

#### 2. LLM API Calls (Updated)
```python
# Question generation now includes CV context
generate_question(
    role=config['role'],
    cv_profile=st.session_state.cv_profile,  # NEW
    jd=config['jd'],
    gap_analysis=st.session_state.gap_analysis,  # NEW
    question_type="cv_based"  # NEW
)

# Evaluation now returns reasoning feedback
evaluate_answer(
    question=question,
    answer=user_answer,
    cv_context=st.session_state.cv_profile,  # NEW
    reasoning_focus=True  # NEW
)
```

#### 3. Report Generation (Updated)
```python
generate_report(
    session_data=st.session_state,
    include_gap_analysis=True,  # NEW
    include_recommendations=True  # NEW
)
```

---

### Success Criteria for Implementation

**Phase 1 Complete:**
- ✓ User can upload CV (PDF/text)
- ✓ System extracts skills, roles, projects
- ✓ Extracted profile stored in session
- ✓ No crashes or data loss on upload

**Phase 2 Complete:**
- ✓ Gap analysis generates list of missing/weak skills
- ✓ Questions follow 40/30/20/10 distribution
- ✓ Distribution validator confirms balance
- ✓ Gap-targeted follow-ups generated

**Phase 3 Complete:**
- ✓ Problem-Solving Approach dimension scores appear
- ✓ Reasoning feedback section displays correctly
- ✓ Scores reflect decision quality (not just rightness)
- ✓ Users understand "why" feedback

**Phase 4 Complete:**
- ✓ Session summary includes gap analysis
- ✓ Recommendations are actionable
- ✓ PDF/JSON exports include gap insights
- ✓ Users have clear next-steps roadmap

---

### Testing Strategy

#### Unit Tests
- CV extraction: test various formats, encodings
- Gap analysis: validate skill comparison logic
- Question distribution: ensure 40/30/20/10 balance
- Reasoning scoring: validate consistency across test cases

#### Integration Tests
- End-to-end flow: CV upload → question generation → evaluation → report
- Session state: verify persistence and clearing
- API calls: mock OpenRouter responses, validate parsing

#### User Acceptance Tests
- CV upload UX: smooth, clear error messages
- Gap feedback: useful, actionable recommendations
- Reasoning assessment: feels fair and constructive
- Report: clear and actionable

---

### Rollout Plan

**Week 1:** Phase 1 complete; internal testing
**Week 2:** Phase 2 complete; gap analysis testing
**Week 3:** Phase 3 complete; reasoning evaluation testing
**Week 4:** Phase 4 complete; full system testing
**Week 5:** Beta release to 50 users; feedback collection
**Week 6:** Refinements based on feedback; production release

---

## Document Metadata

| Property | Value |
|----------|-------|
| **Document ID** | PRD-2026-04-INTERVIEW-APP-001 |
| **Version** | 1.0 |
| **Last Updated** | April 23, 2026 |
| **Status** | Complete & Validated |
| **Author** | Project Documentation |
| **Reviewers** | Architecture, Product, QA |

---

**End of Document**
