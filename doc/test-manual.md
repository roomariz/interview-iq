# Manual UI verification

Production-only acceptance is catalogue-based, without live AI calls: anonymous
frontend HTML/catalogue and secure cookie, no retired API docs on frontend, backend
Vercel protection plus bearer/visitor rejection. See the
[bounded release checks](production-release-runbook.md) and run
`python -m pytest tests/test_production_release.py` for mocked operator guards.

CI regression checks: run `python -m pytest tests/test_frontend_bypass_recovery.py
tests/test_vercel_deployment_script.py tests/test_preview_completion_controls.py`.
They cover fresh checkouts, preserved evidence, committed/patched source and
file-URL loader paths containing spaces without requiring frontend node_modules.
Both committed-source and reviewed-patch cases must reject the synthetic hidden
`.env.local`, remove only that file with `-Force`, then validate the clean manifest.

Dedicated-bypass regressions assert that server requests ignore the frontend's
system token and incoming browser bypass headers. The recovery tests reject source
tampering, non-Preview targets, ambiguous secret writes and duplicate deployments.
The public-asset scan and hosted browser probe check private credential exclusion.
Local browser traces use a fresh evidence path, preserving prior accepted results.
See [frontend recovery results](frontend-bypass-recovery.md).

The bounded hosted completion probe checks real protected HTML, provider catalogue
and visitor cookies, then intercepts all inference routes with synthetic responses.
Redis controls use the existing service and isolated expiring verification keys.
No live provider request is needed; see [results](preview-completion-results.md).

Use synthetic inputs and a mocked backend only. Do not enter provider credentials.

Hosted preparation checks: `tests/test_hosted_provider_selection.py` verifies
production opt-in, required personal selection, authentication, signed visitors,
Redis failures/rate limits and mock/free-model locks. Proxy tests verify trusted
HTTPS origins, remote opt-in and private protection headers. Provider-selection
browser tests verify required provider/key fields when `api_key_required=true`.
See [deployment settings and remaining gates](vercel-frontend.md).

Deployment automation: run `python -m pytest tests/test_vercel_deployment_script.py`
using the project interpreter. PowerShell/Node fixtures use synthetic credentials,
mock deployment receipts and no external networking. They check dry-run mutation
guards, Preview-only contexts, write-only secret preservation, DPAPI, interruption
recovery, idempotency, protected catalogue verification and inference exclusion.
Online dry-run inspects metadata only; hosted Apply needs separate explicit approval.

Backend-only recovery regressions use `tests/vercel_recovery_checks.ps1` through
the same pytest module. Verify exact safe status/category output, rejection of
malicious/oversized/non-JSON error content, preserved evidence, matching deployment
identity and the absence of all deployment/configuration/secret writes. Hosted
401/unauthorised must be distinguished from 401/visitor_identity and 503/rate_service.
Recovery tests also verify that a credential update after deployment creation
blocks stale reuse before any catalogue request. The temporary bearer logging
was tested in isolation and removed locally after the approved investigation;
see [the recorded results](bearer-diagnostic-preview.md).

1. Start the Next.js app and verify welcome and setup on desktop and mobile.
2. Enter optional CV/JD text, select settings and start the interview.
3. Verify one question per request and the configured session length.
4. Confirm short answers cannot submit; Clear empties the answer.
5. Submit a valid answer and verify scores, reasoning, trust and follow-up.
6. Verify low reliability does not replace the candidate's performance verdict.
7. Open the sample answer, return to feedback and download evaluation JSON.
8. Advance through the session and verify adaptation and previous-question context.
9. Simulate a failed question request; retry without advancing twice or losing answers.
10. End early and at the session limit; verify summaries and JSON export.
11. Verify restart, exit, refresh clearing and isolation between browser tabs.
12. Render synthetic HTML in provider feedback and verify it appears as escaped text.
13. Confirm no provider/backend credentials appear in browser responses or storage.
14. Confirm HttpOnly, SameSite visitor cookies and no persistent interview storage.

Automated equivalents: `npm test` and `npm run test:e2e` inside `web/`.
Run the backend suite separately with `python -m pytest` using Python 3.12.

## Acceptance audit update: 3 December 2026

