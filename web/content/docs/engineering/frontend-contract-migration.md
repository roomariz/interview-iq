## Overview and initial architecture

InterviewIQ originally used Streamlit for the interface and session ownership. An authenticated FastAPI service was introduced before the frontend replacement. The migration objective was independently deployable Next.js and Python roots while preserving evaluation, provider, report and security contracts.

[Commit a6447e1](https://github.com/roomariz/interview-iq/commit/a6447e1bcfd8b69d286c4fb4ecc9af4c5b4bbfc3) introduced the Next.js frontend and adaptive request corrections. [Commit 9ee6810](https://github.com/roomariz/interview-iq/commit/9ee68105f50946dd2926706eb6a574280e02d288) removed the retired frontend. Earlier Streamlit diagrams describe historical architecture, not a second supported runtime.

## Requirements, constraints and alternatives

Preserve one-question progression, scoring and confidence distinctions, provider selection, ephemeral interview data and backend resource controls. Do not retain a compatibility frontend or put backend service secrets into browser code.

Retrospective analysis: retaining Streamlit would reduce migration effort but would not meet the selected frontend architecture. Moving evaluation into Next.js would duplicate Python services and broaden regression scope. The implemented separation retains FastAPI and moves presentation/session transitions into React. These are analysed trade-offs; no measured migration cost or speed benefit is claimed.

## Selected architecture and implementation

The browser owns temporary React state through `useInterview` and pure session helpers. A same-origin Next.js route validates each action, forwards authenticated requests and validates responses. FastAPI remains the sole backend. Cancellation, response matching and a preserved retry step prevent stale work from advancing a different question.

Refresh loses the interview. There is no recoverable cross-session history, answerable follow-up loop or dedicated generated PDF-report route. JSON export and browser printing are supported. Preservation of existing behaviour must be assessed against the actual routed application, not every original mock-up requirement. See [frontend ownership](/docs/architecture/frontend) and [capability status](/docs/introduction/capabilities).

## Companion case study: cross-language contracts

Python Pydantic and TypeScript Zod independently express requests and responses. `RequestModel` forbids extra request fields and adds recursive input checks; Zod request objects are strict and the proxy applies `safeInput`. Bounds, enums and exact question counts guard both HTTP and generated output. `validate_question_response` rejects malformed or wrong-count bundles before they enter the session.

This is deliberate duplication, not generated equivalence. Python supplies defaults for several question settings that Zod requires. Response metadata is more permissive than strict requests. Trimming, defaults, coercion and extra-field policies must be checked per field. Contract versioning and stable error envelopes support compatibility, but a version header alone cannot prove schema equivalence.

The bridge in `tests/api_contract_bridge.py` supplies actual Python responses to `web/tests/backend-contract.test.ts`; browser integration also exercises the real FastAPI fixture through the proxy. This catches boundary mismatches that separate mocked frontend/backend tests could miss. Read the [contract comparison](/docs/api/types-and-validation) and [architecture contracts](/docs/architecture/contracts) for field-level detail.

## Engineering challenges and verification

The migration had to preserve adaptive progress without accepting numbered semantic duplicates as evidence of diversity. Count/progression tests establish state transitions, not question quality. Fixture lifecycle work also had to stop owned processes without terminating unrelated services. Historical CI corrections address Windows file URLs and Linux hidden-file cleanup separately from application behaviour.

`web/tests/session.test.ts`, `proxy.test.ts`, `backend-contract.test.ts` and `web/e2e/fastapi.spec.ts` cover derived state, privacy, error propagation and real boundary scenarios with synthetic providers. Historical cleanup acceptance recorded 574 Python passes, 30 skips and three deselections; this is a dated cleanup cohort, not a fresh total or proof that removing tests improved quality.

## Results, limitations and capabilities

The current source has one Next.js frontend and one FastAPI backend. Retired UI dependencies were removed while the Python evaluation services remain. No migration throughput, user satisfaction or maintenance-cost improvement was measured. Hosted release status and fresh Linux CI remain separate gates.

The work demonstrates architectural migration, TypeScript/React state design, Python API engineering and cross-language regression protection. Supporting symbols are `useInterview`, `proxyInterview`, `RequestModel`, `QuestionRequest` and `validate_question_response`. [Contribution evidence](/docs/engineering/contributions) describes what Git metadata can establish.
