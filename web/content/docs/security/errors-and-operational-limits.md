## Deadlines and safe failures

`InterviewSecurity` creates one aggregate request deadline before authentication and
processing, then runs the handler with `asyncio.wait_for`. Provider transports use
remaining time and cancellation checks. The default aggregate deadline is 150 seconds;
the browser proxy has a separate 180-second forwarding timeout and the source
function duration is 300 seconds. Different layers can terminate first.

A synchronous transport may still be running after the HTTP response times out.
The deadline tracks transport activity; admission cleanup retains the lease until
that work is idle. No guarantee is made that an external provider immediately stops
computation or billing after client cancellation.

## Operational failure classes

| Failure | Backend behaviour | Operator interpretation |
| --- | --- | --- |
| Invalid production settings | 503 `configuration` | Correct configuration through separately approved operations |
| Redis outage/invalid admission result | 503 `rate_service`, Retry-After 5 | Fail closed; do not substitute memory in production |
| Work/ingress limit | 429 `rate_limit` with bounded retry hint | Wait; a fresh anonymous token is not a legitimate capacity remedy |
| Distributed lease capacity | 429 `busy` | Capacity includes tracked work after timeout |
| Unsigned local concurrency | 503 `busy`, Retry-After 5 | Process-local guard, not distributed equivalence |
| Timeout | 504 `timeout` | No valid result accepted; upstream work may remain |
| Recognised provider rate limit | 503 `provider_busy` | Provider capacity differs from application quota |
| Other provider/response failure | 502 `provider_failure` or `request_failed` | Sanitised failure, not a scored rejection |

See the [API error reference](/docs/api/errors-and-authentication) for layer-specific
envelopes and status mapping. Backend retry hints do not imply browser retry headers
or automatic resubmission. User-triggered retries can consume new admissions.

## Logging and privacy

Private logging replaces ordinary messages with reviewed event templates, removes
tracebacks/payload arguments and restricts extra fields. Security completion events
retain numeric status and duration. Uvicorn access formatting preserves its required
argument structure while redacting sensitive request details. Recognised Ollama
diagnostics preserve allowlisted failure categories, not raw credentials or content.

Application redaction does not prove zero retention across hosting infrastructure,
proxies, provider systems or manually captured operational evidence. Logs and receipts
must be reviewed before any public derivative is prepared.

## Evidence boundary

Deadline, provider cancellation, privacy logging and lease recovery tests cover
local/mocked failure mechanisms. They do not prove incident response under real
distributed outage, production capacity, provider SLAs or exhaustive secret absence.
Outstanding load/Redis/hosted gates remain in [verification gaps](/docs/testing/evidence-and-gaps).

Sources: `api/security.py`, `api/errors.py`, `api/configuration.py`,
`interview_app_backend/llm/deadline.py`, `utils/private_logging.py` and
`utils/logging_config.py` under `interview_app_backend/` for the utility files.
