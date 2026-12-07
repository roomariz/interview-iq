## Add relevant context

Context helps generation focus on experience and role requirements. It is optional. The current interface accepts pasted text, not PDF or document uploads. Use synthetic material while learning the workflow.

1. In setup, paste a concise experience summary into CV content.
2. Paste the target responsibilities and technologies into Job description.
3. Remove names, contact details, account identifiers and confidential project information.
4. Review the technology choices in Advanced configuration; override detected choices if needed.
5. Start the interview and check that the question concerns the intended role.

```text
CV: Synthetic backend engineer with Python, FastAPI and SQL experience.
Job description: Synthetic API role requiring Python, Redis and testing.
```

## What processing does

Each input is capped at 20,000 characters, while the proxy also enforces a combined request byte limit. Non-ASCII text can reach a byte limit sooner. Short focused summaries are more useful than filling both fields to their maximum.

The backend infers technologies and competencies, parses recognised CV/JD keywords and compares skill sets. A missing keyword may produce a gap-targeting hint. This is not semantic verification of expertise, a complete CV parser or an employment-suitability assessment. Experience extraction and skill detection are heuristic.

Question generation receives context and gap information. The evaluation action receives the actual question and answer with provider selection, rather than a full CV/JD evaluation envelope. Do not assume feedback independently checks your entire CV.

## Limits and troubleshooting

If a skill is missing, use explicit technology names and inspect overrides. If an input-size error appears, shorten both fields; a character cap is not a promise that the combined HTTP body fits. Provider processing may include submitted context. Refresh clears tab state, but it cannot revoke text already sent to a provider.

Continue with [questions](/docs/guides/questions) or [privacy](/docs/security/privacy-and-data-lifecycle).

## Synthetic context example in the interface

![Actual local setup with synthetic CV and job description; configured mocked service and demonstration disclosure.](/docs-assets/practice-setup.png)

Actual local setup with synthetic text and a disclosed mocked service.
