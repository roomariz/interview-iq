# Legacy-cleanup acceptance closure

Closure date: 3 December 2026. Branch: `frontend-update`. Original and current
HEAD: `8b3f21012f79d02ef8b076667796df038de0b317`. No commit, push or deployment.

## Final decisions

| Decision | Conclusion |
|---|---|
| Legacy removal implementation | Complete within the authorised scope. Next.js is the sole frontend and FastAPI the sole business backend. |
| Functional/security regression acceptance | Accepted for the selected local scope: final hashed backend baseline and reused frontend/integration results pass. External checks remain unverified. |
| Local non-release checkpoint commit | Technically ready with these limitations recorded; this is not authorisation to commit. |
| Phase 2 restructuring | Ready for separately authorised local work; no known Phase 1 implementation or local regression blocker remains. No restructuring was performed. |
| Production release | Not ready: external verification and separately authorised hosted/protection checks remain outstanding. |

Both workspace disconnects superseded earlier provisional decisions. Recovery
confirmed the final strengthened assertions were saved and the interrupted full
run had completed. Five directly affected cases and one full selected suite were
then rerun with explicit exit status and source hashes. This is the definitive
local Phase 1 acceptance; it does not convert unexecuted release checks into passes.
No known application implementation defect remains from the local closure.

## State recovery and evidence reuse

Read AGENTS.md, both layered rules, all six cleanup reports/inventories and local
acceptance evidence before changes. HEAD remained unchanged. Existing deletions
were preserved; nothing was reset, restored or staged. The final confidence change
was saved completely: the backend summary label is compared with canonical trust,
not with itself. Its 24 relevance tests were rerun first and passed.

The prior independent source/AST, removed-job consumer and tooling review remains
valid: closure changes only tests, test lifecycle helpers and audit/developer docs.
The five removed job modules still have no active static/dynamic import, route,
background task or packaging consumer. Four semantic comparisons remain valid for
insights, interpretation, follow-up generation and shared API contracts. Scoring,
prompts, runtime schemas, providers and security implementations were not changed.

Historical 774/570 results remain historical. The final selected suite was newly
executed. Original raw evidence that disappeared in the earlier session is not
presented as regenerated. Current closure logs are under
`.verification-local/cleanup/acceptance/closure-*`.

## Test migration and confidence verification

Original accounting: `774 - 210 removed passing cases + 6 migrations = 570`.
Closure adds four confidence-alias regressions: `570 + 4 = 574` passing cases.
The 210 removed passing cases now map to 128 replacements, 75 obsolete cases and
7 redundant cases. Eight previously deselected browser cases have scoped current
replacements. The complete [matrix](frontend-cleanup-test-matrix.md) and original
[assertion inventory](frontend-cleanup-assertions.json) retain the original
responsibilities. No before/after line or branch coverage percentage was available.

Canonical output finalisation keeps verdicts score-based, normalises confidence
aliases, clamps invalid numeric values, ignores nonnumeric score confidence and
uses the conservative minimum. Four added Python cases cover null, invalid text,
negative and excessive values with conflicting aliases, without changing scores.
Existing conflict/off-topic tests retain low evaluation trust separately from high
confidence in an off-topic fail decision. The HTTP contract preserves optional
metadata; Next.js uses canonical trust, not a stale summary alias, as reliability.
A new Node test asserts that precedence, missing/invalid optional values, zero
confidence and the independent verdict. Existing summary tests assert current
thresholds and averages separately from individual assessments. No test assertion
was relaxed to make production code match an obsolete view adapter.

## G1: closed combined browser/API responsibilities

`web/e2e/fastapi.spec.ts` now runs the one-answer early-completion, five-answer and
five-answer/retry workflows through actual production Next.js, its server proxy,
the actual `api.index:app` routes, validation and business services. The one-answer
case ends the current five-step session early; it does not change session limits.
`tests/browser_fastapi.py` installs existing deterministic mock provider transport;
it does not replace question/evaluation services or their HTTP responses.

Backend trace assertions prove context submission, ordered indices, retained CV,
identical retry body, authenticated signed visitor identity, one evaluation per
answer after double-click, failure status followed by recovery, and no extra step.
Feedback matches the backend response; follow-ups are present; downloaded summary
answers and computed averages match individual responses. Direct requests with
missing auth or unsigned identity are rejected. A separate actual in-flight
provider response after Restart cannot restore the old question or create an
evaluation. The existing browser mismatch/stale-response tests remain intact.

Redis ingress/admission transport is explicitly doubled in this isolated harness;
real middleware signature/admission paths still execute. This is not evidence that
Lua, quotas or leases work against real Redis. That gate remains separately blocked.
External sockets are blocked and provider keys cleared before backend imports;
root `.env` is not loaded. All data and credentials in the fixture are synthetic.

## G2: current behavioural coverage closed; old copy choice deferred

The eight old cases were four evaluation cases and four journey cases, not six
and two. All eight current replacements pass. Required/forbidden coaching,
verdict, reliability, interpretation, reasoning, quoted metrics and follow-up
assertions are mapped in [the scenario decisions](frontend-cleanup-scenarios.md).
The journey replacements additionally verify summary export consistency.

