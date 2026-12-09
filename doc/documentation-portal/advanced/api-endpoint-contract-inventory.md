# API endpoint and contract inventory

7 December 2026, Europe/Berlin. Local working tree on `frontend-update`,
source base `1b4bde7dd1079cf4fd814312245eec39d48cfeec`. No commit/push/deployment.

## Inventory

Five POST actions exist at browser and protected backend boundaries: providers,
context, question, evaluate and example-answer. That is ten method/path surfaces,
plus backend GET /api/health: six logical application/health operations, eleven
surfaces. FastAPI defaults additionally register GET /docs, /docs/oauth2-redirect,
/redoc and /openapi.json. These operational surfaces are inventoried, not promoted.
Internal Python helpers and browser exports are not additional HTTP endpoints.

## Authoritative mappings

| Action | Python request / response | Browser validator |
| --- | --- | --- |
| providers | RequestModel / ProviderOptionsResponse | strict empty object / providerOptions |
| context | ContextRequest / ContextResponse | contextRequest / contextResponse |
| question | QuestionRequest / QuestionResponse | questionRequest / questionResponse |
| evaluate | EvaluationRequest / EvaluationResponse | evaluationRequest / evaluationResponse |
| example-answer | ExampleRequest / ExampleResponse | exampleRequest / exampleResponse |

Each page has method/path, caller boundary, headers/access, field tables, defaults,
bounds, inert request/response, success/errors and source/usage limitations. Shared
types cover nested models, optional versus null, enums, extras and evolution.

## Verified mismatches

Backend question defaults versus browser required settings; backend selectable base
fields versus strict empty browser catalogue request; extra bounded Python scores
versus stripping Zod; backend empty provider model list versus browser minimum one;
llm_metadata value restrictions versus arbitrary frontend record; recursive marker
deny-set differences; non-strict response coercion versus browser types. These remain
documented, not silently fixed. No runtime contract changed.

## OpenAPI evaluation

In-process app.openapi() inventory/security checks pass. No complete generated schema
is served by the frontend portal or copied into its public assets. Selected field
tables are checked against model metadata. OpenAPI alone omits proxy-origin/mapping,
selection dependencies and some middleware semantics; these remain source-derived prose.
No protected endpoint was exposed and no live interactive playground was introduced.
