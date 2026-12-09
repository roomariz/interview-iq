## Security boundaries

The browser is an untrusted caller. Next.js validates same-origin requests and forwards protected service traffic. FastAPI validates authentication, signed visitor identity where required, input limits and resource admission. Providers receive only the request content needed by their integration. Redis controls admitted resource use rather than storing recoverable interviews.

## Controls and their limits

| Asset or risk | Implemented control | Residual limitation |
| --- | --- | --- |
| Backend credentials | Server-side proxy configuration | Operator configuration still requires review |
| Personal provider key | Private header, request-scoped selection, no report persistence | Key crosses server/provider boundaries during processing |
| Malformed/untrusted input | Zod/Pydantic, bounded bodies and instruction heuristics | No general prompt-injection immunity claimed |
| Shared inference resources | Ingress limits, quotas, deadlines and owned leases | Anonymous controls do not establish verified human identity |
| Model output | Schema, count, relevance and grounding checks | Valid output may still be inaccurate |
| Documentation publication | Explicit paths/hashes, safe AST/assets, approved-only search | Editorial privacy review remains necessary |

## Availability and operational boundaries

Production requires distributed Redis controls; failure must not silently substitute memory quotas. Cancellation can take time to reach upstream work. Health status is not a full readiness probe. Hosted access protection is independent from application authentication and noindex metadata.

This documentation does not supply usable credentials, signing examples or operational recovery receipts. No deployment configuration was changed for this revision. Existing source-bound release plans cannot authorise an edited source tree.

## Reading safely

Documentation reading and search do not initialise provider state or call interview endpoints. Theme preference is the only persistent reader preference; interview content remains outside that storage. See [privacy and data lifecycle](/docs/security/privacy-and-data-lifecycle) and [contracts](/docs/architecture/contracts).

## Technical controls and threat analysis

- [Authentication, anonymous identities and trust boundaries](/docs/security/authentication-and-identities)
- [Validation, origins and malformed-input threats](/docs/security/validation-and-origins)
- [Admission policy and resource-exhaustion threats](/docs/security/resource-protection)
- [Atomic Redis operations and lease recovery](/docs/security/redis-and-concurrency)
- [Deadlines, logging and operational limits](/docs/security/errors-and-operational-limits)

Threat tables describe source-implemented mitigations, associated tests and residual
risks. Hosting-dependent protection, live capacity and independent security testing
are separate verification questions; no control is described as eliminating all risk.
