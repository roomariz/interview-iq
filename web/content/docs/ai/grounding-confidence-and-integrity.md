## Evidence grounding

Model-generated scores and coaching can disagree with the answer or each other.
`extract_evidence_context` requests structured evidence, then `build_evaluation_context`
associates it with local numeric and linguistic signals from the actual answer.
Metrics, structure, reasoning, trade-offs and alternatives contribute evidence;
years, version strings and team counts are distinguished from impact numbers by
heuristics. This is not external fact-checking of a candidate's claimed outcome.

`ground_evaluation_result` enforces consistency with that context. Its declared
priority is evidence → scores → labels → feedback → reasoning → follow-up → trust.
It recalculates trust/decision details and removes the nested warning trust alias.
Behavioural specificity may be capped without metrics; non-behavioural answers do
not inherit that requirement. Contradictions produce traceable warnings.

## Supported coaching and repair

`clean_feedback` removes recognised unsupported technology, wrong-rubric,
metric and score/feedback contradictions. `validate_feedback_support` requires
matching source excerpts for coaching claims. Support quotes require at least eight
characters in both question and answer. Matching normalises Unicode, apostrophes,
whitespace, case and trailing full stops before substring comparison; it is not
byte-exact matching. A matching quote still does not prove entailment.

Synthetic distinction: an answer saying “I inspect the query plan before changing
an index” can support coaching about diagnostic ordering. It cannot support praise
for a cache migration absent from the inputs. These are illustrative statements,
not recorded live-provider results.

If accepted strengths and checked support are missing, `repair_feedback` makes
one coaching-only correction attempt. It validates repaired lists and source
support, preserves accepted original coaching and records prior issues. The repair
does not replace scores, relevance or trust. Unavailable repair leaves the validated
original and records failure; empty feedback may remain incomplete.

The example-answer endpoint improves the submitted answer; it does not receive
the current question. Free mode returns an availability notice. Reference-answer
generation belongs to the non-free evaluation branch, not every request.

## Confidence calculation and thresholds

`_score_confidence` averages evidence-extractor confidence values, excluding the
metrics component for non-behavioural questions, subtracts contradiction/anomaly
penalties, clamps to 0–1 and rounds to two decimals. Local markers identify
contradictions; model-supplied evidence confidence is not a calibrated probability.
Penalty constants and complete classifications remain in `evaluation_signals.py`:

| Signal family | Subtractions from mean confidence |
| --- | --- |
| Dimension contradictions | Metrics 0.12; structure 0.10; reasoning 0.12; trade-offs 0.10; alternatives 0.10 |
| Numeric anomalies | Ambiguous metrics 0.05; fake metrics 0.14; non-impact numbers 0.10; misleading metrics 0.18 |
| Classifier conflict | 0.12 |

The formula uses detected dimension-contradiction buckets and anomaly flags;
separate extraction contradiction flags can also force low trust through severity.

| Indicator | Meaning and implemented boundary |
| --- | --- |
| Score confidence / grounding score | Evidence support after consistency penalties; final aliases are reconciled conservatively |
| Relevance confidence | Semantic assessor confidence; uncertain assessment is capped earlier |
| Completeness | Fraction of five evidence booleans present, rounded to two decimals; not a mandatory quality rubric |
| Pipeline overall | Minimum of relevance and grounding; uncertain is initially capped at 0.29 |
| Final overall | Recomputed minimum of relevance and reconciled score confidence; finalisation does not repeat the 0.29 cap |
| Final trust | Low below 0.45 or with material risks/contradictions; medium below 0.78 or with remaining issues/flags; otherwise high |
| Grounding label | Strong at least 0.7, partial at least 0.4, otherwise weak |

Intermediate helpers use other labels (for example 0.75/0.45 confidence levels).
They must not be documented as the universal final threshold. Final uncertain
relevance always yields low trust and provisional assessment regardless of a
numerically higher overall value. Off-topic has low scoring depth but high decision
confidence; ordinary low reliability leaves the candidate's verdict intact.

## Output integrity and memory

`finalise_evaluation` takes the minimum available numeric score-confidence aliases,
records reliability issues and synchronises root/nested decision fields. Recognised
unsupported claims and suspect metrics can yield `hallucination_risk` with failure
scope `evaluation_reliability`. The flag is not an accusation that the candidate lied.
Uncertain or unvalidated conclusions are withheld from memory and future-session
memory is returned empty. There is no durable learning store behind that field.

The calibration module contains illustrative cases and optional band targets.
Neither those fixtures nor mocked regression tests establish empirical calibration,
fairness or hallucination elimination. Remaining risks include valid-looking but
incorrect extraction, semantic overreach, missed technologies and quote misuse.

## Source and verification

Under `interview_app_backend/services/`: `evaluation_signals`, `evaluation_interpretation`,
`evaluation_grounding`, `feedback_integrity`, `feedback_support`, `feedback_repair`,
`pipeline_output` and `evaluation_output` implement these stages. Relevant suites
include `test_evaluation_targeted_trust.py`, `test_evaluation_pipeline.py`,
`test_feedback_integrity_regression.py` and `test_trust_consistency.py`.
See [test evidence](/docs/testing/evidence-and-gaps) for executed versus associated tests.
