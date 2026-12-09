## Make a reviewable change

Read AGENTS.md and applicable layered rules before editing. Read the existing implementation first, preserve unrelated work and keep each Markdown/code file within 250 lines. Use British English, including behavioural. Avoid speculative features or refactors while fixing documentation.

1. Identify the requirement, source symbol and associated regression.
2. Make the smallest scoped change.
3. Verify with relevant tests and lint/type checks.
4. Update the three manuals when code changes affect guidance.
5. Review the diff, generated artefacts and sensitive-content boundaries.

## Publish a documentation page locally

Author plain Markdown under web/content/docs/. Maintain an assigned route; all 75 current assignments are complete, so adding a route needs separate scope approval. Record reviewed source/tests/requirements and review the exact final bytes. Update its explicit manifest entry and hash only after technical/privacy review. Do not promote drafts automatically or copy internal audit records into public content.

Run docs:check, generate, build and output-check. A changed content hash invalidates earlier approval. Assets have separate exact-byte approval and descriptive alternatives. Internal links must resolve to approved routes and valid heading anchors.

## Contribution and release boundaries

Describe implementation capabilities without inventing personal attribution, external review, research novelty or measured impact. This revision is a local working-tree candidate, not a released commit. Future publication requires a newly reviewed source-bound release plan; no commit, push or deployment follows automatically from passing tests.

See [revision metadata](/docs/resources/revisions) and [engineering capabilities](/docs/engineering).
