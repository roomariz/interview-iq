## Trust boundaries

The browser is untrusted. It submits to the same-origin Next.js application proxy;
the proxy supplies service authentication and a signed anonymous visitor token to
FastAPI. The protected backend validates both before admitted work. Redis and AI
providers are additional service boundaries, not browser-accessible dependencies.

![Trust boundaries: Untrusted browser reaches the same-origin proxy; server credentials and signed visitor identity cross to protected FastAPI, which coordinates Redis admission and external provider calls.](/docs-assets/trust-boundaries.svg)

Text equivalent: browser → origin/JSON validation at proxy → service bearer and
signed visitor checks at FastAPI → Redis admission → provider boundary. Hosting
edge protection surrounds services only where separately configured and verified.

## Service and visitor authentication

`InterviewSecurity.handle` compares the supplied service bearer with the configured
secret using a constant-time comparison. Production requires a secret of at least
32 encoded bytes, a separate signing key and Redis. No application user account or
unique-human verification is established by this bearer.

`issueVisitor` creates a versioned timestamp, random nonce and HMAC-SHA256 signature.
The backend validates format, signature and age, then derives a keyed quota identity.
The source TTL is 86,400 seconds; future timestamps and tokens at the expiry boundary
are rejected. This is anonymous session integrity, not proof of one person per token.

The proxy replaces an invalid/expired token. Its route sets an HttpOnly, SameSite
Strict cookie at `/`, Secure on HTTPS, with the visitor TTL as max age. Re-setting
the cookie does not change the embedded timestamp of an otherwise valid token.
Signatures prevent arbitrary forgery without the key, but fresh identities can
still be issued. Global limits remain necessary.

## Credential isolation

Backend bearer/signing/bypass credentials stay server-side. Personal provider keys
remain temporary application state and private request headers, bound to one backend
request through `ContextVar`. They must not be put into examples, URLs, storage or
logs. A deployment-protection bypass is a separate hosting credential; it does not
replace application bearer or visitor validation.

Hosted personal-key selection requires opt-in and trusted HTTPS backend pinning.
Pinned mock/free overlays reject custom selection. `backendConfig` rejects URL
credentials, query/fragment/path surprises and remote origins outside its approved
policy. Redirect following is disabled for forwarding.

## Threat model and residual risk

| Threat / affected boundary | Mitigation and associated verification | Residual risk |
| --- | --- | --- |
| Unauthorised backend request | Bearer rejection before Redis; interview API/auth tests | Stolen server credentials require operational response |
| Forged visitor | HMAC, age validation, separate key; identity/proxy tests | Anonymous token replacement is not human uniqueness |
| Cross-origin browser submission | Exact Origin and fetch-site policy; proxy tests | Same-origin compromise remains a threat |
| Credential disclosure | Server-only forwarding, private logs, no-store; key/privacy regressions | Provider/hosting retention and operator handling extend beyond local code |
| Configuration drift | Trusted-origin validation and source-bound release checks | Source defaults do not prove current hosted settings |

These are implementation mitigations, not a penetration-test certification.
Source: `web/lib/proxy.ts`, `web/lib/visitor.ts`, browser route handler,
`api/security.py`, `api/configuration.py` and `shared/visitor_identity.py`.
See [resource threats](/docs/security/resource-protection) and
[validation threats](/docs/security/validation-and-origins).
