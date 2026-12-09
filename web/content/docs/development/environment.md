## Separate public and private configuration

Use the reviewed example files for variable names and create private local configuration separately. Never copy real environment files into documentation, screenshots or reports. The browser does not need backend bearer or visitor-signing values.

| Scope | Configuration responsibility |
| --- | --- |
| Frontend server | Backend URL, service authentication, visitor signing and protected-host bypass |
| Backend | Service authentication, Redis admission, provider settings and runtime mode |
| Personal session | Supported provider/model selection and temporary private key header |
| Documentation reader | Approved content and theme preference; no provider credentials |

## Local versus hosted

The proxy allows loopback HTTP for local use. Remote services require trusted HTTPS origin handling; hosted personal-key forwarding requires explicit opt-in. Restricted mock/free overlays reject personal keys. Frontend and backend policies must agree; changing only the UI is insufficient.

Use separate random authentication/signing keys of at least 32 bytes and match corresponding values across both services where signing is enabled. Never use NEXT_PUBLIC_ names for credentials. Signed anonymous backend checks require Redis. For the documented local memory-quota setup, leave backend visitor signing unset while retaining the proxy signing key; this is a local exception, not a production substitute.

## Validate safely

`backendConfig` rejects malformed destinations, missing secrets and invalid remote bypass configuration. Production requires distributed Redis controls. A healthy application process does not prove readiness of those dependencies.

Do not print configuration or provider headers while diagnosing. Run [mocked verification](/docs/development/testing) without live keys, and consult [security boundaries](/docs/security) before proposing a hosted configuration change.
