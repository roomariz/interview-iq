# Distributed systems documentation verification

7 December 2026, Europe/Berlin. Local working tree on `frontend-update`,
source base `1b4bde7dd1079cf4fd814312245eec39d48cfeec`. No commit/push/deployment.

## Source-derived invariants

api/configuration.py defaults: ingress 300/minute; visitor 10/minute and 100/day;
global 30/minute and 1,000/day; four concurrent; 150-second deadline (max 270).
api/admission.py: 330,000ms lease and 30-second heartbeat. No current live values claimed.

api/admission_scripts.py uses Redis TIME, four expiring string counters, one sorted
lease set and a shared cluster hash tag. ADMIT checks all quotas/concurrency before
increments, uses first-increment TTLs, prunes expired members and adds an owned lease.
RENEW extends only a live owner; RELEASE removes only that member. Ingress is separate.
No refunds, rolling calendar-day reset, unique-human identity or exactly-once cleanup
guarantee is invented. Pseudocode is labelled conceptual.

## Failures and verification boundary

Production requires Redis and fails closed on missing/invalid control results.
HTTP cancellation may precede synchronous transport completion; cleanup waits for
tracked transport idle. Renewal uncertainty cancels future work but retains lease;
process death/release failure rely on expiry. These guarantees depend on shared Redis,
namespace/configuration consistency and atomic script execution, not arbitrary consensus.

Mock distributed admission cases run in the current 116-case focused cohort.
Historical real-Redis/lease evidence is reused only with its original scope. No fresh
real-Redis result is claimed: redis-server/docker commands are absent; WSL inventory
returned access denied in the restricted environment. The known block was not retried.
No datastore configuration or remote service was modified. Capacity/load remains open.
