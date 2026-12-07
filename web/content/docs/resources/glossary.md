## Product and evaluation terms

| Term | Meaning in InterviewIQ |
| --- | --- |
| Adaptive step | One question request using current session context; not proof of continuous score-driven difficulty |
| Rubric | Five dimensions used for structured feedback; not an independently validated assessment instrument |
| Relevance | Whether an answer addresses the actual question, separately from quality |
| Grounding | Checks linking evaluation claims to current input evidence; not guaranteed semantic entailment |
| Candidate verdict | Deterministic interpretation of scores, separate from evaluator uncertainty |
| Confidence / trust | Heuristic evaluator reliability fields, not calibrated probabilities |
| Probe | A displayed follow-up prompt; currently not a separate answerable session branch |
| Mock mode | Synthetic provider responses disclosed as demonstrations, not live inference |
| Session | Temporary browser-owned interview state, lost on refresh/close |

See [evaluation](/docs/ai/evaluation-and-scoring), [confidence](/docs/ai/grounding-confidence-and-integrity) and [question flow](/docs/ai/contextual-and-adaptive-questions).

## Boundaries and resource control

| Term | Meaning in the implementation |
| --- | --- |
| Proxy | Same-origin Next.js server boundary validating and forwarding interview requests |
| Contract | Independently expressed Pydantic/Zod request or response rules |
| Signed visitor identity | HMAC-protected opaque identity, not proof of a unique person |
| Admission | Atomic decision to consume work quotas and acquire a concurrency lease |
| Lease | Owned expiring sorted-set member representing admitted work |
| Heartbeat | Periodic lease renewal while tracked work remains active |
| Deadline | Aggregate request scheduling/transport budget; cancellation may outlive HTTP response completion |
| Fail closed | Refuse protected work when coordination or validation cannot be trusted |
| Request-local selection | Provider/model/key context reset after the request, rather than shared global mutation |

See [contracts](/docs/api/types-and-validation), [identity](/docs/security/authentication-and-identities) and [Redis coordination](/docs/security/redis-and-concurrency).

## Evidence and publication terms

| Term | Meaning for reviewers |
| --- | --- |
| Approved page | Exact reviewed content bytes eligible for local rendering/search; not proof of deployment |
| Source base | Committed implementation revision underlying review; working-tree changes are labelled separately |
| Content revision | Documentation revision identity, distinct from a deployed application version |
| Historical evidence | A preserved result from its original date, source and environment |
| Source verified | A claim traced to implementation; not necessarily a newly executed test |
| Synthetic verification | Mocked inputs/providers testing bounded software scenarios |
| External gate | Verification requiring another environment or explicit authorisation |
| Attribution | Evidence connecting work to a contributor, distinct from repository ownership |

[Revisions](/docs/resources/revisions) and [contributions](/docs/engineering/contributions) explain how these distinctions constrain claims.
