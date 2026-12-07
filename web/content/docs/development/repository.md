## Find the owner of a behaviour

The repository has two runtime roots with explicit cross-language HTTP contracts. Start from the user action, then follow its route, service and test rather than assuming a helper is part of the active product.

| Path | Responsibility |
| --- | --- |
| web/app/ | Next.js routes and same-origin server handlers |
| web/components/ | Setup, practice, feedback, summary and documentation presentation |
| web/lib/ | Zod contracts, proxy, visitor identity, ephemeral session and docs pipeline |
| web/content/docs/ | Explicitly reviewed public Markdown only |
| api/ | FastAPI entrypoint, routes, security, admission and safe errors |
| interview_app_backend/ | Provider adapters, CV heuristics, generation and evaluation services |
| shared/ | Python HTTP models, scoring and identity helpers |
| config/ | Provider/model settings and request-local selection |
| tests/ | Python regressions and mocked integration fixtures |
| web/tests/ and web/e2e/ | Node contract/state tests and browser workflows |
| doc/ | Manuals, requirements, historical designs and internal engineering records |

## Follow an implementation trace

For a summary defect, begin with `Summary`, then `buildSummary` and session tests. For invalid question output, inspect the question route, service contract validation and count regression tests. For a rejected browser request, inspect `proxyInterview`, then backend security and admission if the request crossed the proxy.

## Public documentation boundary

The docs manifest controls exact public paths and content hashes. Existing doc/ files and internal verification artefacts are editorial sources, not recursively published content. Public search contains approved page text only. Source references must resolve to reviewed implementation files.

See [frontend/backend workflow](/docs/development/frontend-and-backend) and [contract responsibilities](/docs/architecture/contracts).
