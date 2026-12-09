# Documentation browser failure resolution

7 December 2026, Europe/Berlin. Local working tree `frontend-update`; source base `1b4bde7dd1079cf4fd814312245eec39d48cfeec`.

## Exact original failure

Test: `documentation performance laboratory measurements`, in
`web/e2e/docs-quality.spec.ts`. The original full Phase 5 run had 34 passes and
one failure: `indexGzip` exceeded the unchanged `toBeLessThanOrEqual(50000)` assertion.
Original cohort observed 61,971 bytes; final Phase 5 output recorded 61,993 bytes.
Fresh Phase 5A build reproduces 61,993, retaining both original dated observations.
This is a genuine performance-budget failure, not a flaky timing/environment issue.
The aggregate HTML failure is independently reproduced by `docs:output-check`.

## Procedure and correction

Inside `web/`, build production output, then run Playwright with `--grep
"documentation performance laboratory measurements"`; full `npm run test:e2e`
also builds and starts the production browser fixtures. Set `DOCS_EVIDENCE_ROOT`
and `BROWSER_API_TRACE` to fresh local paths so historical evidence is preserved.
The search representation in `scripts/docs/generate.ts`, `lib/docs/search-index.ts`,
`lib/docs/search.ts` and `components/docs/search.tsx` corrects the actual index size
while preserving retrieval/results and original contextual excerpts.

Isolated verification plus the new search-quality case: two passed (50.3s).
Complete relevant browser suite: 36 passed (2.8 minutes), no skips/retries/failures.
All original assertions, budgets, timeouts and test membership remain intact.
The three existing docs spec edits only select an evidence root via environment.

Original failure logs remain in `.verification-local/docs-advanced/`. New isolated
and full logs, sampled metrics, captures and FastAPI traces remain under the new
performance evidence directory. Four owned loopback processes exit and ports close.

## Other implementation-time findings

Initial generator attempt used top-level await incompatible with the installed
CommonJS runner; wrapped generation in an async function. A tuple typing issue was
corrected. ESLint rejected state-setting in a hydration effect; navigation uses
useSyncExternalStore instead. These failed logs are retained, followed by passes.
The final sandbox unit run could not create the existing Windows junction fixture
(EPERM); the identical suite passes outside the sandbox with that fixture intact.
No security assertion was skipped and no application permission was broadened.

Raw evidence: `.verification-local/docs-performance/` (ignored, local only). Historical `.verification-local/docs-advanced/` evidence is preserved.
