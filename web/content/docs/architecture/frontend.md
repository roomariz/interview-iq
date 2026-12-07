## Browser and server responsibilities

Next.js hosts both the React interface and server route handlers. The browser owns temporary practice state through `useInterview`; it does not hold backend bearer or visitor-signing credentials. `InterviewApp` selects the welcome, setup, question, feedback, example or summary screen. Setup, Feedback and Summary are presentation components.

## State and request ownership

`initialSession` creates settings, answer history, topics, focus areas and adaptation history. `applyFeedback` appends a validated evaluation and derives focus hints from dimensions scoring at most four. `questionPayload` includes recent questions for the next generation request. `buildSummary` derives a recap from completed answers.

`useInterview` permits one active operation, associates it with an AbortController and offers retry closures. A returned evaluation must match the submitted question and trimmed answer. Reset clears session state and the personal key. State is not written to localStorage or sessionStorage.

## Same-origin proxy

The browser POSTs only to same-origin `/api/interview/{action}` handlers. The proxy validates origin, content type, action, bounded JSON and Zod schemas before forwarding. It issues or validates the opaque visitor token and attaches server authentication to the protected backend request. Provider keys use a private header where explicitly allowed.

## Documentation isolation

The `/docs` reader uses approved static Markdown and a generated local text index. Its search and theme controls are client components; article rendering and code highlighting occur on the server/build side. The server reader reuses catalogue validation/parsing within a render through React cache; CLI publication checks still load and validate fresh bytes. It does not import interview state or call the backend. The application's documentation link opens another tab to preserve an ongoing interview.

## Trade-offs and verification

Temporary React state simplifies the interview lifecycle but loses work on refresh. Separate TypeScript/Python contracts improve boundary validation while requiring parity tests. Browser regressions exercise retries, state loss and exports with mocks; they are not evidence of live model quality.

See [contracts](/docs/architecture/contracts), [request lifecycle](/docs/architecture/request-lifecycle) and [repository map](/docs/development/repository).

## Current workflow diagram

![Component ownership: InterviewApp delegates transitions and requests to useInterview; session helpers derive state and payloads; the server proxy owns protected FastAPI forwarding.](/docs-assets/component-ownership.svg)

Text equivalent: InterviewApp delegates transitions and requests to useInterview; session helpers derive state and payloads; the server proxy owns protected FastAPI forwarding.
