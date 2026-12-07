## Validation is layered

The browser proxy checks the action allowlist, exact request Origin against its
computed request origin, cross-site fetch marker and JSON content type. It streams
at most 65,536 request bytes, parses JSON, applies Zod and recursively checks input.
It does not rely on browser form validation as the service boundary.

FastAPI checks service authentication first, then signed visitor identity, ingress
rate, encoding and bounded body. Its body cap is 131,072 bytes including chunked
requests. Signed-visitor requests receive Pydantic validation before admission;
the route validates again through normal FastAPI handling. The backend does not
implement the proxy's exact browser-Origin rule or an unrestricted CORS API.

## Inputs and outputs

`RequestModel` forbids unknown request fields and uses strict types with stripped,
bounded strings. Known instruction markers, null bytes, nesting beyond eight and
collections beyond forty are rejected recursively. Field-specific collection and
text bounds are often stricter. Zod and Pydantic differ in defaults and output
strictness: see [contract comparison](/docs/api/types-and-validation).

Provider output passes through parsers, schema checks, question count/quality and
evaluation support checks. The proxy validates returned JSON again, limits upstream
response bytes to 1,048,576 and rejects incomplete question bundles. React escapes
user/provider text; the documentation renderer separately rejects raw HTML/MDX and
unapproved links/assets. These mechanisms address different threat boundaries.

## Threat analysis

| Risk scenario | Control / evidence association | Limitation |
| --- | --- | --- |
| Cross-origin POST | Proxy Origin/fetch-site checks; `web/tests/proxy.test.ts` | Does not establish protection against compromised same-origin scripts |
| Malformed or oversized input | Stream caps, strict request contracts; API/proxy tests | Byte limits differ from character limits; valid content can still be sensitive |
| Injection into model context | Known-marker checks, data instructions and validated outputs; validation/relevance tests | Heuristic filters are not a complete prompt-injection defence |
| Invalid AI output | Structured parsing and response validation; parser/contract tests | Syntactic validity does not prove correctness |
| Unsafe documentation contribution | Exact-byte allowlist, AST and path checks; docs publication tests | Editorial review remains needed for subtle confidential prose |
| Dependency compromise | Pinned graph, audits and CI; dependency remediation record | An audit's absence of known advisories is not absence of vulnerabilities |

## Failure semantics and rationale

Malformed JSON and schema failures normally become 422. Unsupported proxy content
type is 415, origin rejection is 403 and oversize is 413. Backend content encoding
other than identity is 415. Rejection occurs before provider dispatch where the
relevant boundary can establish the failure. Error messages are sanitised.

Repeated validation is a defence against divergence between untrusted browser,
proxy and service boundaries. This is an architectural explanation, not evidence
of a documented historical technology-comparison exercise. It adds some processing
and maintenance cost; compatibility tests are necessary because schemas are not
generated from one shared language definition.

Implementation: `web/lib/contracts.ts#safeInput`, `web/lib/proxy.ts#proxyInterview`,
`shared/api_contracts.py#RequestModel`, `api/security.py#InterviewSecurity` and
`web/lib/docs/content.ts`. No authentication or validation behaviour was changed
to produce these pages.
