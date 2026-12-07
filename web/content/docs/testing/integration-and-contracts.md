## Real application boundaries with synthetic services

`web/tests/backend-contract.test.ts` drives the actual `proxyInterview` function.
Its test transport exchanges JSON lines with `tests/api_contract_bridge.py`, which
uses FastAPI TestClient and the real ASGI application. Authentication, visitor
signature verification, request/response schemas and route adapters execute.
Provider services and Redis I/O are doubled; no live inference is required.

This closes more of the boundary than isolated schema tests, but it does not prove
network transport reliability, real Redis Lua behaviour or provider-generated output.
The bridge's off-topic result is a synthetic fixture, not a relevance-quality study.

## Browser-to-ASGI integration

`web/e2e/fastapi.spec.ts` uses a separate frontend against the locally owned
`tests/browser_fastapi.py` service. It exercises actual HTTP between proxy and API,
including rejection without authentication/visitor identity and a late response
after restart. Provider-boundary doubles and transport controls preserve isolation.
Other browser tests use the separate synthetic backend at a different local port.

The distinction matters: a browser scenario against a stub does not alone establish
actual proxy/FastAPI integration. Both kinds are retained and labelled.

## Contract evolution checks

| Check | What it establishes | What it cannot establish |
| --- | --- | --- |
| Pydantic fixture validation | Backend examples satisfy current models | Browser required fields/defaults are identical |
| Zod fixture validation | Same examples satisfy proxy schemas | Every Pydantic-valid response passes Zod |
| Explicit mismatch fixtures | Known stricter defaults/output bounds remain documented | Exhaustive equivalence for arbitrary JSON |
| ASGI bridge | Actual protected route/proxy response compatibility under doubles | Real provider/Redis performance |
| Local HTTP browser workflow | DOM/request lifecycle across owned processes | Hosted edge configuration or real-user latency |

Request model extras are forbidden; response extras/coercion differ by language.
See [shared contracts](/docs/api/types-and-validation) for current mismatches.
An OpenAPI schema alone cannot express the proxy's exact Origin policy, runtime
provider-selection dependency or all middleware behaviour.

## Failure coverage

API and proxy suites include invalid JSON/length/count, malformed model output,
safe timeout/provider failures, authentication, admission rejection and cancellation.
Redis suites separately require an actual server for script execution. A successful
mocked admission response does not test atomic execution or crash recovery.

New advanced examples are inert and source-derived. They do not add a public API,
SDK, interactive playground or credential form. See
[CI and acceptance](/docs/testing/ci-and-acceptance) for source-bound verification.
