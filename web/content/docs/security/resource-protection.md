## Admission architecture

An authenticated request can still exhaust provider or application resources.
InterviewIQ separates cheap ingress protection, admitted-work quotas and concurrent
work leases. All interview actions, including catalogue/context, traverse the
middleware; a quota unit is an admitted HTTP request, not an LLM token or call.

| Source-defined default | Value | Scope |
| --- | --- | --- |
| Authenticated ingress | 300/minute | Shared authenticated traffic when visitor signing is configured |
| Visitor admitted work | 10/minute; 100/day | Signed anonymous quota identity |
| Global admitted work | 30/minute; 1,000/day | Namespace-wide work |
| Concurrent work | 4 | Namespace lease set for signed visitors |
| Aggregate deadline | 150 seconds | Allowed configured range greater than zero, at most 270 |
| Lease lifetime | 330 seconds | Longer than source-configured 300-second function duration |
| Lease renewal interval | 30 seconds | Heartbeat while tracked work remains |

These values come from `BackendConfig.load` and `admission.py`; they are not a
current live Production configuration claim. Minute/day counters expire relative
to their first admitted increment, not a calendar midnight or rolling-window log.

## Decision flow

Authenticate → validate signed identity → ingress throttle → encoding/body checks
→ schema validation → atomic visitor/global quota and lease decision → route.
Quota denial returns 429 with `rate_limit`; distributed concurrency denial returns
429 with `busy`. Local unsigned concurrency uses 503 instead. Backend retry hints
are layer-specific and are not forwarded as headers by the browser proxy.

Denied admissions do not increment the four admitted-work counters. Accepted work
increments them before provider execution, so later provider failure is not a quota
refund. Ingress counts attempted authenticated traffic separately. Redis failures
return 503; production never silently falls back to in-memory counters.

## Threat model

| Threat | Implemented mitigation / evidence | Remaining limitation |
| --- | --- | --- |
| Many anonymous identities | Global work limits and ingress gate; distributed-admission tests | Signed identity is not one human; clients can acquire replacement tokens |
| Concurrent requests across workers | Atomic Redis lease admission; lease lifecycle tests | Depends on Redis atomic execution and consistent namespace/configuration |
| Timed-out synchronous provider work | Deadline transport tracking delays owned lease release | Cancellation cannot forcibly stop all upstream work |
| Redis outage or malformed reply | Fail closed with 503; malformed admission tests | Availability is reduced; no independent capacity guarantee |
| Provider-specific rate limits | Safe provider errors and bounded retries | Local quotas do not reserve provider capacity or establish spend limits |
| Malicious deployment/configuration | Production validation and release gates | Operator mistakes and credential compromise remain possible |

## Design and performance implications

One atomic admission script prevents separately checked quota/concurrency races.
A shared store coordinates independent processes where local counters cannot.
This describes the implementation's purpose; it is not a measured superiority or
scaling result. Redis HTTP round trips, renewal and delayed cleanup add work.

Configured limits are protective policy, not demonstrated concurrent-user capacity.
An HTTP request may invoke multiple model calls or retries. Current testing uses
mocks and separately gated real-Redis tests; throughput, long-duration load and
live provider behaviour need independent measurement.

See [atomic operations](/docs/security/redis-and-concurrency),
[deadlines and errors](/docs/security/errors-and-operational-limits) and
[verification gaps](/docs/testing/evidence-and-gaps).
