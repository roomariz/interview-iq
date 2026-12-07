## Prepare the interview

Open the application and choose Start Setup. Have a target role in mind. Use a configured demonstration service or a supported provider account according to the host's available options. Documentation itself requires no key.

1. Choose Backend Engineer, Frontend Engineer, Full Stack Engineer or Data Engineer.
2. Select Easy, Medium or Hard difficulty and Friendly, Neutral or Strict persona.
3. Choose Concise or Detailed response style. These settings are passed to question generation; they do not establish different deterministic scoring thresholds.
4. Optionally add CV and job-description text.
5. Select an available AI provider and its associated model. Where offered, enter your own key in the password field.
6. Expand Advanced configuration to adjust temperature from 0 to 1 or override the detected technology stack.
7. Select Start Interview. Context preparation precedes the first question.

## Provider and key behaviour

The catalogue exposes existing Google Gemini, OpenRouter, Ollama Cloud and xAI Grok integrations where server policy permits. Displayed models come from configuration; a listing does not verify current availability, price or free eligibility. Personal usage can be billed to your provider account.

Restricted demonstration/free-model services may expose only their configured service and reject personal keys. Hosted personal-key use needs explicit server opt-in and trusted backend configuration. Changing provider clears the previous key. Restart, Exit or refresh clears it; keys are excluded from report payloads.

## Expected result and recovery

The context response supplies session length and detected context. Free-profile sessions have three questions; ordinary non-free profiles have five. Each browser question request asks for one question.

If the catalogue fails, use Reload provider options. If startup fails, inspect the displayed error and Retry. Do not repeatedly submit when a rate limit asks you to wait. Review [context limits](/docs/guides/cv-and-job-description) and [troubleshooting](/docs/guides/troubleshooting).

## Synthetic application walkthrough

![Actual local setup with synthetic CV and job description; configured mocked service and demonstration disclosure.](/docs-assets/practice-setup.png)

Captured from the real local interface with mocked responses and synthetic inputs. This demonstrates the screen, not live model quality.
