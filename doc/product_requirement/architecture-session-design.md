# Original session data design

Historical design specification, preserved from `high-level-architecture.md` at Git HEAD
`8b3f21012f79d02ef8b076667796df038de0b317`, original lines 159–302.

This is an archival excerpt, not an implementation instruction or current contract.
Code blocks are historical illustrations only; no retired executable is restored.
Original dates, identifiers, examples and wording are retained for provenance.
See [classification and status](specification-preservation.md) and
[current runtime specifications](runtime-specifications.md) before implementation.

---

### JSON Schema & Data Structures

#### Session State Schema

```json
{
  "session_id": "uuid",
  "created_at": "2026-04-23T14:30:00Z",
  "expires_at": "2026-04-24T14:30:00Z",

  "configuration": {
    "role": "Backend Engineer",
    "difficulty": "Medium",
    "persona": "Strict",
    "response_style": "Detailed",
    "temperature": 0.7,
    "job_description": "string (optional)",

    "cv_profile": {
      "skills": {
        "technical": ["Python", "System Design", "Go", "Kubernetes"],
        "soft": ["Communication", "Leadership"]
      },
      "roles": [
        {
          "title": "Senior Backend Engineer",
          "duration_years": 2
        }
      ],
      "projects": [
        {
          "name": "API Optimization",
          "technologies": ["Python", "PostgreSQL", "Redis"],
          "description": "Reduced latency from 2s to 200ms",
          "impact": "10x performance improvement"
        }
      ],
      "experience_years": 6,
      "certifications": ["AWS Certified Developer"],
      "education": "string"
    }
  },

  "questions": [
    {
      "id": "q1",
      "sequence": 1,
      "type": "cv_based|jd_based|behavioural|deep_dive",
      "text": "string",
      "focus_areas": ["Performance", "Ownership"],
      "context": "string (optional)",
      "gap_focus": "string (optional)",
      "difficulty_score": 0.42,
      "timestamp_created": "2026-04-23T14:31:00Z"
    }
  ],

  "answers": [
    {
      "id": "a1",
      "question_id": "q1",
      "text": "string",
      "character_count": 350,
      "timestamp_submitted": "2026-04-23T14:34:00Z",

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
          "relevance": "Addresses question directly",
          "structure": "Needs clearer STAR organisation",
          "specificity": "Lacks measurable outcomes",
          "communication": "Clear and easy to follow",
          "problem_solving_approach": "Reasoning not fully articulated"
        },

        "key_issues": [
          "Missing measurable outcomes",
          "Insufficient explanation of decisions"
        ],

        "improvements": [
          "Include quantifiable impact",
          "Explain reasoning and trade-offs"
        ],

        "example_answer": "string",

        "reasoning_feedback": {
          "clarity": "string",
          "alternative_approaches": "string",
          "trade_off_awareness": "string"
        },

        "follow_up_question": "string"
      },

      "timestamp_evaluated": "2026-04-23T14:38:00Z"
    }
  ],

  "gap_analysis": {
    "cv_skills": ["Python", "System Design", "Go"],
    "jd_requirements": ["Python", "Distributed Systems", "Go", "Cloud Architecture"],
    "missing_skills": ["Distributed Systems", "Cloud Architecture"],
    "weak_areas": ["Cloud platforms"],
    "strength_areas": ["Backend development", "Performance optimisation"],
    "gap_targeted_questions_generated": 1
  },

  "question_type_distribution": {
    "cv_based_asked": 2,
    "jd_based_asked": 2,
    "behavioral_asked": 1,
    "deep_dive_asked": 0,
    "target_distribution": {
      "cv_based": 2,
      "jd_based": 2,
      "behavioral": 1,
      "deep_dive": 0
    }
  },

  "session_stats": {
    "total_base_questions": 5,
    "total_follow_ups": 3,
    "total_answers": 8,
    "average_score": 5.4,
    "duration_minutes": 18,
    "best_dimension": "Communication",
    "weakest_dimension": "Problem-Solving Approach"
  }
}
```
