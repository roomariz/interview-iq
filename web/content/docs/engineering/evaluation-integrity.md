## Overview and problem

An interview answer can address a technical scenario without describing a past event. Treating missing STAR structure or historical metrics as irrelevance confuses answer quality with subject relevance. A second problem is unsupported coaching: plausible prose can contradict the answer or imply certainty that the evaluator does not possess.

The solution is a controlled evaluation pipeline, not merely a model call. Its constraints are stable score/report contracts, question-bound evidence, safe failure without invented scores and separation of candidate performance from evaluator uncertainty.

## Baseline and alternatives

The recorded confidence correction is [commit 27f6bf6](https://github.com/roomariz/interview-iq/commit/27f6bf6b13557f1fa663d425c33d6406c393a064). Earlier Streamlit presentation is historical; the active UI is Next.js. The repository's relevance and confidence regression records explain why hypothetical technical answers and conflicting trust fields needed protection.

Retrospective analysis: a single unvalidated model judgement is simpler and cheaper, but mixes relevance, quality and confidence. Rejecting every uncertain answer avoids some false scores while discarding useful feedback. The implemented path continues uncertain relevance and reserves the off-topic exit for stronger evidence. This comparison is engineering analysis, not a claim that a controlled alternatives experiment was conducted.

## Selected approach and implementation

`EvaluationPipeline.run` validates input state, performs relevance assessment and chooses an early off-topic path or the scoring path. The HTTP boundary remains responsible for rejecting invalid requests; the pipeline's input issue list alone is not a rejecting validator.

`parse_relevance` accepts an off-topic judgement only with confidence at least 0.85 and non-empty exact excerpts from both inputs. Otherwise it becomes uncertain. Quote membership establishes provenance, not semantic truth. A partial answer may still be relevant. The [relevance reference](/docs/ai/relevance) explains these branches.

The scoring path combines evidence extraction, structured parsing, consistency checks, feedback support/repair and grounding. A classifier conflict becomes an anomaly rather than an automatic poor-performance verdict. `apply_decision_adjustments` and finalisation reconcile trust; `derive_overall_decision` owns deterministic score-based verdict rules. Unsupported coaching may be withheld. Failed evaluation reports unavailability instead of recording fabricated fallback scores.

Model-specific behaviour matters: the configured free profile skips reference-answer generation and semantic similarity. Confidence fields are heuristic signals, not calibrated probabilities. See [evaluation and scoring](/docs/ai/evaluation-and-scoring) and [grounding](/docs/ai/grounding-confidence-and-integrity) for the authoritative calculations and branch-specific examples.

## Companion case study: multiple providers

The same services must work with different transports without assuming identical structured-output capabilities. `call_llm` handles task-labelled calls; local parsers validate returned text. Existing adapters cover OpenRouter, direct Google, xAI and Ollama. Their schema support, completion interfaces and fallback rules differ; the historical client-factory name does not imply only one provider.

`model_options` exposes configured provider/model pairs. A request-scoped `Selection` is installed in a `ContextVar` and reset in `finally`; keys are excluded from its representation. User-selected routes suppress cross-model fallback. Pinned demonstration/free-model artefacts impose stronger restrictions than ordinary service configuration. Some ordinary fallback chains contain priced identifiers, so an initially free model is not a general zero-cost guarantee.

Retrospective trade-off: adapters preserve a shared workflow but require provider-specific tests and explicit capability limits. A universal response interface cannot establish universal provider compatibility. Adding a provider would require configuration, transport, selection, error and contract tests, not just another model name. Read [provider architecture](/docs/ai/providers).

## Verification and results

`test_relevance_regression.py` includes the hypothetical release-answer regression without metrics or STAR. `test_performance_reliability_separation.py`, `test_negative_hallucination.py` and `test_trust_consistency.py` protect uncertainty and feedback invariants. Provider selection and adapter tests use synthetic responses and block external inference.

The verified result is implemented branch handling and regression protection for these scenarios. No assessment-accuracy percentage, fairness result, human agreement score or employment outcome is established. Multiple pipeline calls add latency and failure opportunities; withholding unsupported feedback can leave sparse coaching.

## Capabilities and supporting evidence

This work demonstrates applied AI orchestration, structured validation, prompt constraints, evidence integrity and deterministic decision engineering. Inspect `services/evaluation_pipeline.py`, `relevance_assessment.py`, `evaluation_grounding.py` and `evaluation_decisions.py` under `interview_app_backend/`, together with `shared/scoring.py`, `config/provider_selection.py` and `llm/client.py`. Source links and associated tests appear in the review footer. Attribution is [qualified separately](/docs/engineering/contributions).
