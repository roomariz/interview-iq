## Provider architecture

InterviewIQ keeps provider transport behind `get_openrouter_client` and `call_llm`.
The factory name is historical: it also selects direct Google, xAI and Ollama.
Services request task-labelled text, then validate the result locally. They do not
trust a provider's promise of JSON as proof of the application contract.

![Provider flow: Request-local selection or service configuration chooses an existing adapter; task-labelled calls return text to local parsers and validators.](/docs-assets/provider-adapters.svg)

Text equivalent: configuration or request-local selection chooses a client;
question/evaluation services invoke it; structured parsers guard the service result.

| Integration | Transport in current source | Structured output and limitations |
| --- | --- | --- |
| OpenRouter (`open-router`) | OpenAI-compatible SDK Responses interface | Local question/evaluation parsers remain authoritative; routed model capability varies |
| Google (`google`) | Compatible Chat Completions adapter | Question tasks request strict JSON schema; evidence/scoring request JSON objects; completion must finish with `stop` |
| xAI (`grok`) | Compatible Responses interface | `store=false` is requested; this is not a guarantee of provider-wide zero retention |
| Ollama (`ollama`) | `OllamaCloudClient`, validated cloud host | Separate chat adapter; local JSON validation, no cloud format/schema constraint; optional OpenRouter fallback |

The SDK dependency does not mean a separate direct OpenAI integration exists.
Model strings, context windows, availability, cost and schema enforcement are not
interchangeable capabilities. The catalogue reports configured models, not a live
capability discovery or a guarantee of free availability.

## Selection and configuration

`model_options` derives options from existing settings. `use_provider_selection`
checks the selected provider/model pair and a printable session key, installs a
`Selection` in a `ContextVar`, and resets it in `finally`. The key is excluded from
the dataclass representation. The browser sends the key in a private header;
the proxy and backend independently enforce their opt-in policies.

Pinned mock and bounded free-model overlays disable custom selection. Ordinary
hosted personal-key mode needs explicit backend opt-in and trusted HTTPS proxy
configuration. Local/test selection and hosted selection have different gates.
See [identity boundaries](/docs/security/authentication-and-identities).

Profiles classify configured free model names and `:free` suffixes. The free
profile specifies three session questions and one generation retry; the ordinary
profile specifies five and two. The UI requests one question per step. Profile
labels describe source behaviour, not vendor pricing verification.

## Retry and fallback boundaries

Request-local selection pins one model and suppresses cross-model fallback.
Without it, `call_llm` may use task-specific free-model chains. The current general
and question chains contain an ordinary priced model identifier as well as free
identifiers. Therefore a free initial model alone is not a zero-spend guarantee.
Pinned hosted free-model artefacts impose additional restrictions; do not infer
their guarantees for an unrestricted local configuration.

Ollama fallback is disabled by default and requires its explicit flag and an
OpenRouter service key. It is suppressed for request-local selection. Question
generation uses its own retry loop and validated template fallback paths. A separate
provider-dispatch helper also exists, but the current session retry path calls
`call_llm` directly; do not infer that every dispatch helper executes for each step.
See [generation](/docs/ai/contextual-and-adaptive-questions).

The common client allows up to three attempts per model, four candidate models
by default and a 12-second elapsed scheduling budget. This is checked between
attempts; a running transport can outlast that budget. Per-call timeout uses the
remaining aggregate request deadline. SDK automatic retries are disabled.
Permanent authentication/payment/input errors and transient failures are treated
differently; cancellation/deadline checks bound further work.

## Failure and verification

Empty/HTML output, malformed JSON, schema errors, unavailable routes and timeouts
can fail a call. Safe API errors hide raw provider messages. Output metadata records
task/provider/model/attempt, not prompt or key content. More calls increase latency
and possible provider cost; there is no universal one-call evaluation assumption.

Implementation: `config/provider_selection.py`, `config/model_profiles.py`,
`interview_app_backend/llm/client.py`, `google_chat.py`, `ollama_client.py` and
`fallback_dispatch.py`. Associated tests: `test_provider_selection.py`,
`test_google_provider.py`, `test_ollama_provider.py`, `test_mocked_openrouter_call.py`.
These establish mocked dispatch and contract behaviour, not live model quality.
