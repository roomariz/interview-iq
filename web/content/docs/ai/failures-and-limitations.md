## Reliability is bounded

InterviewIQ wraps probabilistic model services with deterministic request, schema,
count, relevance, evidence and output checks. Those checks make some failures
detectable; they do not prove an assessment is correct or suitable for selection
decisions. Use this application for practice and reflection with human judgement.

| Failure | Implemented safeguard | Residual risk |
| --- | --- | --- |
| Non-deterministic answers | Task labels, selected temperature, structured validation | Repeated valid evaluations can differ; zero temperature is not determinism |
| Model capability differences | Existing adapters and model catalogue | Catalogue membership does not prove current availability or equivalent capability |
| Malformed JSON or schema | Parsers, Pydantic/Zod, exact question count | Structurally valid false content can pass |
| Unsupported coaching | Recognised-claim cleaning, source excerpts, one repair attempt | Exact quotes do not establish semantic entailment; incomplete coaching remains possible |
| Uncertain relevance | Continue provisionally instead of unsupported hard rejection | Extra provider calls and uncertain scoring remain |
| Provider unavailable/busy | Bounded retries, explicit fallback paths, safe errors | No uptime guarantee; fallback depends on configuration and may have cost implications |
| Exhausted resource limits | Ingress/admission limits and request deadlines | Not proof of unique humans, provider capacity or protection against every abuse pattern |
| Prompt injection | Input markers, logical data boundaries, output checks | Novel or indirect instructions may evade heuristics |
| Misleading confidence | Separate performance/reliability fields, provisional label | Indicators are not calibrated probabilities |

## Error behaviour

No valid assessment means no accepted scores. The API maps provider timeouts to
504, recognised provider rate limits to 503 and other provider failures to 502.
The browser proxy deliberately sanitises upstream details and can map unknown
statuses or invalid output to 502. A local timeout budget is not a guarantee that
the provider stopped computing or retaining data when the browser disconnected.

Question generation can return a validated template fallback. Evaluation does not
have an equivalent fabricated-score success fallback. The free-model branch omits
reference/similarity calls and standalone example generation; it does not establish
that arbitrary configured fallback chains are cost-free.

## Required quality validation

Mocked tests establish branch and contract behaviour. A meaningful model-quality
study would require consented or synthetic representative tasks, stable model/prompt
revisions, independent rubric ratings, repeat runs, disagreement analysis, subgroup
and language coverage, cost/availability recording and explicit limits on conclusions.
That study has not been performed by this documentation work.

There are no new live-provider quality, fairness, adoption, learning-gain or
production-throughput measurements here. Historical bounded provider checks must
not be generalised to current model versions. Provider retention is governed beyond
this code's local lifecycle; never submit unnecessary personal or confidential data.

## Appropriate use

Compare coaching with the original question, examine cited support and practise a
revised answer. Treat provisional feedback cautiously. Do not treat scores as a
validated employment assessment, factual verification of a CV, psychological
diagnosis or an automated decision about a person.

Source: evaluation pipeline/output, provider adapters, shared HTTP contracts and
admission controls. Associated regression tests are linked in each topic's source
details. See [external gates](/docs/testing/evidence-and-gaps) for outstanding work.
