## Backend liveness

**GET /api/health · Backend surface**

FastAPI's health handler returns a fixed response. No request body or provider key is needed by the handler. Deployment edge protection can still restrict access; application-public does not mean every hosted deployment is anonymously reachable.

## Response example

This is the complete source-defined handler response, not a new hosted observation:

```json
{"status":"ok"}
```

| Field | Type | Meaning |
| --- | --- | --- |
| status | string, fixed `ok` | The liveness handler executed |

## What this does not verify

- Redis connectivity, quota admission or lease lifecycle.
- Authentication on protected interview endpoints.
- Provider availability, billing eligibility or generation quality.
- Public Production release, sustained uptime or capacity.

> [!WARNING]
> There is no frontend `/api/health` route. Do not send backend credentials through browser code or infer full readiness from a liveness response.

## Implementation reference

The reviewed source is `api/index.py:health`. The backend health regression is `tests/test_fastapi_health.py`. The [API catalogue](/docs/api) describes the separate interview surfaces; the [architecture](/docs/architecture) explains their responsibilities.
