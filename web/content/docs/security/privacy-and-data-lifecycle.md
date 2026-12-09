## Where your information goes

Use only information you are authorised to process. Remove contact details, private customer information and employer secrets before pasting context or answers. Synthetic examples are sufficient to learn the interface.

| Boundary | Data and lifecycle |
| --- | --- |
| Interview tab | Settings, CV/JD text, answers, feedback and personal key in temporary React state |
| Next.js server | Bounded request forwarding with backend credentials retained server-side |
| FastAPI service | Request processing and request-scoped provider selection |
| Redis | Expiring quota/lease control records, not a recoverable interview history |
| Selected provider | Submitted content required for generation/evaluation; external retention policy not audited here |
| Downloaded report | User-held JSON containing answers/feedback; persists wherever you save it |

## Clear or retain a session

1. Download only the report you need and store it privately.
2. Select Restart or Exit to clear the in-app session and personal key.
3. Close the tab when finished. Refresh also loses temporary interview state.
4. Delete downloaded files separately if you no longer need them.

Clearing browser state does not revoke a request already sent to a provider. The project does not establish provider retention guarantees. The anonymous signed HttpOnly cookie is for resource controls and cannot restore answers.

## Documentation storage

The reader stores an optional theme preference, not interview content. Search uses the approved public text index and transient query state. Reading docs needs no API key. A browser can send an existing same-origin cookie with page navigation, but the documentation reader does not consume it or mint an interview identity.

## Sharing and support

Reports may include the complete question and answer. Redact them before sharing. Never send provider keys, cookies, headers or raw operator diagnostics in a support request. Mock-mode notices identify simulated outputs; they do not make real personal input safe to disclose.

See [exports](/docs/guides/summaries-and-exports) and [security overview](/docs/security).

## Processing and retention boundaries

The context action uses local heuristics. Subsequent generation/evaluation requests
can transmit CV/JD context, question, answer and derived evidence to the selected
provider as needed by each task. Ordinary evaluation can issue multiple calls;
free mode omits reference/similarity work. No durable application interview database
is implemented. Redis stores expiring control records rather than answer history.

Private application logging removes payload arguments and tracebacks, retains
reviewed event categories and numeric diagnostics, and redacts Uvicorn request
details. This does not establish zero logging across deployment infrastructure,
provider systems, developer tools, user downloads or manually retained evidence.

Reset clears tab-owned interview state and personal key, and invalidates pending
results. It does not erase server/provider work already submitted or delete
downloaded reports. The signed anonymous cookie can outlive an in-app reset and
has no answer-recovery function. No verified complete deletion, regulatory
compliance or provider-wide zero-retention guarantee is claimed.

Sources: `web/lib/use-interview.ts`, `web/lib/session.ts`,
`config/provider_selection.py`, `api/admission.py` and
`interview_app_backend/utils/private_logging.py`. Privacy/key/logging regressions
verify local handling under synthetic fixtures, not third-party retention policy.
