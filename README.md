# InterviewIQ

**Practise technical interviews with context, structured feedback and a clear next step.**

InterviewIQ is a web application for independent interview preparation. It connects
role-based questions, written answers and AI-assisted feedback in a guided practice
session, helping candidates reflect on how they explain their knowledge and decisions.

**[Live application](https://interviewiq-lemon.vercel.app/)** ·
**[Technical documentation](https://interviewiq-lemon.vercel.app/docs)**

## Why InterviewIQ exists

Knowing a technology and explaining it in an interview are different skills.
Candidates need to make their reasoning clear, respond to the question asked and
support their choices with relevant detail. Reading preparation material alone
offers limited opportunity to rehearse that process or identify what to practise next.

InterviewIQ brings those activities into one repeatable loop: prepare, answer,
review and practise again. Optional CV and job-description context helps connect
practice to a target role; feedback gives candidates specific points to reflect on
before the next question. The aim is more purposeful preparation, rather than
memorising a list of model answers.

### Who it is for

- Students and early-career candidates rehearsing technical interviews.
- Career changers connecting their experience to a new engineering role.
- Experienced developers practising communication, reasoning and trade-offs.
- Engineering reviewers and developers exploring a full-stack AI application.

The current setup offers **Backend Engineer, Frontend Engineer, Full Stack Engineer
and Data Engineer** roles. InterviewIQ is a practice aid; its scores are not a
validated measure of hiring readiness or a prediction of interview success.

## Features and practical benefits

| Capability | What it offers the user |
| --- | --- |
| Configurable practice | Choose role, difficulty, interviewer persona and response style to shape the session. |
| CV and job-description context | Paste relevant text and optionally override the detected technology stack to guide questions. |
| Adaptive progression | Receive one question at a time, with recent questions and low-scoring areas informing later requests. |
| Structured evaluation | Review relevance, structure, specificity, communication and problem-solving approach alongside coaching. |
| Separate reliability information | Distinguish the assessment of an answer from uncertainty in the evaluator's judgement. |
| Reflection and examples | Review follow-up probes and, where supported by the model profile, a stronger-answer example. |
| Session recap and exports | Review completed answers, strengths and improvement areas; download JSON or use browser Print / Save as PDF. |
| Provider and model selection | Choose from the server's existing catalogue and use a temporary personal API key where enabled. |

CV input is **pasted text**, not file upload. Follow-up probes are reflection
prompts, not a separate answerable interview branch. Sample answers are disabled
in free mode. Available models and session length depend on server configuration;
the current profiles use three questions in free mode and five otherwise.

## How a practice session works

1. **Set up:** choose your role and practice settings. Optionally add CV and job
   context, then select an available provider/model and supply a key if required.
2. **Answer:** write a response to the generated technical, behavioural or
   system-design question. The UI accepts answers of 50–2,000 characters.
3. **Reflect:** review five rubric scores, strengths, improvement guidance and
   assessment reliability. Explore the displayed probes or an available example.
4. **Continue:** request the next question, informed by the session context and
   previous feedback, or finish and review your recap.
5. **Keep what you need:** export the report before leaving the session.

Interview state and personal keys are held in the tab's memory. Refresh, Restart
or Exit clears that state; there is no account-based history or session recovery.
Submitted content passes through the application servers and may be sent to the
selected AI provider. Remove sensitive information before practising, and check
your provider's retention and billing terms. Reports persist wherever you save them.
Mocked responses are explicitly labelled as demonstrations.

## Application screenshots

These approved screenshots show the actual local interface using synthetic data
and mocked responses. The questions, scores and feedback illustrate the workflow,
not live model quality.

| Set up relevant practice | Work through a question |
| --- | --- |
| ![Local setup with synthetic CV and job description and a mocked-service disclosure.](web/public/docs-assets/practice-setup.png) | ![Local question screen with a synthetic written answer and mocked question.](web/public/docs-assets/practice-question.png) |

| Review structured feedback | Revisit the session |
| --- | --- |
| ![Local feedback showing five synthetic scores and separate reliability information.](web/public/docs-assets/practice-feedback.png) | ![Local summary with an evaluated synthetic answer, JSON download and browser printing.](web/public/docs-assets/practice-summary.png) |

## Architecture and technology

The application separates the browser experience from Python AI services through
a same-origin server proxy. Next.js and FastAPI are independently deployable;
FastAPI does not own interview navigation or store recoverable sessions.

```mermaid
flowchart LR
    Browser[React interface and temporary session] --> Proxy[Next.js server proxy]
    Proxy --> API[FastAPI validation and orchestration]
    API --> Redis[Redis quotas and work leases]
    API --> Provider[Selected AI provider]
    Provider --> Validation[Output validation and grounding]
    Validation --> API
    API --> Proxy
    Proxy --> Browser
```

The proxy validates requests and attaches server-owned authentication and signed
visitor identity. FastAPI applies input validation, resource admission and request
deadlines before invoking services. Provider output passes schema and task-specific
checks before reaching the interface. Redis holds expiring resource-control records,
not CVs, answers or interview history.

| Area | Technology and responsibility |
| --- | --- |
| Frontend | Next.js 16 App Router, React 19, TypeScript and CSS; Zod runtime contracts. |
| Backend | Python 3.12, FastAPI, Pydantic and Uvicorn; question generation and evaluation services. |
| AI integration | Existing adapters for OpenRouter, Google Gemini, xAI Grok and Ollama; request-scoped provider selection. |
| Distributed controls | Upstash Redis REST API and atomic Lua scripts for quotas and concurrent-work leases. |
| Documentation | Reviewed Markdown, react-markdown, remark-gfm, Shiki and a generated local search index. |
| Hosting | Separate Vercel frontend and backend configurations; Redis is required for production admission. |
| Verification | pytest, Ruff, Node test runner, ESLint, TypeScript and Playwright; dependency audits in CI. |

## Engineering challenges and solutions

| Challenge | Implemented response |
| --- | --- |
| Unpredictable model output | Pydantic/Zod contracts, question-count checks, relevance assessment and evidence grounding reject or constrain invalid results. |
| Confusing weak answers with uncertain evaluation | Score-based performance remains separate from evaluator confidence; relevance checks consider the actual question, including hypothetical technical answers. |
| Shared limits across serverless instances | Atomic Redis admission coordinates visitor/global quotas and owned leases; renewal, expiry and transport-aware release handle interrupted work. |
| State consistency during retries and cancellation | One active browser operation, cancellation signals, preserved retry steps and question/answer matching prevent stale evaluations from being recorded. |
| Python and TypeScript contract drift | Cross-language tests and browser integration exercise the real proxy/FastAPI path with synthetic provider responses. |
| Publishing useful technical detail safely | An explicit manifest and matching content/asset hashes restrict the docs portal to reviewed material; internal operational evidence stays outside publication. |

The [engineering case studies](https://interviewiq-lemon.vercel.app/docs/engineering/history-and-skills)
explain these decisions, their trade-offs and associated verification.

## Testing, security, accessibility and performance

**Testing:** Python regressions cover evaluation, parsing, contracts and API
controls. Frontend and browser suites cover session transitions, exports, privacy,
documentation and integration. Automated provider calls use synthetic responses;
backend test fixtures block external networking. Real Redis and live-provider
verification are separate from mocked regression coverage.

**Security:** service credentials and signing keys remain server-side. The proxy
checks origins, destinations, payload sizes and schemas. The backend adds bearer
authentication, signed anonymous identities, input filtering, bounded work and
sanitised errors. Personal provider keys use request-scoped handling and are
excluded from serialised reports. These controls do not establish third-party
retention guarantees or make model output inherently trustworthy.

**Accessibility:** labelled controls, semantic progress/scores, status messages,
visible focus styles and reduced-motion CSS support the practice interface.
Documentation browser tests cover keyboard navigation, focus handling and
accessibility-tree behaviour. This is not a claim of full accessibility conformance.

**Performance:** one-question requests and shared deadlines bound generation work;
quotas and leases constrain resource use. The docs reader uses build/server-side
rendering and a compact search index, with output-size checks and regressions for
content and search preservation. These mechanisms are not production latency or
load-capacity benchmarks.

From the repository root, with dependencies installed:

```powershell
.venv/Scripts/python.exe scripts/check_dependency_manifests.py
.venv/Scripts/python.exe -m pip check
.venv/Scripts/python.exe -m ruff check .
.venv/Scripts/python.exe -m pytest
```

Inside `web/`, use `npm run lint`, `npm run typecheck`, `npm test` and
`npm run docs:check`. `npm run test:e2e` builds the frontend and runs Playwright;
install its Chromium browser with `npx playwright install chromium` first.
Set `PYTHON` to the absolute project Python executable if cross-language fixtures
cannot discover it.

## Technical documentation

The **[documentation portal](https://interviewiq-lemon.vercel.app/docs)** contains
the detailed guides and implementation references; start with the area relevant to you:

- [User guides](https://interviewiq-lemon.vercel.app/docs/guides): configuration, practice, feedback and exports.
- [System architecture](https://interviewiq-lemon.vercel.app/docs/architecture): boundaries, contracts and design trade-offs.
- [AI engineering](https://interviewiq-lemon.vercel.app/docs/ai): providers, generation, evaluation and grounding.
- [Security and reliability](https://interviewiq-lemon.vercel.app/docs/security): authentication, validation and data lifecycle.
- [Developer guides](https://interviewiq-lemon.vercel.app/docs/development): installation, environment and verification.
- [Engineering portfolio](https://interviewiq-lemon.vercel.app/docs/engineering): evaluation integrity, distributed admission, frontend migration and deployment recovery case studies.

## Local installation and setup

Use **Python 3.12**, **Node.js 24.x**, npm and Git. The commands below use
PowerShell; on macOS/Linux replace `.venv/Scripts/python.exe` with `.venv/bin/python`.

```powershell
git clone https://github.com/roomariz/interview-iq.git
cd interview-iq
python -m venv .venv
.venv/Scripts/python.exe -m pip install -r requirements-dev.txt
Copy-Item .env.example .env
Copy-Item web/.env.example web/.env.local
```

Before starting, configure those private files:

- Set the same random `BACKEND_API_SECRET` in both files, at least 32 bytes long.
- Set a different random `BACKEND_VISITOR_SIGNING_KEY` of at least 32 bytes in
  `web/.env.local`. For local memory quotas, leave that key unset in backend `.env`.
- Keep backend `APP_ENV=local`, `BACKEND_RATE_BACKEND=memory` and frontend
  `BACKEND_API_URL=http://127.0.0.1:8000` for this local setup.
- Select a supported provider/model and enter your personal key in the UI when
  practising. Never put provider keys in frontend environment files or prefix
  credentials with `NEXT_PUBLIC_`.

Start the backend from the root:

```powershell
$env:APP_ENV = "local"
.venv/Scripts/python.exe -m uvicorn api.index:app --host 127.0.0.1 --port 8000
```

In a second terminal:

```powershell
cd web
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Normal interview submissions may
invoke a real provider and incur charges; use the mocked tests for offline
verification. Hosted configuration has additional trusted-origin, session-key
opt-in and Redis requirements; see the developer guides before adapting this setup.

## Project status

InterviewIQ has an implemented Next.js/FastAPI practice workflow and the live
application linked above. It remains an evolving project: richer CV processing,
persistent session recovery and an answerable follow-up loop are not part of the
current experience. AI feedback quality depends on the selected model; improved
learning or hiring outcomes have not been established by the software tests.

The project repository is [roomariz/interview-iq](https://github.com/roomariz/interview-iq).
