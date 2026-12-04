# InterviewIQ user manual

Public Production release is prepared but not yet approved. See the
[readiness report](production-readiness-report.md) for access and provider costs.

Local CI regression checks use synthetic data and leave the hosted Preview unchanged.
Recovery-fixture cleanup handles hidden files on Windows and Linux; application
behaviour and hosted deployments are unchanged by this test-only correction.

Protected Preview access and the latest deployment verification are recorded in
[frontend recovery results](frontend-bypass-recovery.md). Provider availability
checks do not establish that a real provider key can perform inference.

If the hosted service fails verification, operators can recheck the existing
backend Preview without deploying again. An authentication failure does not
establish a problem with your personal provider key; deployment credentials
are checked separately before provider access.
Deployment configuration updates take effect on new deployments. Operators
must verify the deployed version before asking users to re-enter provider keys.

Open the Next.js application and select Start Setup. Choose the role,
difficulty, interviewer persona and response style. Optionally paste CV and
job-description text. Start Interview generates one adaptive question at a time.

Enter an answer of 50 to 2,000 characters. Submit Answer opens feedback with
scores, strengths, improvements, reasoning, reliability and a follow-up probe.
Sample answers are unavailable in free mode. Download Evaluation JSON saves the
current evaluation. Next Question continues without resetting the session length.

End & View Summary shows completed answers, average scores, focus areas and the
latest recap. Download Session JSON saves that report. Exit Session or refreshing
clears the in-memory interview. CV and answer content is not saved in browser
local storage. The signed visitor cookie is HttpOnly and contains no interview data.

The protected mock demonstration uses synthetic questions and illustrative scores.
It does not establish live model quality. Failed requests show a safe error and
an explicit retry action. Retrying a question preserves the current step.

Back to Setup preserves your selected settings and pasted context. Restart clears
them and starts a fresh setup. A retry preserves the current interview step.

The [acceptance record](frontend-cleanup-acceptance.md) documents verification of
confidence, verdicts, retries and cancellation with synthetic interview data.

## Choose a provider and use your own key

In Setup, choose AI provider, then one of its listed AI models. Enter your
own API key in the password field. Google Gemini, OpenRouter, Ollama Cloud and
xAI Grok use only the integrations/models already configured in this application.
Changing provider updates its model list and clears the old key. Your choice
applies to question generation, answer evaluation and available sample answers.
The selected model is retained on retry; there is no automatic provider switch.
Usage is charged by your selected provider to your account.

The application keeps the key only in this tab's temporary state and on the server
while handling requests. It is not saved to browser storage, reports or server
configuration. Restart, Exit or refresh clears it; Back to Setup preserves it.
The Configured service option uses the existing backend configuration where available.
Hosted personal-key services require a provider choice and your own key.
If the hosted welcome page displays a JSON endpoint error, ask the operator to
check the frontend Vercel project's `web` root and Next.js framework. A successful
build alone does not establish that the frontend interface was deployed.
Protected hosted demonstrations keep their configured provider and do not accept
personal keys. Reload provider options if the list could not be loaded.

The mock demonstration badge/banner and illustrative-data notices appear only when the backend reports mocked responses. Real-provider sessions and their JSON downloads omit those notices.
