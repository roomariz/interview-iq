# Original evaluation and report output design

Historical design specification, preserved from `high-level-architecture.md` at Git HEAD
`8b3f21012f79d02ef8b076667796df038de0b317`, original lines 409–576.

This is an archival excerpt, not an implementation instruction or current contract.
Code blocks are historical illustrations only; no retired executable is restored.
Original dates, identifiers, examples and wording are retained for provenance.
See [classification and status](specification-preservation.md) and
[current runtime specifications](runtime-specifications.md) before implementation.

---

#### Evaluation Response Schema (from OpenRouter API)

```json
{
  "evaluation": {
    "overall_decision": "pass|borderline_pass|fail",
    "confidence": 0.87,

    "scores": {
      "relevance": 7,
      "structure": 4,
      "specificity": 4,
      "communication": 7,
      "problem_solving_approach": 5
    },

    "labels": {
      "relevance": "Addresses the question directly",
      "structure": "Needs clearer STAR organisation",
      "specificity": "Lacks measurable outcomes",
      "communication": "Clear and easy to follow",
      "problem_solving_approach": "Reasoning not fully articulated"
    }
  },

  "feedback": {
    "summary": "string",

    "strengths": [
      "Clear communication of the problem"
    ],

    "key_issues": [
      "Missing measurable outcomes",
      "Insufficient explanation of decisions"
    ],

    "improvements": [
      "Include quantifiable impact",
      "Explain reasoning and trade-offs",
      "Discuss alternative approaches"
    ]
  },

  "reasoning_assessment": {
    "clarity": "string",
    "alternative_approaches": "string",
    "trade_off_awareness": "string"
  },

  "example_answer": {
    "text": "string",
    "structure_hint": "STAR|Concise|Detailed"
  },

  "follow_up": {
    "question": "string",
    "type": "probe_gap|probe_strength|clarification",
    "target_dimension": "problem_solving_approach"
  },

  "cv_gap_insights": {
    "identified_gap": "string",
    "suggested_focus": "string",
    "justification": "string"
  }
}
```

#### Session Summary Report Schema

```json
{
  "report": {
    "session_id": "uuid",
    "generated_at": "2026-04-23T14:50:00Z",
    "duration_minutes": 18,

    "configuration": {
      "role": "Backend Engineer",
      "difficulty": "Medium",
      "persona": "Strict"
    },

    "performance_summary": {
      "overall_score": 5.4,
      "max_score": 10,
      "readiness_rating": 0.68,
      "decision": "pass|borderline|fail"
    },

    "scores_by_dimension": {
      "relevance": { "average": 7, "trend": "stable" },
      "structure": { "average": 4.4, "trend": "improving" },
      "specificity": { "average": 4.2, "trend": "improving" },
      "communication": { "average": 6.8, "trend": "stable" },
      "problem_solving_approach": { "average": 5, "trend": "stable" }
    },

    "strengths": [
      "Clear communication of ideas",
      "Relevant use of experience",
      "Strong understanding of domain fundamentals"
    ],

    "weaknesses": [
      "Limited use of measurable outcomes",
      "Inconsistent answer structure",
      "Insufficient explanation of trade-offs",
      "Limited discussion of alternative approaches"
    ],

    "gap_analysis": {
      "identified_gaps": ["Distributed Systems", "Cloud Architecture"],
      "strength_areas": ["Backend Development", "Performance Optimisation"],
      "recommendation": "Focus on distributed systems and scalable architecture scenarios"
    },

    "questions_summary": [
      {
        "sequence": 1,
        "type": "cv_based|jd_based|behavioral|deep_dive",
        "score": 5.4,
        "decision": "pass|borderline|fail"
      }
    ],

    "dimension_trends": {
      "relevance": "stable",
      "structure": "improving",
      "specificity": "improving",
      "communication": "stable",
      "problem_solving_approach": "stable"
    },

    "next_steps": [
      {
        "priority": "high",
        "action": "Use STAR structure consistently in responses"
      },
      {
        "priority": "high",
        "action": "Include measurable impact in all examples"
      },
      {
        "priority": "medium",
        "action": "Practise explaining technical trade-offs"
      },
      {
        "priority": "medium",
        "action": "Prepare distributed systems scenarios"
      }
    ],

    "benchmarking": {
      "peer_percentile": 72,
      "sample_size": 1200,
      "role_cohort": "Backend Engineer",
      "experience_band": "5-8 years",
      "expected_level": "mid_to_senior",
      "gap_to_target": "moderate"
    }
  }
}
```

---
