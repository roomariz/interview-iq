## Generate the next practice step

Complete setup first. Start Interview prepares context and then requests one question. The question screen shows the session position, question text and provider/model information. Read the actual question before composing your answer.

1. Check the displayed role and question position.
2. Answer the requested substance, rather than forcing every response into a historical story.
3. Submit the answer and review feedback.
4. Select Next Question to generate the next base question, or View Session Summary at the end.

## How adaptation works

The browser retains the overall session length from context while requesting one question at each step. Question payloads include settings, recent answered questions, topic hints, competencies and gap analysis. Low feedback scores update focus areas; repeated focus can change the next question type.

The backend validates the returned count and question schema. Duplicate and quality controls exist, but tests with numbered mock scenarios demonstrate progression only. They do not prove semantic diversity or live provider quality. The workflow does not promise a fixed percentage allocation of question categories across a short session.

## Interview types and difficulty

The setup has no separate interview-type dropdown. Automatic resolution uses detected competencies and context to choose technical, behavioural or system-design prompts; context can also resolve a follow-up label. Repeated low-score focus can adjust the next type. A follow-up label does not create a separately answerable follow-up branch. Easy, Medium and Hard affect the generation request, not the deterministic verdict thresholds.

## Retry and cancellation

A failed first-question retry reuses validated context rather than repeating setup. A later question retry retains its current index. Cancel stops the browser operation; server work can continue until cancellation propagates or the aggregate deadline expires. Avoid starting repeated requests to compensate for a slow response.

If the model returns invalid data, the application may show an error instead of inventing a question. Your current answer and step are preserved during ordinary failures. Back to Setup changes configuration; Restart clears the session. See the [complete workflow](/docs/guides/interview-workflow).

## Current workflow diagram

![Question workflow: Role, CV/JD and recent-question hints form prompt context; an existing provider returns output; schema, count and quality controls precede the response.](/docs-assets/question-workflow.svg)

Text equivalent: Role, CV/JD and recent-question hints form prompt context; an existing provider returns output; schema, count and quality controls precede the response.

## Synthetic application walkthrough

![Actual local question screen with a synthetic answer; mocked scenario one, not a live generated question.](/docs-assets/practice-question.png)

Captured from the real local interface with mocked responses and synthetic inputs. This demonstrates the screen, not live model quality.
