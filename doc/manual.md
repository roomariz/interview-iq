# InterviewIQ user manual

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
