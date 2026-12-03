# Manual UI verification

Use synthetic inputs and a mocked backend only. Do not enter provider credentials.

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
