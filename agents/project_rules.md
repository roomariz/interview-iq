# InterviewIQ project rules

Precedence: AGENTS.md > agents/project_rules.md > agents/general_rules.md.
Apply all three together; direct user instructions take precedence within security constraints.

## Architecture and scope

- `web/` is the sole frontend (Next.js/React/TypeScript).
- `api.index:app` is the sole backend (FastAPI/Python 3.12).
- Keep application roots independently deployable to Vercel in Frankfurt.
- Do not add another frontend, compatibility wrapper or legacy directory.
- Preserve API schemas, scoring dimensions, reports, providers and security controls.
- Use the PRD as the functional source of truth and current architecture docs for
  implementation. Do not add features without user instructions.
- All Markdown and code files must stay within 250 lines.
- Use British English, including `behavioural`.

## Data and provider safety

- Validate and sanitise inputs before provider calls and validate structured JSON
  outputs using the existing Pydantic schemas and grounding checks.
- The browser communicates only with same-origin Next.js route handlers.
- Backend bearer credentials, visitor signing keys and protection-bypass secrets
  stay server-side. The browser holds only an opaque signed HttpOnly visitor cookie.
- Configured service keys belong in backend environment variables; never hardcode keys.
- User-supplied provider keys are permitted only in temporary local-session input,
  forwarded as private headers and held in request context; never persist or log them.
  Keep hosted mock/free-model provider restrictions pinned and reject personal keys.
  Ordinary hosted personal-key services require explicit server opt-in and a trusted
  HTTPS backend origin; retain production authentication, identity and Redis controls.
- Preserve OpenRouter, direct Google, xAI and Ollama integrations and their explicit
  fallback configuration. Do not introduce direct OpenAI provider usage.
- Preserve candidate performance verdicts separately from evaluation uncertainty.
- Keep CVs, answers and session navigation ephemeral, without persistent storage.
- Preserve authentication, body limits, deadlines, private logs, rate limiting,
  signed anonymous identities, Redis quotas/leases and free-model budgets.
- Production requires Redis; never substitute memory after a Redis failure.
- Automated tests must block external networking and mock providers.
- No live inference, deployment, Production changes, credential changes, paid
  resources or publication without specific authorisation.
- Keep personal Hobby ownership, protected Preview and inert Production bootstrap.

## Dependencies and development

- Python 3.12 is defined in `.python-version` and constrained in `pyproject.toml`.
- Backend pins in `pyproject.toml` and `requirements-backend.txt` must agree.
- `requirements.txt` includes the backend pins. Development dependencies belong
  in `requirements-dev.txt`. Frontend packages belong only in `web/package.json`.
- Check imports and remaining usage before removing or adding packages.
- Read existing files before changing them; do not restructure unrelated code.
- Follow existing question counts, validation, distribution and report contracts.

## Required verification

Retain explicit regression coverage for prompt injection, JSON schema compliance,
API failures, malformed provider outputs, session privacy, CV validation and report
contract compliance. Documentation-only corrections reuse accepted application
evidence and run focused documentation/whitespace checks unless source changes
invalidate it. The commands below apply to implementation verification.


From the root, using the project virtual environment:

```powershell
python scripts/check_dependency_manifests.py
python -m pip check
python -m ruff check .
python -m pytest
python -m uvicorn api.index:app --host 127.0.0.1 --port 8000
```

Inside `web/`:

```powershell
npm ci
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run build
npm run dev
```

Set `PYTHON` to the project interpreter for cross-language tests where required.
Live local submissions require specific authorisation; automated checks must
use synthetic data and mocks. CI validates backend and frontend in separate jobs.

## Documentation and Git

Update `doc/manual.md`, `doc/developer-manual.md` and `doc/test-manual.md` after
code changes. Keep local instructions and architecture aligned with actual code.
Before committing, review generated files and ignore temporary output rather
than committing it. Never commit secrets or credentials. Record user constraints
in AGENTS.md. Commits and remote publication require the relevant user scope.
