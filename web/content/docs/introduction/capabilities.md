## Current feature catalogue

The status below describes the active Next.js and FastAPI workflow. A helper module or historical mock-up alone does not establish an end-to-end feature.

| Capability | Status | Current behaviour |
| --- | --- | --- |
| Role, difficulty and persona | Implemented | Setup enums influence question requests |
| Response style and temperature | Implemented | Generation settings; no separate style-specific scoring thresholds |
| CV and job-description context | Partially implemented | Pasted text and keyword parsing; no file upload or rich CV editor |
| Adaptive question progression | Implemented | One question per browser request; context retains session length |
| Session length | Configuration-dependent | Free profile three; ordinary non-free profile five |
| Provider/model selection | Configuration-dependent | Existing server catalogue and session-key policy determine options |
| Five scores and feedback | Implemented | Validated output with grounding and confidence information |
| Follow-up probes | Partially implemented | Displayed reflection prompts; no separate answerable follow-up branch |
| Sample answers | Configuration-dependent | Available through an existing action; disabled in free mode |
| JSON exports | Implemented | Evaluation and complete-session downloads |
| Print / Save as PDF | Implemented | Browser print dialogue for the summary; browser controls PDF support |
| Generated PDF report service | Not supported in the active UI | Existing utility is not a routed PDF download endpoint |
| Persistent history/accounts | Planned | No recoverable interview store in the active workflow |
| Representative AI quality study | Not supported by current evidence | No calibrated employment-readiness claim |

## Interpretation and limitations

The application separates score-based performance from evaluator uncertainty. A high score can accompany limited assessment reliability. Mock responses are labelled as demonstrations and are not evidence of live model quality.

Technology overrides and missing-skill comparisons are useful context, not verified qualifications. The application cannot confirm CV truth, predict a hiring decision or guarantee that consecutive model outputs explore distinct topics.

No additional experimental end-user feature is advertised in this revision. Earlier design documents describe a broader roadmap; their completion marks should be read alongside this source-verified catalogue.

## Choose a task

Use [configuration](/docs/guides/configuration), [feedback interpretation](/docs/guides/evaluation-and-feedback) or [summaries and exports](/docs/guides/summaries-and-exports). See [architecture](/docs/architecture) for implementation boundaries.
