## Work on the two applications

InterviewIQ uses a Next.js frontend in `web/` and a Python FastAPI backend at `api.index:app`. Use Python 3.12 and Node.js 24.x, matching the runtime manifests and CI. The applications run as separate local processes.

1. Follow [installation](/docs/development/installation) for pinned dependencies.
2. Read [environment boundaries](/docs/development/environment) before configuring local values.
3. Use the [repository map](/docs/development/repository) to find implementation owners.
4. Start the [frontend and backend](/docs/development/frontend-and-backend) only when needed.
5. Run [mocked tests](/docs/development/testing) before reviewing changes.

## Development safeguards

Automated verification uses synthetic data and mocked providers. Starting the ordinary backend does not make subsequent interview submissions offline: submissions can invoke the configured provider. Do not use real credentials, personal CVs or paid inference to test documentation.

Read applicable AGENTS.md files before editing. Source changes must preserve authentication, visitor identities, Redis controls, evaluation semantics and report privacy. Documentation uses plain Markdown and an explicit publication manifest, not runtime imports of arbitrary repository documents.

## What this guide does not authorise

Local verification is separate from deployment approval. Existing exact-source deployment plans do not cover a changed working tree. No hosted change, commit or push is part of this documentation revision. Read [operational recovery](/docs/operations/safeguards-and-recovery) and the [API reference](/docs/api) for the completed technical documentation.
