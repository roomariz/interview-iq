# AI engineering claim verification

7 December 2026, Europe/Berlin. Local working tree on `frontend-update`,
source base `1b4bde7dd1079cf4fd814312245eec39d48cfeec`. No commit/push/deployment.

## Claim register

`services/` and `llm/` below are relative to `interview_app_backend/`; tests are under `tests/`.
All rows are current source self-review; retrospective explanations are explicitly labelled in pages.
Historical results are cited separately. No independent approval is claimed.

| ID / page | Material claim | Supporting implementation | Associated tests | Status / limits |
| --- | --- | --- | --- | --- |
| P1 / ai/providers | Factory honours selection and existing adapters; capabilities/fallback differ | config/provider_selection.py#model_options; interview_app_backend/llm/client.py#call_llm | test_provider_selection.py; test_google_provider.py; test_ollama_provider.py | Source verified; Service fallback differs from pinned artefacts; no current free availability claim |
| P2 / ai/prompts | Logical data boundaries do not guarantee privileged transport roles | interview_app_backend/llm/prompts/question_generation_prompt.py#build_question_generation_prompt; llm/google_chat.py | test_question_generation_contract.py; test_validation.py | Source verified; Paraphrase only; injection limitations explicit |
| Q1 / ai/contextual-and-adaptive-questions | One-step browser progression, bounded history and validated fallback | services/question_session_requests.py#get_next_question_for_session; services/question_sequence.py#build_question_prompt_context | test_single_question_steps.py; test_question_contract_regression.py | Source verified; Planning metadata is not proven score-driven difficulty adaptation |
| R1 / ai/relevance | Off-topic requires >=0.85 and exact non-empty source excerpts; uncertainty continues | services/relevance_assessment.py#parse_relevance; services/evaluation_pipeline.py#EvaluationPipeline | test_relevance_regression.py; test_evaluation_pipeline.py | Source verified; Quote membership does not prove semantic correctness |
| E1 / ai/evaluation-and-scoring | Off-topic exit; free skips reference/similarity; evidence/scoring/repair/grounding/finalisation branches | services/evaluation_pipeline.py; services/evaluation_service.py; services/evaluation_output.py | test_evaluation_pipeline.py; test_feedback_integrity_regression.py | Source verified; Internal input issue list is not a rejecting validator |
| S1 / ai/evaluation-and-scoring | Five-score mean and reasoning floor, no verdict rounding | shared/scoring.py#derive_overall_decision | test_documentation_examples.py | Source verified; Seven actual Markdown rows executed; helper not a general validator |
| S2 / ai/evaluation-and-scoring | Optional band targets disabled by default; behavioural specificity cap conditional | services/evaluation_calibration.py#build_normalisation_detail; services/evaluation_rules.py#validate_evaluation_consistency | test_documentation_examples.py; test_evaluation_calibration_levels.py | Source verified; Four target mappings executed; not empirical calibration |
| G1 / ai/grounding-confidence-and-integrity | Evidence priority and consistency, supported-claim cleaning and one repair attempt | services/evaluation_grounding.py#ground_evaluation_result; services/feedback_support.py#validate_feedback_support; services/feedback_repair.py#repair_feedback | test_feedback_integrity_regression.py; test_trust_consistency.py | Source verified; Normalised quote checks are not entailment or hallucination elimination |
| C1 / ai/grounding-confidence-and-integrity | Confidence mean/penalties; initial uncertain cap differs from final reconciliation | services/evaluation_interpretation.py#_score_confidence; services/pipeline_output.py#_evaluation_confidence; services/evaluation_output.py#finalise_evaluation | test_documentation_examples.py; test_performance_reliability_separation.py | Source verified; Executed uncertain 0.29 intermediate / 0.49 final example; verdict remains separate |
| L1 / ai/failures-and-limitations | Safeguards reduce bounded risks; live quality/fairness/retention remain unverified | services/evaluation_output.py; api/errors.py#provider_error | test_api_error_handling.py; test_negative_hallucination.py | Source verified; No invented live-provider outcomes or statistical validation |

## Corrections during review

Removed generic client-factory assumptions and unused-helper flow implications. Corrected source
test names, normalised support matching, llm_metadata typing and intermediate/final confidence
differences. Prompts are not copied wholesale; examples are synthetic/paraphrased. No AI code changed.
