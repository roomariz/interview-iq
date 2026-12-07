## Recover without losing the current step

Keep the tab open when a request fails. The application displays a safe error and normally preserves the current answer and interview position. Use Retry after addressing the cause. Refresh is a reset, not a recovery action.

| Symptom | Likely boundary | What to do |
| --- | --- | --- |
| Submit disabled | Trimmed answer below 50 characters or rejected instruction-like text | Answer the question in 50–2,000 characters without system instructions |
| Input too large | Combined JSON byte limit or field limit | Shorten CV/JD text and remove unnecessary content |
| Provider options unavailable | Catalogue request failure | Select Reload provider options; confirm service configuration with the operator |
| Connection not authorised | Server authentication or hosted protection | Ask the operator; never paste server credentials into interview text |
| Please wait | Rate limit | Pause before retrying; repeated attempts consume resources |
| Service busy/unavailable | Admission, configuration or provider failure | Retry later; an operator may need to inspect private diagnostics |
| Request took too long | Aggregate deadline or upstream timeout | Retry once appropriate; no score is recorded for a failed evaluation |
| Example unavailable | Free-model profile | Continue with feedback; this is expected in free mode |
| Session disappeared | Refresh, closure, Restart or Exit | Start again; downloaded reports are the only user-held recap |

## Unexpected feedback

Check that the feedback refers to your actual question and answer. The browser rejects mismatched submissions. Low evaluator confidence means that the assessment needs caution; it is separate from the score-based verdict. A displayed follow-up is not an additional question awaiting an in-app answer.

## Safe support information

When reporting a problem, describe the screen, action, safe error text and whether the service is mocked. Use synthetic reproduction text. Do not share keys, cookies, headers, CVs, private answers or raw operational logs. Provider price, model availability and third-party retention are not verified by the application.

Review [configuration](/docs/guides/configuration), [feedback](/docs/guides/evaluation-and-feedback) and [privacy](/docs/security/privacy-and-data-lifecycle).
