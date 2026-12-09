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

## Documentation portal

Documentation in the application header opens `/docs` in a new tab, preserving
the interview in its original tab. The portal offers reviewed guides, local
search and Light/Dark/System themes without an interview or provider key.
Launch InterviewIQ returns to `/`; it cannot restore a session after refresh.
Planned categories have no links until their content passes publication review.

The expanded task guides are canonical in [web/content/docs/guides/index.md](../web/content/docs/guides/index.md).
The summary offers browser Print / Save as PDF in addition to JSON downloads;
this is not a dedicated generated PDF-report endpoint. See the
[capability catalogue](../web/content/docs/introduction/capabilities.md).

Advanced AI, scoring, API, security, testing and operations references are available
in the local portal. Synthetic API examples are inert; no live playground exists.
The advanced candidate remains unreleased and its performance acceptance gates
must be read separately from page approval.

Local performance remediation is accepted for all 65 reviewed pages. Sidebar
categories reveal their links when opened; without JavaScript, category hubs
still lead to every published guide. Search initially shows page descriptions,
then original contextual excerpts as visible results load. See the
[local acceptance record](documentation-portal/performance/documentation-phase-5a-acceptance-report.md).
Hosted release and manual accessibility checks remain separate.

The local engineering portfolio adds history/skills, qualified contributions,
four consolidated case studies and intended applications. Resources add roadmap,
glossary and references. All 75 planned routes now have reviewed content; local
eligibility does not mean hosted release. Start at `/docs/engineering` and follow
its reviewed directory or search for a case-study heading.


## Final release verification — 7 December 2026

All75documentation routes are reviewed locally. Search, directories and source information
are available without interview requests. Short-height/zoomed readers can scroll the header
away to reach the article. Hosted release and assistive-technology review remain separate;
see [local verification](documentation-portal/release-readiness/acceptance-report.md).


## Release gate preparation — 7 December 2026

All75documentation pages remain reviewed locally; Production release and indexing changes
are pending approval. This preparation changes release verification only. See the
[approval package](documentation-portal/release-preparation/approval-package.md).

## Release-candidate verification — 7 December 2026

The approved local indexing policy allows the root and all75 approved documentation routes only
in Production; Preview/development remain noindex. No hosted change has been made.
Accessibility acceptance now uses comprehensive browser/keyboard evidence; audible/braille tests
are recommended future work. See [current acceptance](documentation-portal/release-candidate/acceptance-report.md).

The staged hosted source-verification failure remains blocked. [Investigation and diagnostic proposal](documentation-portal/release-readiness/source-before-investigation.md) do not change app behaviour or authorise a release.

Local root-configuration investigation did not reproduce the hosted transformation; release remains blocked. [Evidence and checkpoint](../.verification-local/release-candidate/root-config-investigation/checkpoint.md). The authorised [hosted observation](../.verification-local/release-candidate/root-fingerprint-observation/checkpoint.md) obtained an unmatched fingerprint; it does not authorise release.

A [sealed prebuilt release assessment](documentation-portal/release-readiness/sealed-prebuilt-assessment.md) recommends separate local packaging and genuine staged-runtime checks. It is a proposal; the app and release status are unchanged. The [Production release](../.verification-local/release-candidate/final-production-release/checkpoint.md) is complete:exact approved prebuilt candidate promoted,public search/security/private-route/live smoke pass,previous frontend remainsREADY/rollback-eligible,backend unchanged. Prior request overrun accepted as a testing-procedure deviation;no rebuild/redeploy/source change or liveAI.
