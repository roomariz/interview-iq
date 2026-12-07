## Two runtime boundaries

The browser renders Next.js/React and holds interview configuration, answers and navigation in temporary state. It sends interview actions to same-origin Next.js route handlers. FastAPI is the independently deployed Python service behind that proxy.

The documentation portal is part of the same frontend. Static documentation and local search do not initialise interview state or call the backend.

## Request and data flow

![Browser to Next.js proxy to FastAPI to provider, with Redis resource controls below FastAPI.](/docs-assets/request-boundaries.svg)

```text
Browser interview state
    → Next.js same-origin proxy: bounded JSON and Zod checks
    → FastAPI: authentication, identity and Pydantic checks
    → Redis: expiring quotas and owned work leases
    → Existing provider adapter under a shared deadline
    → Validated output → proxy → browser feedback
```

Text equivalent: requests cross browser, proxy, backend and provider boundaries. Redis controls admitted resource use. It does not store a recoverable interview. Not every action invokes provider generation; the catalogue and health handler have different responsibilities.

## Responsibility map

| Layer | Responsibility | State boundary |
| --- | --- | --- |
| Browser | Configuration, answers, feedback and JSON export | Temporary React state |
| Next.js proxy | Same-origin validation and protected upstream forwarding | Service credentials remain server-side |
| FastAPI | Request contracts, orchestration and safe errors | Personal selection is request-scoped |
| Redis | Atomic quota and concurrency controls | Expiring control records |
| Provider | Question generation and assessment | Third-party processing |

## Engineering trade-offs

Ephemeral browser state avoids an interview recovery store but loses work on refresh. Python and TypeScript validate contracts independently, requiring cross-language regression coverage. Conservative grounding can withhold coaching when evidence is uncertain. Fail-closed Redis admission protects shared resources at the cost of availability during a control-service failure.

## Inspect a request

The [request lifecycle](/docs/architecture/request-lifecycle) follows the boundaries in more detail. The [API catalogue](/docs/api) distinguishes same-origin browser actions from protected service endpoints.

## Current workflow diagram

![Deployment topology: Source-configured topology: independently deployable frontend and backend projects with external Redis controls and provider integration. This is not a claim about a newly deployed release.](/docs-assets/deployment-topology.svg)

Text equivalent: Source-configured topology: independently deployable frontend and backend projects with external Redis controls and provider integration. This is not a claim about a newly deployed release.
