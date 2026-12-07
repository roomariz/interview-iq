## Caller boundaries

The browser-facing routes are same-origin UI interfaces. They are not an unrestricted public developer API. FastAPI uses the same action path strings behind independent server authentication and visitor checks; hosted edge protection can also apply.

| Method and action | Browser interface | Protected backend responsibility |
| --- | --- | --- |
| POST providers | [Catalogue](/docs/api/providers) | Existing provider/model catalogue |
| POST context | [Context](/docs/api/context) | Infer context and return session/request counts |
| POST question | [Question](/docs/api/question) | Validate and generate the requested question count |
| POST evaluate | [Evaluation](/docs/api/evaluate) | Assess the actual question and answer |
| POST example-answer | [Example answer](/docs/api/example-answer) | Improve submitted answer text, restricted in free mode |

## Health is backend-only

FastAPI implements [GET /api/health](/docs/api/health). This frontend does not implement a matching health route. The handler proves liveness only; it does not test Redis or provider readiness.

## Contracts and errors

Python request/response models and browser Zod schemas are the contract sources.
Each action page includes source-derived field tables and inert schema-validated
synthetic fixtures. The [contract reference](/docs/api/types-and-validation) records
differences rather than asserting identical validation.

The browser proxy returns sanitised errors with `error.code=request_failed`. Backend errors are layer-specific and may be mapped or suppressed. Never place service bearer, signing or edge-bypass credentials in a browser example.

> [!WARNING]
> There is no live API playground here. Documentation examples are inert; reading or copying them does not invoke a provider.

## Operational and internal interfaces

There are five POST actions at each of two boundaries (ten method/path surfaces),
plus the backend GET health endpoint. Internal Python services are implementation
interfaces, not additional HTTP endpoints. No follow-up, export or generated-PDF
endpoint is implemented; reports are browser-derived downloads/printing.

FastAPI's defaults also register GET `/docs`, `/docs/oauth2-redirect`, `/redoc`
and `/openapi.json`. These are framework documentation/schema surfaces, distinct
from this frontend portal and outside the interview middleware path prefix. Their
hosted accessibility depends on edge protection and remains a release gate. They
are inventoried here, not promoted as public developer endpoints.

The local verifier inspects `app.openapi()` without serving or copying the complete
schema publicly. OpenAPI describes backend Pydantic contracts; it does not include
the Next.js origin policy, proxy mapping or every middleware error. Reusing selected
schema fields avoids a second hand-maintained model, while local cross-language
fixtures check compatibility. No authentication boundary was changed.
