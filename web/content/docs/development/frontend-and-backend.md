## Start two local processes

Complete installation and private local configuration first. Ordinary application submissions can call a real provider. For offline verification use the mocked testing workflow instead of submitting through a normal backend.

From the repository root:

```bash
.venv/Scripts/python.exe -m uvicorn api.index:app --host 127.0.0.1 --port 8000
```

In a separate terminal:

```bash
cd web
npm run dev
```

The browser uses same-origin Next.js handlers; it does not call FastAPI directly. The server proxy forwards bounded, validated requests to the configured backend. Do not move service secrets into client components to make local requests succeed.

## Extend at the right boundary

Presentation belongs in components, session transitions in the browser state owner, HTTP shape in both contract definitions and provider orchestration in Python services. Adding a provider or changing scoring is outside documentation work and requires its own requirements and tests.

## Common startup issues

Check runtime versions, occupied ports and private configuration without printing values. Missing proxy authentication or a mismatched origin produces a safe service error. A local memory-quota configuration differs from signed hosted Redis admission. A returned health status confirms the process, not the complete interview workflow.

Use [testing](/docs/development/testing) to exercise the real proxy/FastAPI path with mocked services. Its fixture owns and shuts down its test servers; do not point that harness at a hosted service.
