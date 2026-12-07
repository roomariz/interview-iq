## Verification architecture

InterviewIQ separates deterministic rules, HTTP contracts, provider-boundary doubles,
browser lifecycle tests and opt-in real infrastructure checks. Passing one layer
does not establish the others. Tests deliberately prevent external provider use.

| Layer | Responsibility | Main source |
| --- | --- | --- |
| Python units/regressions | Scoring, relevance, evidence, prompts and parsers | `tests/test_evaluation_*`, `test_question_*`, trust/feedback tests |
| API middleware | Authentication, limits, admission and safe errors | `test_interview_api.py`, `test_distributed_admission.py` |
| Frontend units | Session transitions, display, contracts and publication | `web/tests/*.test.ts` |
| Cross-language integration | Actual ASGI app behind proxy with synthetic services | `tests/api_contract_bridge.py`, `web/tests/backend-contract.test.ts` |
| Browser | Real DOM, navigation, cancellation, tab isolation and docs reading | `web/e2e/`, `tests/browser_fastapi.py` |
| Infrastructure | Actual Redis atomic operations and lease recovery | Explicitly gated real-Redis suites |
| Release | Source-bound artefact and hosted control verification | Deployment scripts and separate authorised acceptance |

Backend `tests/conftest.py` sets test mode before settings import and prevents
external socket connections, allowing loopback needed by Windows test clients.
Browser helpers launch owned synthetic backend/frontend services, reject occupied
ports and verify process/port shutdown. They must not be pointed at real providers.

## Reading the evidence

The December 2026 documentation expansion reused application evidence and added
reader/publication checks. Historical counts below retain their original scope:

| Recorded run | Revision / environment | Command | Result |
| --- | --- | --- | --- |
| 5 December 2026 backend | Uncommitted expansion on base `1b4bde7`; Python 3.12.7, Windows; process-local Git test workaround | `.venv/Scripts/python.exe -m pytest` | 637 passed, 30 skipped, 3 deselected; 2 dependency deprecation warnings |
| 5 December 2026 frontend units | Same working-tree cohort; Node 24.18.0, Windows | `npm test` in `web/` | 41 passed, no failed/skipped |
| 5 December 2026 full browser | Optimised expansion production output, local Chrome 158, mocks | `npm run test:e2e` in `web/` | 34 passed |
| 5 December 2026 focused docs | Final editorial candidate, same local toolchain | Production build then focused Playwright docs run | 12 passed; separate phone/visual test also passed |

Evidence location: the repository's internal expansion acceptance, verification,
accessibility and performance records. Raw logs remain private local evidence;
they are not public assets or newly executed results. Focused reruns overlap the
full suite and must not be added as unique tests. Exact historical commands are
preserved in internal logs; a summary here does not replace them.

## Review routes

- [Unit and regression responsibilities](/docs/testing/unit-and-regression)
- [Integration and contract boundaries](/docs/testing/integration-and-contracts)
- [Browser, accessibility and performance](/docs/testing/browser-and-manual)
- [CI and acceptance gates](/docs/testing/ci-and-acceptance)
- [Evidence limitations and external gates](/docs/testing/evidence-and-gaps)

The advanced documentation is an unreleased working-tree candidate. A local build
does not establish a deployed revision, live AI quality or production scalability.
