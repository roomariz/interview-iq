## FastAPI service boundary

`api.index:app` creates the FastAPI application, installs InterviewSecurity middleware and includes the interview router. The service is independently deployable from the frontend. Route functions adapt validated HTTP contracts to the existing Python generation and evaluation services.

## Component responsibilities

| Component | Responsibility | Important limit |
| --- | --- | --- |
| InterviewSecurity | Authentication, identities, request boundaries and work admission | Hosted protection is a separate layer |
| Admission | Distributed quotas and owned concurrency leases | Redis failure must not silently become production memory quotas |
| Interview router | Providers, context, question, evaluate and example-answer POST actions | Catalogue/context differ from generative actions |
| Question services | Prompt context, sequence, count and output-quality checks | Valid schema is not proof of semantic diversity |
| EvaluationPipeline | Relevance, evaluation, grounding and enrichment | Confidence is separate from candidate performance |
| Error handlers | Safe bounded responses | Internal provider errors are not public diagnostics |

## Context and generation

Context infers technologies and competencies, compares CV/JD skills and reports the model profile's session length. The active browser requests one question per step. The question handler validates the requested count and revalidates the service output; an invalid result produces a failure rather than an invented fallback response.

## Runtime and dependency boundaries

Python 3.12 is constrained by `.python-version` and pyproject. Runtime pins are mirrored in requirements-backend.txt and checked by the dependency-manifest script. Provider selection is request-scoped; service credentials and Redis controls stay outside the browser.

The public health handler returns application status only. It does not prove that Redis, credentials, quotas or provider generation are ready. FastAPI's default schema/docs exposure and hosted protection are separate release-review questions.

See [AI overview](/docs/ai), [security overview](/docs/security) and [local workflow](/docs/development/frontend-and-backend).
