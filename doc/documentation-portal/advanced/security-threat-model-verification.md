# Security documentation and threat-model verification

7 December 2026, Europe/Berlin. Local working tree on `frontend-update`,
source base `1b4bde7dd1079cf4fd814312245eec39d48cfeec`. No commit/push/deployment.

## Reviewed boundaries and claims

Public security pages cover browser→proxy→FastAPI→Redis/provider boundaries; server
bearer and HMAC visitor authentication; 86,400-second source TTL; separate signing
key; origin/encoding/body/schema validation; trusted HTTPS backend policy; session-key
isolation; private logging and ephemeral state. They distinguish hosting protection.

| Threat | Source / associated verification | Residual risk explicitly retained |
| --- | --- | --- |
| Unauthorised access/forgery | api/security.py, shared/visitor_identity.py; identity/API/proxy tests | Credential theft; anonymous identity is not one human |
| Cross-origin/malformed input | web/lib/proxy.ts, shared/api_contracts.py; proxy/API tests | Same-origin compromise; differing language bounds |
| Prompt injection/invalid output | contracts, relevance/parsers/support; validation/feedback tests | Heuristic bypass and valid-looking false content |
| Resource exhaustion/concurrency | admission/rate/deadline; distributed/lease tests | Redis/provider failures and replacement anonymous identities |
| Sensitive data | private_logging, provider ContextVar, session helpers; privacy/key tests | Third-party/hosting retention and downloads |
| Configuration/deployment mistakes | origin/configuration/release guards; synthetic script tests | Stale source-bound plans and hosted drift |
| Dependency vulnerabilities | Exact existing pins and fresh npm audit | No-known-advisory result is not total security certification |

No exploit procedures, usable secrets, private IDs, raw receipts or full security
prompts were published. Public API examples cannot authenticate a real deployment.
Privacy text avoids complete deletion/zero retention/compliance claims.

## Verification

Source claims reviewed against actual runtime and tests, not only older prose.
Current focused backend/API/admission/feedback cohort: 116 passed, two known dependency
deprecation warnings. Frontend units: 44 passed. Fresh registry npm audit: zero known
advisories; initial sandbox DNS failure retained. No dependency changes in this task.
Publication validators plus built-output checks before their size assertion exclude
private canary/audit material. An independent closing scan records public-safe output.
No penetration test, hosted control verification or live provider claim is made.
