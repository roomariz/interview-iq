## What revision information means

The article header displays the substantive review date, documentation revision and reviewed source base. These fields are fixed editorial metadata, not a build timestamp. A successful build alone does not establish technical review.

| Field | Meaning |
| --- | --- |
| Documentation revision | Foundation, expansion, advanced, portfolio and readiness labels distinguish reviewed content changes; unchanged pages retain their earlier revision |
| Source base | Reviewed implementation commit; content and reader edits can remain uncommitted |
| Reviewed date | Date the final content was source/privacy self-reviewed |
| Publication status | approved means eligible for local output through the explicit manifest |
| Content hash | SHA-256 of exact reviewed Markdown bytes; changes invalidate approval |
| Source/test references | Implementation and associated verification files checked by the content gate |

## Compatibility and status

This documentation targets the current Next.js frontend and FastAPI backend, with Python 3.12 and Node.js 24.x. It describes current source behaviour, not a certification of a particular hosted deployment. The source commit link identifies the implementation base; it does not claim that uncommitted documentation was released in that commit.

All review in this revision is explicitly self-review. There is no independent external approver or accessibility certification. Public routes remain noindex, and no sitemap/canonical release activation is performed without separate domain/environment review.

## Maintain a page

Recheck claims against implementation, review public-safe references and tests, then update the content revision, substantive review date and exact-byte hash. Run content and built-output checks. Do not refresh dates merely because CI rebuilt unchanged content. New source-bound release approval is required before deployment.

See [changelog](/docs/resources/changelog) and [conventions](/docs/development/conventions-and-contributing).
