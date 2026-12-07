## Atomic quota and lease operations

`Admission` coordinates four string counters and one sorted set through Redis Lua.
All admission keys share a cluster hash tag, allowing a single-key-slot script.
Redis TIME provides the clock; clients do not choose lease expiry timestamps.
Each request owns a cryptographically random lease member.

![Lease lifecycle: Atomic admission acquires an owned lease, periodic renewal retains it, completion waits for tracked transports before release, and abandoned leases expire.](/docs-assets/lease-lifecycle.svg)

Text equivalent: admit/acquire → active/renew → request ends → wait for transports
→ release owned member. Renewal uncertainty cancels future work and retains the
lease for expiry. Expired members are pruned on later admission.

## Script responsibilities

| Operation | Atomic responsibility | Failure meaning |
| --- | --- | --- |
| ADMIT | Check four counters/expiries, prune expired lease scores, check concurrency, increment counters with TTL and add owner lease | Deny before increments; invalid expiry is an error |
| RENEW | Confirm owner member exists and has not expired, extend score and set lifetime | Missing/expired member returns zero; application cancels further work |
| RELEASE | Remove exactly the owner's sorted-set member | Does not release another request or decrement consumed quotas |
| Ingress script | Increment authenticated counter and establish/recover expiry atomically | Separate from admitted-work counters and lease ownership |

Conceptual pseudocode, not executable Lua:

```text
ATOMIC admission:
  if any work counter has reached its limit: deny with longest relevant TTL
  remove leases whose expiry is at or before Redis now
  if live leases reach concurrency limit: deny until earliest lease expiry
  increment each work counter; set its TTL on first increment
  add request owner with now + lease duration
  accept
```

Counter TTLs are 60,000 or 86,400,000 milliseconds. The lease score lifetime is
330,000 milliseconds. The Python adapter validates the script's two-integer result,
decision code and retry range; retry seconds round milliseconds upward.

## Cancellation and recovery

`acquire` starts a heartbeat only after successful admission. `renew` extends every
30 seconds. A failed/malformed renewal marks the request deadline cancelled and
retains the existing lease until expiry; it does not free capacity under uncertainty.

`finish` marks cancellation in middleware and checks tracked synchronous transports.
With no transport it releases immediately; otherwise a retained background cleanup
task waits until transport activity ceases. This addresses the mismatch between an
HTTP timeout and a worker still executing a synchronous provider call. Release
failure is logged privately; expiry is the recovery backstop.

The sorted set has a key TTL as well as member score expiries. Pruning scores on
admission avoids counting stale members. Process death can prevent explicit release;
the design does not claim exactly-once cleanup or strong availability during network
partitions. Consistency assumes one configured Redis service/namespace and atomic
script execution; it does not establish arbitrary multi-region consensus guarantees.

## Verification and limits

`test_distributed_admission.py` mocks script transport and validates fail-closed
behaviour. `test_distributed_admission_real_redis.py`, `test_lease_lifecycle.py`
and `test_lease_process_recovery.py` exercise real-server scenarios when their local
Redis prerequisites are met. A skipped case provides no new Redis result.

The source mechanisms are `api/admission.py#Admission`, `api/admission_scripts.py`,
`api/rate_limit.py#RateLimiter` and `llm/deadline.py` under `interview_app_backend/`.
No live datastore identifiers, key material or operator receipts are published.