Old selectors/state structures are obsolete. Exact old assessment-card phrases
were already absent from Next.js at HEAD: restoring those production labels is a
separate product decision, not an implemented feature or silently obsolete gap.
Synthetic scenario responses test presentation only. G1 supplies real FastAPI
business execution; neither suite establishes live model quality.

## Final integrated verification

All commands below exited 0 unless stated otherwise. The production build was
executed once by `npm run test:e2e`; later test-only edits reused that unchanged
application build. Browser reruns followed new assertions or selector corrections.
Recovery did not rerun browser, Node, build, manifests or external checks. Prior
source-hash comparisons show unchanged application/frontend sources. The final
FastAPI browser test edit predates its saved 18-case passing log. Recovery changed
only documentation and ignored evidence tooling, with no application/test edits.

| Check / command | Actual result | Closure evidence |
|---|---|---|
| `python -m pytest -q` | Newly rerun: 574 passed, 30 skipped, 3 deselected; 2 dependency deprecation warnings; exit 0 | recovery-backend.json/.txt |
| Strengthened confidence cases and original alias regression | Newly rerun: 5 passed; exit 0 | recovery-confidence.json/.txt |
| Earlier affected confidence/relevance suite | 55 passed, reused | closure-confidence.txt |
| `python -m ruff check .` | Newly rerun: passed; exit 0 | recovery-lint.json/.txt |
| `python scripts/check_dependency_manifests.py`; `python -m pip check` | Both passed in existing Python 3.12 environment | closure-manifests.txt |
| `npm run lint`; `npm run typecheck` | Both passed | closure-web-lint.txt; closure-web-types.txt |
| `npm test` | 24 passed, no skips | closure-node.txt |
| `npm run test:e2e` build | Production build passed; initial 8 browser tests passed | closure-browser.txt |
| Final `npx playwright test` | 18 passed, no skips or deselections | closure-browser-final-pass.txt |
| Owned server teardown | Four processes exited successfully; ports 3001/3002/8001/8002 closed | Final browser log; closure-scan.json |
| `git diff --check` | Passed; line-ending warnings only | closure-whitespace.txt |
| Residual source scan | Zero active legacy/job references or Python legacy imports | closure-scan.json |
| Fresh Python installation | Blocked: previous registry DNS failure; not retried without prerequisites | Prior probe recorded in implementation log |
| Real Redis execution | Blocked: no disposable redis-server/Docker in PATH; 30 tests skipped | Full Python log; prerequisites below |
| Hosted Vercel / remote CI | Deferred; not authorised or attempted | Static configuration review reused |

Development-only failures are retained in logs: scenario paragraph selectors also
matched the raw JSON disclosure; selectors were narrowed without removing token
assertions. The cancellation test initially expected a counter absent from Setup;
it now asserts reset fields, no question and zero backend evaluation requests.
All final tests pass. No production code was changed to satisfy these failures.

## Thirty blocked disposable-Redis cases

These remained skipped in the final recovery run; none was executed against Redis.

- `tests/test_distributed_admission_real_redis.py::test_real_visitor_global_and_non_debiting_busy`
- `tests/test_distributed_admission_real_redis.py::test_real_separate_visitor_and_daily_global_quotas[False]`
- `tests/test_distributed_admission_real_redis.py::test_real_separate_visitor_and_daily_global_quotas[True]`
- `tests/test_distributed_admission_real_redis.py::test_real_expiration_renewal_and_owned_release`
- `tests/test_distributed_admission_real_redis.py::test_two_backend_processes_enforce_global_concurrency`
- `tests/test_free_model_budget.py::test_retry_budget_and_three_workflows`
- `tests/test_free_model_budget.py::test_simultaneous_workers_cannot_exceed_last_attempt`
- `tests/test_free_model_budget.py::test_closed_expired_or_wrong_phase[open-0]`
- `tests/test_free_model_budget.py::test_closed_expired_or_wrong_phase[expires_ms-0]`
- `tests/test_free_model_budget.py::test_closed_expired_or_wrong_phase[phase-evaluation]`
- `tests/test_free_model_budget.py::test_rate_and_owner_controls`
- `tests/test_free_model_isolation.py::test_sdk_wire_model_price_and_token_controls`
- `tests/test_free_model_isolation.py::test_alternate_sync_egress_refused[https://ollama.com/api/chat]`
- `tests/test_free_model_isolation.py::test_alternate_sync_egress_refused[https://api.x.ai/v1/responses]`
- `tests/test_free_model_isolation.py::test_alternate_sync_egress_refused[https://generativelanguage.googleapis.com/v1beta/openai/chat/completions]`
- `tests/test_free_model_isolation.py::test_alternate_sync_egress_refused[https://openrouter.ai/api/v1/chat/completions]`
- `tests/test_free_model_isolation.py::test_alternate_sync_egress_refused[https://example.com]`
- `tests/test_free_model_isolation.py::test_requests_and_async_provider_egress_refused`
- `tests/test_free_model_isolation.py::test_gate_denies_replays_and_does_not_spend_on_invalid_input`
- `tests/test_lease_lifecycle.py::test_completion_exception_and_transport_timeout[success-200]`
- `tests/test_lease_lifecycle.py::test_completion_exception_and_transport_timeout[exception-502]`
- `tests/test_lease_lifecycle.py::test_completion_exception_and_transport_timeout[unexpected_exception-500]`
- `tests/test_lease_lifecycle.py::test_completion_exception_and_transport_timeout[provider_timeout-504]`
- `tests/test_lease_lifecycle.py::test_completion_exception_and_transport_timeout[aggregate_timeout-504]`
- `tests/test_lease_lifecycle.py::test_request_cancellation_restores_capacity[success]`
- `tests/test_lease_lifecycle.py::test_request_cancellation_restores_capacity[provider_cancel]`
- `tests/test_lease_lifecycle.py::test_cancellation_after_redis_commit_before_reply_expires_safely`
- `tests/test_lease_lifecycle.py::test_expired_member_is_not_occupied_capacity`
- `tests/test_lease_lifecycle.py::test_heartbeat_renews_owned_expiry_and_finish_releases`
- `tests/test_lease_process_recovery.py::test_killed_worker_capacity_recovers_by_lease_expiry`