`npm run test:e2e` builds the production frontend and runs Playwright. Its global
setup owns four loopback test processes, including actual FastAPI and two
production Next.js servers, refuses occupied ports and performs cooperative
IPC/stdin shutdown. Teardown verifies process exit and closed ports; a
failed shutdown fails verification. Parent loss and hung cleanup have regression
coverage. Test-only process helpers are excluded from frontend deployments.

Back to Setup must preserve selected settings and context; Restart must reset
them. Retries must preserve the question index, request body and answer history.
See [the acceptance audit](frontend-cleanup-acceptance.md) for verification status.

The combined suite covers one-answer early completion, five-answer completion,
provider failure/retry, signed identity, duplicate-submit protection and restart
while a real backend response is pending. The eight migrated coaching scenarios
are mapped in [the scenario decisions](frontend-cleanup-scenarios.md). Their
synthetic evaluation responses verify presentation, not live model quality.

## Provider/model and personal-key controls

Use synthetic keys and mocked provider responses throughout these checks.
Select Google, OpenRouter, Ollama or xAI and verify only its configured models are
listed. Changing provider must clear the previous key; changing model stays within
that provider. A personal selection must require a nonempty password field.
Verify context, question, evaluation and sample-answer requests retain the same
selection; Retry must not silently switch provider/model. Back to Setup retains
the current key; Restart, Exit and refresh clear it. Check local/session storage
and downloaded reports contain no key. Unknown model/provider pairs must fail.
The configured-service path must continue to work without a personal key.
Hosted protected demonstrations must not accept personal keys or override models.

Automated checks: `tests/test_provider_selection.py`,
`web/tests/provider-selection.test.ts` and
`web/e2e/provider-selection.spec.ts`. They verify real evaluation-stage selection,
request isolation, private-header forwarding, server auth, output/error privacy,
model binding, report exclusion and restart/refresh clearing without live inference.

Mocked verification: exercise both `mock_mode=true` and `mock_mode=false` metadata using synthetic responses. Confirm the banner/badge, CV synthetic-data hint and evaluation/session JSON notices appear only in mock mode. The protected mocked backend must retain its disclosure, even if an old response omits the flag. See `web/e2e/runtime-mode.spec.ts` and `tests/test_runtime_mode.py`.

## Documentation reader checks

Run docs check/generate/output-check, lint, typecheck, unit tests and the existing
mocked Playwright suite. Open `/docs` directly and refresh a nested article.
Verify sidebar/breadcrumb/neighbours, heading anchors, search error/retry and
clipboard success/denial. Check Light/Dark/System and denied theme storage.
At 320, 375, 768, 1024 and 1440 widths, verify no page overflow; code/tables scroll
locally. Test drawer Tab/Shift+Tab/Escape, focus return and desktop resize.
Read with JavaScript disabled. Check unknown/planned/traversal routes return 404.
Open Documentation during setup and confirm the original tab keeps its inputs.
No docs operation should POST to the interview API or mint a visitor cookie.
Screen-reader, contrast and measured performance release gates remain separately
recorded in the [foundation acceptance report](documentation-portal/foundation/documentation-foundation-acceptance-report.md).

Expansion verification adds `web/e2e/docs-quality.spec.ts`: synthetic walkthrough
captures, production-build laboratory measurements and axe accessibility checks.
Run the complete browser suite after building. Check expanded source/test/requirement
metadata with docs:check; retain actual failures, skips and local performance scope.
Include throttled 100-query search, 20 warm navigations, slow mobile index loading,
rendered text/control contrast and keyboard scrolling of narrow diagrams.

Advanced checks extract the published API JSON and scoring rows directly:
`python -m pytest tests/test_documentation_examples.py -q`, then frontend units.
`web/e2e/docs-advanced.spec.ts` captures eight technical routes in both themes at
desktop/375px and performs 16 axe scans. Keep evidence in a new run directory.
Set `BROWSER_API_TRACE` consistently for browser-server and FastAPI-test readers to
avoid overwriting historical traces. Performance assertions remain mandatory;
failed HTML/search-size limits are not waived by a successful build or axe scan.

