# Proposed release file manifest

7 December 2026, Europe/Berlin. Explicit proposal, not staging authority.

The exact proposed changed-path set is [selected-paths.txt](selected-paths.txt). Every existing
staged/unstaged/untracked change is classified in the numbered file-classification tables.
[Original index](original-index.md) separately records all68 original staged paths and which
should be excluded from a future frontend release. The original index is never rewritten.
Full deterministic build/verification inventory and hashes are in the source envelope at
`release/frontend-candidate.json`; unchanged backend/reference files remain their existing
committed source, not a backend rollout or a request to stage them anew.

Required changed source includes the documentation portal,75 approved articles,15 assets,
existing app-to-docs link/style, pinned docs dependencies/lockfile, indexing metadata/routes,
publication/search/render tooling, browser/unit/example tests, source checker, scoped attributes,
generated-output ignore patterns, CI and reviewed candidate envelope. Existing source/claim
reviews from Phases7/8A are reused; raw source/publication hashes are freshly validated.
No runtime backend file is changed. The minimal TOC empty-attribute removal supports indexing.

## Exclusions

- Internal audit/design/acceptance/readiness/release reports require publication review.
- Root AGENTS/README/manuals and amended acceptance criteria require a separate documentation
  publication decision; their accumulated internal links/history are not blindly published.
- Historical requirement/backlog/project-note edits outside the build references are unrelated
  to this frontend release and are excluded from the proposed scoped commit.
- The staged private publication canary is excluded. Its index entry remains untouched.
- `.verification-local/**`, screenshots/traces/receipts, `.env*`, `web/.env*`, `.git/**`,
  `.codex/**`, `.vercel/**`, node_modules, .next, docs-generated, .docs-generated,
  generated navigation/markup, test-results, Playwright reports, *.tsbuildinfo and caches
  are local-only/generated or confidential; none belongs to the source publication set.
- `.env.example` files already in the base remain reviewed templates; no real environment
  values are read or added. Existing deployment example is build/test-only, never public static.

Preservation does not authorise publishing the original68-path staged patch. Do not use
`git add .`, reset, restore, stash, clean or unrestricted copy. All selected files are copied
into a future isolated checkout at their reviewed Git-clean bytes. Verify all75 Markdown and
15 assets are byte-identical; future commit/envelope/CI must match that exact source tree.
