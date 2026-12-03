# Original CV and evaluation input design

Historical design specification, preserved from `high-level-architecture.md` at Git HEAD
`8b3f21012f79d02ef8b076667796df038de0b317`, original lines 303–408.

This is an archival excerpt, not an implementation instruction or current contract.
Code blocks are historical illustrations only; no retired executable is restored.
Original dates, identifiers, examples and wording are retained for provenance.
See [classification and status](specification-preservation.md) and
[current runtime specifications](runtime-specifications.md) before implementation.

---

#### CV Extraction Schema

```json
{
  "cv_profile": {
    "raw_text": "string",

    "skills": {
      "technical": ["Python", "Java", "System Design", "Kubernetes"],
      "soft": ["Leadership", "Communication", "Project Management"]
    },

    "experience": [
      {
        "role": "Senior Backend Engineer",
        "company": "TechCorp",
        "start_date": "2022-01",
        "end_date": "2024-01",
        "responsibilities": ["string"],
        "technologies": ["Python", "PostgreSQL", "AWS"]
      }
    ],

    "projects": [
      {
        "name": "API Optimisation",
        "description": "Reduced latency from 2s to 200ms",
        "technologies": ["Python", "Redis", "PostgreSQL"],
        "impact": {
          "metric": "latency",
          "before": "2s",
          "after": "200ms",
          "improvement": "10x"
        },
        "ownership": "Led implementation"
      }
    ],

    "certifications": [
      {
        "name": "AWS Certified Developer",
        "issuer": "Amazon Web Services",
        "year": 2023
      }
    ],

    "education": [
      {
        "degree": "BSc Computer Science",
        "institution": "University Name",
        "year_completed": 2020
      }
    ],

    "total_experience_years": 6,
    "seniority_level": "Senior"
  }
}
```

#### Evaluation Request Schema (to OpenRouter API)

```json
{
  "metadata": {
    "role": "Backend Engineer",
    "difficulty": "Medium",
    "difficulty_score": 0.45,
    "persona": "Strict",
    "response_style": "Detailed"
  },

  "question_context": {
    "question_id": "q1",
    "type": "cv_based|jd_based|behavioral|deep_dive",
    "text": "string",
    "focus_areas": ["Performance", "Ownership"]
  },

  "user_input": {
    "answer": "string",
    "character_count": 350
  },

  "cv_context": {
    "skills": ["Python", "System Design"],
    "experience_years": 6,
    "recent_focus": "Performance optimisation"
  },

  "jd_context": "string",

  "evaluation_constraints": {
    "scoring_scale": "0–10",
    "dimensions": [
      "relevance",
      "structure",
      "specificity",
      "communication",
      "problem_solving_approach"
    ],
    "require_structured_output": true
  }
}
```
