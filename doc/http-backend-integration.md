# Frontend and backend HTTP integration

InterviewIQ has two independently deployable applications: the Next.js frontend
in `web/` and the FastAPI backend at `api.index:app`. Python requires 3.12;
Node.js requires 24.x, matching web/package.json and CI. The browser calls the same-origin Next.js server
proxy, which alone holds backend authentication and visitor-signing secrets.
The backend owns validation, provider calls, scoring, quotas and Redis leases.

## Endpoints

All interview endpoints are authenticated POST requests under `/api/interview/`:
`providers`, `context`, `question`, `evaluate`, and `example-answer`.
`/api/health` is application-public; hosted protection may still restrict access.
The Next.js proxy validates both request and response schemas, sends server-owned
Bearer authentication and a signed visitor header, refuses redirects and limits
body sizes. Secrets and upstream error bodies are never returned to the browser.

Session settings and answer history belong to Next.js. Requests include explicit
question indices and recent question context. The normal frontend requests one
adaptive question; existing backend batch contracts remain supported.

```powershell
.venv/Scripts/python.exe scripts/check_dependency_manifests.py
.venv/Scripts/python.exe -m pip check
.venv/Scripts/python.exe -m ruff check .
.venv/Scripts/python.exe -m pytest
```

Inside `web/`: `npm run lint`, `npm run typecheck`, `npm test`,
`npm run test:e2e`, and `npm run build`. Set `PYTHON` to the absolute path
of the project Python executable for cross-language tests when necessary.
Browser checks use synthetic HTTP responses; the integration test also runs
the real FastAPI application with mocked services. External Python network
access remains blocked by `tests/conftest.py`; live tests are excluded.