## Three deselected tests

All are in `tests/test_google_api_key.py` and carry the module-level `live` mark:

- `test_google_api_key_is_set`: reads deployment credential configuration.
- `test_google_api_key_format`: checks the credential prefix.
- `test_google_api_not_expired`: sends a real Google model request.

`pytest.ini` selects `not live`. The first two stay grouped with credential checks;
the third would violate the no-live-provider restriction. They were not enabled.

## External prerequisites and deployment readiness

Fresh installation requires a clean Python 3.12 environment with access to the
pinned manifests and package registry. The existing environment and `pip check`
are not clean-install evidence. One closure DNS probe confirmed the block; there
was no repeated installation loop.

Redis prerequisites were inspected in the actual fixtures: RESP over a loopback
TCP port with EVAL/Lua, sorted sets, expiry and process-concurrency support.
`TEST_REDIS_PORT` enables admission/lease tests; `LIVE_VERIFICATION_REDIS_PORT`
enables budget/isolation fixtures, which adapt HTTPS REST calls to local RESP.
Use an isolated disposable instance only. No production endpoint or credentials
were read or used. No fake Redis implementation is claimed as those 30 tests.

Independent root FastAPI and `web/` Next.js Vercel configurations remain suitable
for eventual deployment: Python 3.12, Frankfurt, backend duration/exclusions,
protected mock restrictions and disabled automatic Git deployments are preserved.
Test helpers remain excluded. Hosted builds, deployment protection and approved
proxy destination configuration require separate authorised verification.

The final file inventory lists effective modifications/additions/deletions;
ignored evidence stores exact Git status and file hashes. Historical/audit legacy
references remain labelled provenance. No active runtime import/reference remains.
No new runtime dependency, generated build/cache artefact, credential, unrelated
application change or directory restructuring is proposed for Git.

## Evidence preservation and scope of acceptance

Each recovery command writes a running record before execution, streams output
to its log, flushes/fsyncs completed output and JSON, then reopens both. Records
include the exact command, exit code, counts, HEAD, source hashes and log hash.
`recovery-state.json` preserves recovered results and working-tree status;
`recovery-documents.json` records final document validation. Evidence remains local
and ignored; reviewed decisions remain in these existing repository reports.
No incomplete edits or source corruption were found; no code/assertion changes
were needed during recovery. No general audit was restarted.

Registry installation, 30 real Redis cases and authorised hosted CI/Vercel checks
remain release prerequisites. They do not prevent a reversible non-release local
checkpoint or local Phase 2 readiness: security implementation is unchanged and
the selected isolated regressions pass. This does not authorise a commit, Phase 2
execution, push or deployment, or certify untested distributed behaviour.

## Final pre-commit documentation correction: 3 December 2026

Preserved the removed PRD and original architecture specifications in eight
labelled companion excerpts; the [disposition register](product_requirement/specification-preservation.md)
accounts for every original section. [Runtime specifications](product_requirement/runtime-specifications.md)
separate implemented contracts from planned features and historical JSON/prompts.
Restored original historical decision wording and clarified instruction precedence,
explicit security/report regressions, session loss on refresh and XSS requirements.
The overview now distinguishes server credentials/signing keys from browser tokens
and independent backend verification. No retired executable was restored.

`.codex` matches HEAD's tracked empty file after the user's manual restoration;
the inventory no longer lists it as deleted. `next-env.d.ts` remains build-generated:
both generated route paths are supported; typecheck runs `next typegen` first.
No generated declaration was hand-edited. No line-ending-only content change was
found. Documentation links, excerpt preservation, line limits and Git whitespace
were checked; non-documentation hashes match the start of this correction.
Reuse the accepted 574 Python cases, 24 Node tests, 18 browser cases and build/lint/
type checks above. No application tests were repeated. External release gates are
unchanged. The local Phase 1 checkpoint remains technically ready; no staging,
commit, push, deployment, live inference, credentials change or Phase 2 work occurred.
