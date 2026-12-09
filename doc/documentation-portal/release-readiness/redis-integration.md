# Real Redis integration verification

7 December 2026, Europe/Berlin. `frontend-update`, source base `1b4bde7dd1079cf4fd814312245eec39d48cfeec`. Unreleased working tree; assisted self-review, not independent certification. Raw evidence: `.verification-local/release-readiness/` (excluded from publication).

Redis7.0.15 (Ubuntu security package5:7.0.15-1ubuntu0.24.04.6) privately extracted with
verified distribution packages. Owned process bound only127.0.0.1 on an ephemeral port,
protected mode, persistence disabled (`--save "" --appendonly no`), private test directory.
No Production credentials/endpoint, FLUSH operation or external provider calls.

Executed full backend with realRedis enabled and the58-test targeted cohort:
`test_distributed_admission_real_redis`, `test_lease_lifecycle`, `test_lease_process_recovery`,
`test_free_model_isolation`, `test_free_model_budget`. All58passed; subset of682, not additive.
Production Lua executes against real Redis through the existing test wire adapter. Covered
atomic visitor/global quotas, expiry, races/concurrent slots, owner-bound acquisition/renewal/
release, TTL expiry and process/transport recovery. Mock error branches supplement actual
Redis integration for failure/fail-closed behaviour; no managed-service outage was induced.

`redis-environment.json`, targeted log, per-command exit receipts and `redis-cleanup.json`
retain version/configuration/commands. Final owned process exited and port closed. This closes
the isolated local Redis gate. Managed HTTP transport/TLS/region/service configuration and
Production failure recovery remain separately authorised hosted checks; no equivalence claim.
