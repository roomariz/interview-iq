## Evaluation has conditional branches

The HTTP handler validates `EvaluationRequest`, then calls `evaluate_submission`.
The pipeline strips question/answer text and records input issues. HTTP validation
is the rejecting boundary; the internal issue list is not itself an early exit.

![Evaluation branches: Semantic relevance can exit as off-topic; otherwise free mode skips reference and similarity, evidence and scoring are validated, feedback may be repaired, and grounding and finalisation construct the result.](/docs-assets/evaluation-branches.svg)

Text equivalent: request validation → semantic relevance. Confirmed off-topic exits
with deterministic feedback. Otherwise ordinary models may generate a reference and
similarity; free models skip both. Evidence → scoring → feedback support/optional
repair → grounding → decision adjustments → final reconciliation produce output.

## Detailed assessment path

`evaluate_answer` extracts evidence through a task-labelled model call and builds
`evaluation_context` with local numeric/structure/reasoning signals. The scoring
prompt uses that context, actual question/answer, type-specific criteria and any
reference data. Structured parsing validates the result; scoring-stage relevance
contradictions are rejected. Feedback cleaning, support validation and at most one
repair attempt precede consistency/grounding checks.

The pipeline regenerates a question-bound probe, marks classifier conflict, derives
confidence/failure metadata and adjusts interpretation. `finalise_evaluation` cleans
again, reconciles confidence aliases, derives the final verdict and strips stale
presentation fields. An exception is not evidence that an answer deserved a fail.
The narrow `ValueError` fallback in `evaluate_submission` lacks required score fields;
the HTTP response schema rejects it rather than returning a fabricated assessment.

## Five dimensions and deterministic decision

| Key | Interpretation |
| --- | --- |
| `relevance` | Addresses the question |
| `structure` | Coherent organisation or diagnostic sequence |
| `specificity` | Concrete applicable evidence, steps and decisions |
| `communication` | Clear explanation |
| `problem_solving_approach` | Reasoning and approach |

The HTTP score contract requires integer values from 0 to 10. Let the five values
be r, s, p, c and a, with A = (r + s + p + c + a) / 5. Rules run in this order:

1. All zero → fail.
2. A ≥ 7 **and** a ≥ 6 → pass.
3. A < 5 **or** a ≤ 4 → fail.
4. Otherwise → borderline pass.

There is no intermediate rounding in this decision. The standalone helper converts
each supplied value with `int(value or 0)` and uses zero for absent dimensions;
it is not a general validator. Invalid strings can raise and values outside the
range are not clamped there. HTTP schemas reject invalid scores earlier.

## Worked examples verified against source

Values are in the dimension order above. Each row is an executable documentation
fixture; the local documentation verifier recomputes the average and verdict.

| Values | Average | Result | Boundary illustrated |
| --- | --- | --- | --- |
| 7, 7, 7, 8, 6 | 7.0 | pass | Both pass thresholds satisfied |
| 8, 8, 8, 8, 5 | 7.4 | borderline pass | High mean does not replace reasoning minimum |
| 9, 9, 9, 9, 4 | 8.0 | fail | Reasoning floor overrides high mean |
| 5, 5, 5, 5, 5 | 5.0 | borderline pass | Equality at lower mean boundary |
| 4, 5, 5, 5, 5 | 4.8 | fail | Mean below five |
| 0, 0, 0, 0, 0 | 0.0 | fail | No score evidence |
| 1, 3, 1, 6, 2 | 2.6 | fail | Off-topic gate's core scores |

## Grounding, overrides and normalisation

For behavioural questions without detected metrics, consistency processing caps
specificity at three. That cap does not apply universally to technical/hypothetical
answers. Inconsistent topic evidence can cap relevance; confirmed off-topic forces
fail. Reliability adjustments preserve the score-based verdict on the ordinary path:
low confidence marks provisional assessment instead of downgrading a pass.

Normalisation is disabled by default. `build_normalisation_detail` independently
clamps/coerces scores, rounds the raw mean to two decimal places and optionally maps
bands: ≥8.5 → 8.8, ≥6.5 → 7.2, ≥4.5 → 5.6, otherwise → 3.2. These illustrative
calibration targets do not alter the decision helper. They are not empirical
validation or statistical calibration. UI summaries have separate display rounding.

Implementation: `shared/scoring.py`, `evaluation_pipeline.py`, `evaluation_service.py`,
`evaluation_rules.py`, `evaluation_calibration.py` and `evaluation_output.py` in
`interview_app_backend/services/`. Relevant tests include scoring, relevance,
pipeline and confidence/feedback regressions. No scientific validity is claimed.
