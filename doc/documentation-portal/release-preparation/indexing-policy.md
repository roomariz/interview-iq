# Production indexing policy proposal

7 December 2026, Europe/Berlin. Phase 8A local preparation. Branch `frontend-update`; HEAD `1b4bde7dd1079cf4fd814312245eec39d48cfeec` is the committed base, not the current release content. No remote execution or deployment authorisation.

**Proposal only — explicit user approval required before implementation/activation.**
Current docs layout sets noindex/nofollow; there is no sitemap/canonical/robots route.
The root application has a title/description with implicit crawler defaults and no explicit
canonical. Page titles/descriptions are unique across75 docs. No metadata code was changed.

| Surface | Proposed policy | Rationale / acceptance |
| --- | --- | --- |
| Production docs | All75 approved routes index,follow | Professional public resource; route metadata canonical to https://interviewiq-lemon.vercel.app/docs plus each approved slug |
| Production root | Index,follow; canonical https://interviewiq-lemon.vercel.app/ | Public initial application description only; no session/CV/key/answer state in HTML or URLs |
| Sitemap | Exactly76 URLs: root plus75 approvals | Deterministic manifest-derived list, no query/fragment/private/API/error entries; truthful review dates only |
| Preview/verification | Retain protection; HTML and HTTP noindex,nofollow; no sitemap | Environment-bound policy, never derive public canonicals from an untrusted request host |
| Private/unapproved material | Never deploy, render or include in search/sitemap | Robots is not confidentiality or authentication; existing allowlist/hash/AST checks remain mandatory |
| APIs, not-found, error routes | Noindex; correct status/access controls | Unknown docs404, backend docs/protected boundaries retained; no soft404 indexing |

Production domain is the user-supplied target, not a freshly verified hosted alias. Before
activation, verify domain ownership/project mapping read-only. Use an explicit trusted origin
and verified deployment environment; unknown/local environments default to noindex. Do not
place candidate-specific canonical URLs or private data in metadata. No new key is required.
Search index remains local reading functionality, independent of external crawler eligibility.

After approval: implement environment-specific metadata/robots/sitemap locally; test75canonicals,
76sitemap URLs, root policy, Preview noindex/no sitemap, safe404 and private exclusion; rebuild
and measure all75routes against unchanged2MB/50KB limits. With only5,992HTML bytes of margin,
metadata overhead must be measured and resolved before claiming readiness. Do not remove
content or weaken budgets. Current policy remains unchanged while this proposal is pending.

Alternative requiring explicit decision: release with existing noindex and defer discovery.
That is not approval for the indexed proposal and does not waive its implementation tests.
No search-engine indexing, crawl submission or external discoverability result is claimed.
