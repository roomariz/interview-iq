# InterviewIQ Next.js frontend

The local conversion lives in `web/`, alongside the retained Streamlit application.
It is prepared for a separate Vercel Next.js project. Nothing has been published.

## Run locally

Use Node.js 22 or newer and npm. From `web/`:

```powershell
npm ci --ignore-scripts
Copy-Item .env.example .env.local
npm run dev
```

Configure `.env.local` privately before using the interview service. The default
backend address is `http://127.0.0.1:8000`. Do not start an unmocked provider for
verification. The UI can be reviewed without backend credentials; starting an
interview then produces a safe configuration error.

`BACKEND_API_SECRET` and `BACKEND_VISITOR_SIGNING_KEY` must be distinct, at least
32 bytes, and agree with the backend. Hosted use also requires the existing
`VERCEL_AUTOMATION_BYPASS_SECRET`. Never prefix these with `NEXT_PUBLIC_`.
Never copy LLM or Redis credentials into the frontend project.

The only permitted remote backend is the existing approved mocked Preview:
`https://interviewiq-api-preview-28ndht991-roomas-projects.vercel.app`.
Other remote hosts fail closed. Loopback HTTP is available for local fixtures.
This migration does not enable live inference.

## User flow

- Welcome → setup → generation → question → evaluation → feedback.
- Setup includes role, difficulty, persona, response style, pasted CV, job
  description, temperature and controlled tech-stack overrides.
- Answer validation requires 50–2,000 characters and rejects instruction markers.
- Feedback retains the backend verdict, five scores, coaching, follow-up probe,
  reasoning, confidence and raw technical JSON. Uncertainty is shown separately.
- Example answers honour backend free-mode restrictions.
- Next generates one question per request, retaining the session length, using prior questions, topics,
  competencies, gap analysis and repeated weak-dimension adaptation.
- Retry does not advance the question or discard a drafted answer. Cancel, restart
  and exit prevent late responses from replacing the current screen.
- Summary supports partial or complete sessions, dimension averages, reduced
  confidence notices, latest recap, question review, JSON export and browser
  printing / Save as PDF.

Every screen and downloaded report identifies the mocked demonstration.
CV PDF extraction has not been introduced; the old upload selector did not have
a functioning upload/parser implementation. Use pasted CV text.

## Architecture and privacy

The browser calls same-origin `/api/interview/{action}` routes. Node.js validates
the action, origin, JSON size, input schema and instruction markers; it then sends
one authenticated POST to the retained Python API, without redirects or retries.
Responses are bounded and schema-checked; incomplete question sets and invalid
scores fail closed. Upstream bodies and internal exception details are not exposed.

The server signs a random, daily visitor identity using the existing Python HMAC
format. An HttpOnly, SameSite=Strict cookie maintains quotas across browser calls;
hosted HTTPS makes it Secure. The cookie contains no interview content. Backend
Redis quotas, leases, provider routing and scoring are unchanged.

Interview state lives only in React memory. No localStorage, sessionStorage,
database or model memory persistence is added. Refresh, restart or exit clears
the interview. The daily anonymous quota identity survives interview resets.
React escapes text from both users and providers. Reports contain interview data
only when the user explicitly downloads or prints them.

The root `vercel.json` still describes the Python backend. `web/vercel.json`
describes the separate frontend and disables automatic Git deployments.
See [the deployment proposal](vercel-frontend-deployment-proposal.md).

The local API context now advertises `question_list_count=1` for every provider.
The session limit remains model-defined (for example, five for Ollama). The API
still accepts explicitly requested legacy batch sizes for compatibility; normal
new sessions use one question. Restart Python and start a fresh interview to clear
the previous context count. Existing hosted deployments are unchanged.

Uvicorn privacy logging preserves its five-field access-record shape with request
details redacted, and removes coloured message overrides before formatting.
This fixes the logging traceback; it does not establish the cause of a separate
`OLLAMA_FAILURE` or certify a successful live-provider response.

Ollama failure lines now include only reviewed reason codes, a task category,
attempt 1 or 2 and a numeric HTTP status when received. For example:
`OLLAMA_FAILURE reason=authentication_failed attempt=1 task=evidence status_code=401`.
`rate_limited` with 429 identifies throttling; `invalid_json_or_schema` with 200
identifies rejected provider output; `connection_failed` and `timeout` identify
transport failures. Prompts, answers, keys and provider response bodies remain
withheld. The mocked provider/API/privacy regression selection passes 72 tests.
Restart Python before collecting the next diagnostic. No live request was made
to validate this instrumentation; the underlying provider failure is unresolved.

## Verification

From `web/`:

```powershell
npm run test
npm run typecheck
npm run lint
npm run build
npm run test:e2e
```

The browser suite uses installed Chrome and starts a Next.js server plus a
loopback-only Node fixture backend. It supplies synthetic credentials, verifies
signatures, simulates a question-two outage, and runs five questions end to end.
No existing `.env` values, hosted endpoint, Redis or LLM are used by these checks.
If Chrome is absent, install Chrome or configure Playwright's browser channel.
The visitor compatibility unit test needs the repository `.venv` Python runtime.

Selected retained Python regressions, from the repository root:

```powershell
$env:APP_ENV='test'
$env:BACKEND_RATE_BACKEND='memory'
$env:BACKEND_VISITOR_SIGNING_KEY=''
$env:VERCEL=''
.venv/Scripts/python.exe -m pytest tests/test_interview_api.py tests/test_backend_workflow.py tests/test_summary_presentation_regression.py -q
```

Explicit test mode avoids loading private local `.env` production settings.
Results: seven Node tests, two Chrome workflows and 53 Python regressions passed.
The single-step/logging update adds regressions for one question across five
validated steps and real Uvicorn access/coloured formatters. The selected updated
API, privacy, progression and local Streamlit suite passes 54 tests. No live
provider requests were sent. Mock browser checks enforce one returned question.
Type checking, lint, production build and npm audit are also checked locally.
The lockfile is machine-generated compact JSON to meet the project line limit.
ESLint 9 is pinned because the Next.js React/import/accessibility plugins declare
ESLint 9 compatibility; npm marks that major unsupported. Audit reports no current
advisories. Upgrade the lint stack when those plugins support the current major.

Official references: [Next.js route handlers](https://nextjs.org/docs/app/getting-started/route-handlers),
[Vercel monorepos](https://vercel.com/docs/monorepos),
[function duration](https://vercel.com/docs/functions/configuring-functions/duration).
