## Two AI workflows

InterviewIQ uses existing provider adapters for question generation and evaluation. Context preparation includes local inference/parsing helpers; it is not itself proof of a model call. The browser requests one question at each step and submits the actual question/answer pair for evaluation.

## Question generation overview

Role, difficulty, persona, response style, context, gap hints and recent-question information feed prompt context. The services enforce expected count and output structure and apply quality/duplicate controls. The HTTP handler validates the result again. Short sessions do not guarantee an exact weighted distribution or semantic diversity.

## Evaluation overview

`EvaluationPipeline.run` validates input, assesses relevance and can stop at an off-topic result. Otherwise it obtains evaluation output, applies grounding and decision adjustments, and attaches pipeline/confidence information. Free profiles skip reference-answer generation and semantic-similarity work in this path. Errors produce an unavailable response instead of recording invented scores.

The deterministic verdict uses the score rule described in [feedback](/docs/guides/evaluation-and-feedback). Model judgement itself is not deterministic merely because parsing or verdict derivation is deterministic. Unsupported coaching can be withheld.

## Provider routing

Existing adapters cover Google Gemini, OpenRouter, Ollama Cloud and xAI Grok. Explicit personal selection is request-local and pinned to that selection; configured-service fallback chains are a separate policy. No universal zero-cost guarantee follows from a model name. Hosted restricted overlays retain their own controls.

## Evidence and limits

Synthetic regressions cover relevant and irrelevant answers, malformed model output,
count constraints, grounding and confidence. They do not prove fairness, calibrated
confidence, hiring suitability or current vendor availability. The [engineering
portfolio](/docs/engineering/history-and-skills) presents completed case studies;
[contribution evidence](/docs/engineering/contributions) retains attribution limits.

## Advanced engineering reference

- [Provider adapters, capabilities and fallback](/docs/ai/providers)
- [Prompt organisation and untrusted data](/docs/ai/prompts)
- [Adaptive question workflow and limitations](/docs/ai/contextual-and-adaptive-questions)
- [Question-bound relevance and early exit](/docs/ai/relevance)
- [Evaluation branches and verified scoring](/docs/ai/evaluation-and-scoring)
- [Evidence, confidence and feedback integrity](/docs/ai/grounding-confidence-and-integrity)
- [Reliability and remaining risks](/docs/ai/failures-and-limitations)

See [request lifecycle](/docs/architecture/request-lifecycle), [technology fit](/docs/architecture/decisions-and-trade-offs) and [privacy](/docs/security/privacy-and-data-lifecycle).

## Current workflow diagram

![Evaluation workflow: Question and answer enter relevance assessment. Off-topic responses exit early; otherwise evaluation and grounding produce scores and separate uncertainty information.](/docs-assets/evaluation-workflow.svg)

Text equivalent: Question and answer enter relevance assessment. Off-topic responses exit early; otherwise evaluation and grounding produce scores and separate uncertainty information.
