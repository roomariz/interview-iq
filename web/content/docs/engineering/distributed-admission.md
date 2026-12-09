## Overview and problem

A shared bearer credential and process-local counters cannot coordinate visitor fairness or active work across serverless instances. An HTTP timeout also does not necessarily terminate a synchronous provider transport. Releasing capacity at response completion can admit more work while the previous call still runs.

The required invariants are bounded visitor/global admission, owned concurrency leases, aggregate deadlines, privacy-conscious coordination and fail-closed behaviour when Redis is unavailable. Interview answers and CVs must not become recoverable Redis sessions.

## Baseline and alternatives

[Commit 53e5428](https://github.com/roomariz/interview-iq/commit/53e54283d2ea42bc7cb544a24f6fecaef230989c) records anonymous quotas and distributed leases. Lease recovery history includes [commit e247aba](https://github.com/roomariz/interview-iq/commit/e247aba79a9166e26cb30c9287287d9563d4e83c). A retained lease after a timeout was investigated rather than assumed to be a Redis defect.

Retrospective alternatives: independent in-memory semaphores are simple but do not enforce a global limit. Separate read/check/write Redis commands permit races. Immediate release maximises apparent availability while understating ongoing transport work. Atomic scripts and conservative lease ownership were selected; the cost is extra coordination and temporarily unavailable capacity under uncertainty.

## Technical implementation

`Admission` constructs four expiring counters and one sorted set under a common Redis cluster hash tag. `ADMIT` uses Redis TIME, checks counter expiries and limits, prunes expired members, checks concurrency, then increments counters and creates an owner lease atomically. Denials occur before those increments. The adapter rejects malformed script results.

`RENEW` extends only an existing unexpired owner. `RELEASE` removes that owner and does not refund consumed quotas. Counter lifetimes are 60,000 or 86,400,000 milliseconds. `LEASE_MS` is 330,000; the heartbeat interval is 30 seconds. These are source-configured values, not capacity measurements.

Renewal uncertainty cancels future work and retains the lease until expiry. `finish` waits for tracked synchronous transports via `release_when_idle`; expiry covers process death or failed explicit release. Shared deadlines bound further scheduling and provider timeouts. Neither cancellation nor lease expiry proves that an external provider immediately stopped computation.

![Lease lifecycle: Atomic admission acquires an owned lease, periodic renewal retains it, completion waits for tracked transports before release, and abandoned leases expire.](/docs-assets/lease-lifecycle.svg)

Text equivalent: acquire → renew while active → wait for transports → release owned member; uncertain renewal retains capacity until expiry. See [Redis implementation](/docs/security/redis-and-concurrency) and [admission limits](/docs/security/resource-protection) for configuration and failure paths.

## Companion case study: secure trust boundaries

The browser uses same-origin requests. The Next.js proxy checks action, origin, payload and trusted backend destination; server credentials do not enter the browser bundle. FastAPI independently checks bearer authentication and the signed visitor identity before resource admission. HMAC validation protects token integrity, not the identity of a unique human.

User-supplied provider keys intentionally begin in temporary browser input. They travel in private headers and request context, with explicit hosted opt-in; they are distinct from backend bearer/signing/bypass material. Validation, no-store responses, safe errors and allow-listed private logging reduce disclosure risk. External providers still process submitted text, and pattern filters cannot eliminate prompt injection. Read [authentication and identities](/docs/security/authentication-and-identities) and [security boundaries](/docs/security).

## Verification and results

`test_distributed_admission.py` checks mocked decisions, authentication ordering and fail-closed errors. Real Redis, lease lifecycle and process-recovery suites now also have fresh isolated Ubuntu execution evidence. Historical recovery records retain their original scope. Neither local execution nor bounded synthetic load establishes Production scalability or hosted REST-service behaviour.

Security regressions cover identity/logging, proxy boundaries and hostile input with synthetic data. Passing them is not independent penetration testing or security certification. A new cookie can obtain a new anonymous identity; per-visitor limits are not per-person quotas or complete spend caps. Shared Redis remains an availability dependency, and no memory fallback is allowed after production Redis failure.

## Demonstrated capabilities and evidence

This case demonstrates atomic coordination, Redis/Lua data modelling, cancellation-aware resource ownership, deadline propagation and defence across trust boundaries. Sources: `api/admission.py`, `admission_scripts.py`, `security.py`, `shared/visitor_identity.py`, `web/lib/proxy.ts` and `interview_app_backend/llm/deadline.py`. Managed-service, Production load and live-provider evidence remain [explicit verification work](/docs/testing/evidence-and-gaps).
