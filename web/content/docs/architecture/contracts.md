## Validate both sides of the boundary

The frontend uses Zod and the backend uses Pydantic. Contracts are maintained in TypeScript and Python; neither type system makes external JSON trustworthy. The proxy parses requests and responses, and backend response models validate service output again.

| Data | Current contract |
| --- | --- |
| Optional context | Each text field at most 20,000 characters |
| Submitted answer | Trimmed 50–2,000 characters at the HTTP boundary |
| Scores | Five integer dimensions from 0 to 10 |
| Browser question step | Exactly one expected question from the active workflow |
| Provider selection | Existing provider identifier and configured model; key in a private header |

## Request lifecycle and errors

The proxy first verifies origin, JSON media type and known action, then bounds the stream and validates the parsed structure. It rejects suspicious instruction-like input through `safeInput`; this heuristic does not establish complete prompt-injection immunity. The backend applies its own validation and security controls.

The browser receives safe error messages. Backend error codes and provider details can be mapped or suppressed by the proxy. The health endpoint is a backend route; no frontend health route is implied.

## Contract evolution

When changing a payload, update both schema definitions, route adapters, consumers and associated cross-language tests. Validate negative cases and exact-count behaviour. A TypeScript-only change is not enough to establish backend compatibility. Preserve score meanings and privacy boundaries during migration.

These are foundational contract responsibilities. The [API catalogue](/docs/api) links the implemented per-action schema tables and verified synthetic examples. The [testing workflow](/docs/development/testing) explains their validation boundaries.
