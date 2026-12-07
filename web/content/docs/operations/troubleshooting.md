## Diagnose the boundary first

| Observation | Supported interpretation | Safe next check |
| --- | --- | --- |
| Health is 200, interview fails | Liveness does not test authentication/Redis/provider readiness | Inspect sanitised category and configuration metadata |
| Catalogue fails with 401 | Application bearer or visitor identity can be rejected independently | Use authorised private verification; never paste credentials into public diagnostics |
| Hosted protection page/redirect | Edge boundary may reject before application | Verify protection separately from backend bearer |
| 422 for a valid-looking JSON object | Schema/default/selection/count policy may differ | Compare exact browser and backend contracts |
| 429 after a timeout | Admitted quota remains consumed or tracked work still holds a lease | Respect retry policy; review lifecycle evidence without releasing unknown owners |
| 503 rate service | Redis failed or returned invalid control data | Fail closed; do not switch production to memory |
| Provider/invalid-response 502 | No contract-valid result was accepted | Use bounded retry only where appropriate; do not manufacture scores |
| New setting not reflected by old deployment | Deployed environment snapshot can predate the change | Compare timestamps/receipts under authorised read-only inspection |
| Docs build fails allowlist/hash/link | Changed or unsafe content is not approved | Review source and bytes, then update approval deliberately |

## Local investigation

Use synthetic requests and network-isolated tests first. Confirm the exact source
revision, process, environment category, command and sanitised status. An occupied
test port should stop setup; do not kill an unrelated process to force acceptance.
Retain failed attempts and cleanup outcomes rather than overwriting evidence.

Do not disclose CV/answers, provider headers, cookies, secret values or raw release
receipts in support material. A configuration value's presence in one server does
not prove a corresponding deployed service uses it.

## When to stop

Stop on mismatched source, unrecognised deployment identity, missing protection,
uncertain launch receipt or missing approved secret material. Do not deploy again,
rotate credentials or alter Production merely to test a theory. A new approved
proposal is necessary for those external actions.

These procedures explain existing implementation boundaries. They do not claim
that a live incident, present hosted service or new documentation release has been
verified. See [external gates](/docs/testing/evidence-and-gaps) for prerequisites.