For fresh performance evidence set `DOCS_EVIDENCE_ROOT` to a new ignored directory
and `BROWSER_API_TRACE` to a matching unique trace before the browser command.
`web/tests/docs-performance.test.ts` compares term sets, ranking, heading links,
original excerpts, codec round trips and unsafe-render rejection. The new
`web/e2e/docs-search-quality.spec.ts` verifies original text against all 65 actual
HTML pages and checks search in both themes at desktop/375px. Check pending/error
description fallback, then original excerpts, plus no-JS category-hub navigation.
Current local acceptance: 48 units, 36 browser cases, 24 axe scans with zero
violations; two homepage arrow contrast incompletes still require manual review.

## Final engineering portfolio checks

Use a fresh `DOCS_EVIDENCE_ROOT` and matching `BROWSER_API_TRACE`. Run docs:check,
units, lint, typecheck, build, docs:output-check and the full mocked browser suite.
`docs-portfolio.test.ts` checks numerical claims, nineteen source/test-backed
discipline rows and lossless transport bounds/escaping. Existing search oracles now
cover all 75 pages; publication negative fixtures remain even with no planned routes.
`docs-portfolio.spec.ts` captures case/skill/timeline/roadmap pages at desktop,
tablet and phone in both themes and checks axe/reflow, discovery and source metadata.
Manually inspect genuine captures; do not treat axe or 320px width as screen-reader
or literal browser-zoom acceptance. Retain the homepage contrast incompletes.


## Final release verification — 7 December 2026

Use a new evidence root. Run the full41browser cases, including short-height reflow,
CTA contrast and75unique metadata titles. Native Chrome200%/400% evidence is supplementary
to viewport tests: verify scrollable header/content, search focus and no page-wide overflow.
Human screen-reader tasks remain open; do not infer them from axe. Run Windows and WSL
browser harnesses sequentially because localhost-forwarded ports can conflict. Keep fixture
symlink assertions; run them in suitable Linux or an authorised Windows permission context.
Current commands, counts and limitations: [regression](documentation-portal/release-readiness/automated-regression.md).


## Release gate preparation — 7 December 2026

Run the focused `web/tests/release-inputs.test.ts` checks for byte drift, private paths,
unexpected public files and tampered identity. Docs source/asset bytes are preserved by
.gitattributes. Actual screen-reader tasks remain in the
[human checklist](documentation-portal/release-preparation/screen-reader-checklist.md).
Phase7full runtime evidence remains accepted; do not relabel it as fresh execution.

## Release-candidate verification — 7 December 2026

Use the reviewed source manifest and a new private evidence root. Verify Preview and Production
builds independently, including all75routes, canonical/sitemap/robots/private404 checks. Run the
complete browser cohort, including accessibility trees and keyboard state/focus tests. Preserve
raw axe incompletes and actual zoom evidence; do not claim spoken/braille results. The user's
[revised accessibility acceptance](documentation-portal/release-candidate/accessibility.md) replaces
mandatory human AT; all other [release gates](documentation-portal/release-readiness/release-gates.md) remain.

For deployment-only verifier faults, use the [source-before investigation](documentation-portal/release-readiness/source-before-investigation.md): test missing/changed/linked/unreadable inputs, child failures, secret-safe diagnostics and restoration in an isolated Linux tree. Hosted diagnostic execution requires separate approval; local results never establish hosted acceptance.

The [root-config controls](../.verification-local/release-candidate/root-config-investigation/checkpoint.md) reject changed serialisation, line endings, values and links without overwriting root configuration. These local controls do not establish the hosted transformation or validate a restoration correction. The [observation controls](../.verification-local/release-candidate/root-fingerprint-observation/checkpoint.md) additionally prove root isolation across authorised frontend restoration and termination without backend/build/attestation.

The [prebuilt assessment](documentation-portal/release-readiness/sealed-prebuilt-assessment.md) reuses accepted tests and specifies focused adapter/output/runtime checks. No proposed application build, adapter test, upload or runtime admission was executed by that assessment; only documentation and command-syntax checks ran. The [Production release](../.verification-local/release-candidate/final-production-release/checkpoint.md) is complete:exact approved prebuilt candidate promoted,public search/security/private-route/live smoke pass,previous frontend remainsREADY/rollback-eligible,backend unchanged. Prior request overrun accepted as a testing-procedure deviation;no rebuild/redeploy/source change or liveAI.
