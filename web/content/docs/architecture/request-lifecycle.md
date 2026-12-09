## Validate before orchestration

The browser submits an allowed interview action to the same-origin proxy. Origin checks, body limits and Zod validation run before protected upstream forwarding. FastAPI independently authenticates and validates the request. Documentation reading does not enter this workflow.

## Admit owned work

For admitted provider work, Redis atomically reserves visitor/global quota and a renewable owned lease. Authentication, visitor identity and resource admission are separate controls. A resettable anonymous identity is not proof of a unique person or a monetary spend cap.

### Deadlines and cancellation

Provider work shares an aggregate deadline. An HTTP timeout does not prove that a synchronous transport has stopped. Conservative lease retention protects concurrency until owned work settles, potentially reducing temporary capacity.

## Treat model output as untrusted

Question output must satisfy its requested count and schema. Evaluation applies relevance and evidence-grounding checks around scores and feedback. These controls demonstrate engineering safeguards, not empirical fairness, statistical confidence calibration or guaranteed model truth.

> [!NOTE]
> A hypothetical technical answer is assessed against the actual question. Historical STAR stories and numerical business outcomes are not universal requirements for a relevant technical response.

## Return safe results

The proxy validates responses and returns safe errors. Browser-facing failures use the proxy error envelope rather than promising every internal backend code or header survives unchanged. Interview responses retain their existing no-store policy.

## Trace the source

The source revision below binds this explanation to the reviewed proxy, security, admission and evaluation files. Tests use synthetic provider responses; successful local fixtures do not establish current hosted readiness or live inference quality. See the [API reference](/docs/api) for caller boundaries.
