# Indexing, packaging and byte-preservation verification

7 December 2026, Europe/Berlin. Local Phase 8B implementation; no hosted configuration change.

## Approved indexing policy

Only exact `VERCEL_ENV=production` enables indexing. Unknown, development and Preview builds
fail closed: HTML noindex/nofollow, global X-Robots-Tag, disallow-all robots and empty sitemap.
Production uses normal index/follow defaults, fixed-origin canonicals and exactly76 sitemap URLs:
root plus75 approved docs, including engineering/portfolio/API reference pages. No request host,
query, credential or Preview alias can influence canonical origin. Origin is always
`https://interviewiq-lemon.vercel.app/`, as expressly approved by the user.
API responses receive X-Robots-Tag noindex/nofollow in every environment. Unknown docs return
404/noindex without canonical. There is no root-layout canonical to leak into missing pages.
Robots directs crawlers only; private/unapproved content remains excluded by publication controls.
Production omits redundant index/follow tags to retain the fixed HTML budget.

Fresh unit and built-output/browser checks cover environment distinctions, all approved
canonicals/titles/descriptions, sitemap membership, robots, root, APIs, invalid/private routes.
Final actual results are recorded in [verification log](verification-log.md).

## Packaging correction

The Phase 8A web-only archive lacks111 external documentation implementation/test/requirement
references. It is not a valid build input and must not be used. The existing two-role release
operator also assumes docs404 and must not be run for this frontend candidate.
`release-inputs.ts context <new-directory> <reviewed-manifest>` materialises only declared
frontend/build-reference/verification/backend-compatibility inputs, preserves raw bytes and
checks hashes both before and after copy. Refuses existing destinations and stale inputs.
No env files, private records, caches, Git metadata or unpublished articles are copied.

First isolated proof found a further verification-only dependency: the mocked FastAPI fixture
imports `deployment.mock_preview`. Added the existing deployment modules to the verification
inventory; no backend runtime edits, deployment or provider changes. Failed first run retained.
The independently installed Linux context proves the expanded inputs build and run the checks;
this is not an authenticated Vercel builder/output/upload attestation.

## Git bytes and performance

Existing scoped `.gitattributes` disables text conversion only for docs content and approved
assets. All75 approved Markdown sources and15 approved assets must preserve exact clean-filter
bytes. Eight earlier CRLF approvals remain unchanged; no approval hash was edited.
Raw/clean Git object comparisons and SHA256 inventory are retained privately. Normal source
code line-ending differences are separately inventoried: the future committed checkout must
be resealed and reviewed, never relabelled as the current raw working-tree candidate.

Initial all-environment canonicals produced2,010,612 HTML bytes and failed the2,000,000 cap.
Production-only canonicals produced2,001,012 and still failed. Removing empty class attributes
from TOC list items (no content/semantic/style change) produced1,994,973 bytes on Windows.
Search gzip46,351; shared JSgzip238,026; assets380,008. Budgets/methodology/content unchanged.
Preview HTML is measured separately; final Linux and Windows numbers remain attributed.
