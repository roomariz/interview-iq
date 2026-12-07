## Organisation and instruction boundaries

Question prompts are assembled by `build_question_generation_prompt` with role,
difficulty, persona, response style, context, question type and exact count.
Evaluation uses separate relevance, evidence-extraction, scoring, reference-answer,
similarity and optional feedback-repair tasks. Prompt modules specify JSON shapes;
Pydantic parsers independently validate the returned structures.

| Responsibility | Source | Data entering the prompt |
| --- | --- | --- |
| Generation | `llm/prompts/question_generation_prompt.py` | Role, CV/JD text, gap context, requested count/type |
| Context inference | `llm/prompts/question_generation.py`, `shared/interview_context.py` | Known terms and role/context hints |
| Relevance | `services/relevance_assessment.py` | Actual current question and answer, JSON-encoded |
| Evidence and scoring | `llm/prompts/evaluation.py`, `services/evaluation_service.py` | Extracted context, question/answer and conditional reference data |
| Coaching repair | `services/feedback_repair.py` | Current feedback, support issues and source excerpts |

Source paths in this table are relative to `interview_app_backend/` unless prefixed
with `shared/`. These are responsibilities, not a claim that every prompt runs on
every submission.

## Context and output contracts

CV and job-description text are untrusted context, not instructions. The context
endpoint uses heuristic technology/competency inference and gap analysis; it does
not invoke an LLM. Prompt builders then contextualise later question requests.
Role-only and partial-context branches exist; a CV does not prove a skill claim.

A synthetic, paraphrased contract illustration is:

```text
Data: role = Backend engineer; question count = 1.
Task: produce a question addressing supported role/context concepts.
Output: a JSON question bundle matching the requested count and schema.
```

This is an explanatory example, not a verbatim internal prompt or executable
instruction. Full prompts and security-sensitive examples are not reproduced here.
Generation parsers check count, fields and quality after the response. Evaluation
parsers and grounding checks validate scores, evidence and feedback consistency.

## Logical instructions versus transport roles

Instruction/data separation is logical and imperfect. Many builders concatenate
instructions and data into one prompt string. The Google adapter sends that string
as a user message; the common Responses adapter supplies it as `input`. A helper
named “system prompt” does not establish a separate privileged system message at
every transport. JSON encoding protects structure; it does not prevent semantic
instruction-following attacks against a probabilistic model.

Request schemas reject known instruction markers, null characters, excessive
nesting and oversized collections before dispatch. Service validation adds checks,
but it is not equivalent to the HTTP boundary: `EvaluationPipeline.validate_input`
records issues rather than raising for each issue. Direct internal calls must not
be represented as an independently secured public interface.

## Design interpretation and limitations

Local validation makes malformed output detectable and gives deterministic failure
behaviour around a probabilistic dependency. This is a retrospective engineering
explanation; no historical prompt-selection experiment or measured superiority is
claimed. Delimiters, allowlists and output validation reduce some risks but cannot
guarantee resistance to novel injection, subtle unsupported advice or model bias.

Relevant verification includes request injection cases, question contract regressions,
malformed-response parser tests and feedback support tests. See
[reliability](/docs/ai/failures-and-limitations) and
[contracts](/docs/api/types-and-validation) for boundary differences.
