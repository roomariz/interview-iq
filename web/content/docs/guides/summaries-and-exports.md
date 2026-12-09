## Keep a session recap

After at least one evaluated answer, select End & View Summary or complete the final question. The summary includes completed-answer count, elapsed minutes, mean rubric scores, strengths, improvement areas, current focus and the latest-question recap.

1. Review the question-by-question details and any reduced-confidence notice.
2. Select Download Session JSON to save the complete recap and evaluated answers.
3. From an individual feedback screen, use Download Evaluation JSON for that one result.
4. Use Print / Save as PDF on the summary to open the browser print dialogue.
5. Choose Start New Session only after saving anything you need.

## How totals are calculated

The summary averages each score dimension over completed answers, rounds those averages to one decimal place, then averages them for the headline percentage. The percentage is a rubric presentation, not a probability of employment success. It labels an overall value below 7 as Needs Improvement and 7 or above as Good.

Only evaluated answers count. An unanswered current question does not become a completed result. Reduced trust or low overall evaluation confidence is reported separately. Strengths and improvements are deduplicated and limited for readability; the exported answer records retain detail.

## Export boundaries

JSON files can contain your question, answer and feedback. Keep them private and remove personal information before sharing. API keys are not included. Mock sessions include an illustrative-data notice; real-provider session metadata omits that mock notice.

Browser printing can produce a PDF if the browser/platform supports it. This is different from a generated PDF report endpoint: the active API has no dedicated PDF download action. Formatting, pagination and destination are browser-controlled.

## Troubleshooting

If a download is blocked, check browser download permissions. If printing is unavailable, save JSON. The app does not upload reports into a history store; losing a tab cannot be repaired using the visitor cookie. See [privacy](/docs/security/privacy-and-data-lifecycle) and [troubleshooting](/docs/guides/troubleshooting).

## Synthetic application walkthrough

![Actual local summary for one synthetic evaluated answer, with JSON download and browser Print / Save as PDF actions.](/docs-assets/practice-summary.png)

Captured from the real local interface with mocked responses and synthetic inputs. This demonstrates the screen, not live model quality.
