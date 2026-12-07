## Relevance is separate from answer quality

InterviewIQ assesses whether an answer addresses the actual question before detailed
scoring. A short, partial or poorly structured answer may be relevant. Missing STAR,
historical outcomes or metrics must not by themselves establish off-topic status.
Technical, troubleshooting, system-design and hypothetical questions use their
substance as the rubric boundary.

## Decision flow

| Input or semantic result | Implemented behaviour |
| --- | --- |
| Empty answer at the semantic helper | Off-topic result; normal HTTP minimum length rejects this earlier |
| Valid relevant or partial assessment | Continue to detailed evaluation |
| Off-topic, confidence at least 0.85, non-empty exact quotes from both inputs | Permit early relevance gate |
| Off-topic without that support | Convert to uncertain and cap confidence at 0.49 |
| Invalid output or unavailable semantic assessment | Uncertain with confidence zero; do not fabricate an off-topic decision |
| Legacy `YES` | Relevant at 0.7 with question type `other`; bare `NO` is not accepted evidence |

`classify_relevance` also produces a local preclassification. The semantic
assessment is authoritative for the gate; disagreement becomes a conflict signal,
not a vote that automatically rejects the answer. Uncertain assessments continue
to scoring and are marked provisional by final output processing.

## Early exit and downstream consistency

On a confirmed off-topic result, `EvaluationPipeline.run` builds a deterministic
gate response and skips reference-answer, similarity, evidence and scoring calls.
The five core scores are relevance 1, structure 3, specificity 1, communication 6
and problem-solving 2. They indicate limited assessment, not a full rubric evaluation.
Additional historical score fields may be present but do not enter the core average.

The final verdict is fail, score confidence and grounding are zero, trust is low,
and decision confidence is high. This deliberately distinguishes certainty of the
off-topic decision from confidence in detailed scoring. Reference/example text is
empty; feedback redirects to the original question and memory is withheld.

The scoring parser rejects a contradictory off-topic claim, a changed question or
a relevance-gate flag in the scoring response. It cannot silently replace the
question-bound semantic assessment with a different scoring-stage judgement.

## Limits and verification

Exact quote membership is a syntactic support check. It cannot establish that the
model's semantic interpretation is correct, fair or robust across languages.
Uncertain continuation avoids an unsupported rejection but can still incur provider
calls and produce provisional feedback. Human review remains appropriate.

Source: `services/relevance_assessment.py#parse_relevance`,
`services/evaluation_pipeline.py#EvaluationPipeline`, `services/relevance_gate.py`
and `services/evaluation_output.py`, under `interview_app_backend/`.
`tests/test_relevance_regression.py` and `tests/test_evaluation_pipeline.py` cover
question substance, uncertain/conflicting classifications and early exits.
