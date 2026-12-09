# Controlled local load and concurrency verification

7 December 2026, Europe/Berlin. `frontend-update`, source base `1b4bde7dd1079cf4fd814312245eec39d48cfeec`. Unreleased working tree; assisted self-review, not independent certification. Raw evidence: `.verification-local/release-readiness/` (excluded from publication).

WSL2 Python3.12.3,28logical CPUs,15.47GiB visible memory; real isolated loopback Redis.
HTTPX ASGI transport uses actual security/admission/Lua with synthetic work; excludes browser,
Next.js/network/provider latency. Configured concurrency4, visitor10/min100/day, global30/min
1000/day, ingress300/min. Test deadline2seconds overrides normal150seconds only in the harness.

63requests over1.447seconds: burst12 distinct visitors yielded4success and8busy429,
peak admitted mock work4; visitor12 sequential yielded10success/2rate429;
global36 unique yielded30success/6rate429. Recovery3 produced synthetic502, simulated
transport504, then200; each scenario settled to zero active leases. No unexpected status.
Burst p50=28.602ms/p95=max1036.419ms includes deliberate1second mock work; rejected and admitted
requests are mixed, so it is not an inference latency benchmark. Per-request distributions
and remaining scenario p50/p95/max are preserved in `controlled-load.json`.
Process CPU user0.0632s/system0.0421s; peakRSS57,528KiB. Redis INFO memory/CPU retained
(~1.43MiB current Redis used-memory accounting,13.4MiB RSS). These short samples
are neither endurance nor hardware-normalised capacity tests. Tests assert policy/cleanup,
not an invented Production latency SLO. No hosted load, paid service or live inference.
