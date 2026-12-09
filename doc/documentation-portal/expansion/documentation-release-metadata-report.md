# Documentation release metadata report

5 December 2026. Documentation revision `expansion-1-working-tree` is unreleased.

## Implemented fields and semantics

All 35 approved manifest entries contain a content path, exact SHA-256, title,
description, audience, status, substantive review date, content revision, reviewed
source base, reviewer, implementation paths, source symbols, requirement IDs,
associated test files and explicit limitations.

The source base is `1b4bde7dd1079cf4fd814312245eec39d48cfeec`. It identifies the
reviewed implementation, not a commit containing new documentation. Source paths
absent from that commit are labelled working-tree references and rendered without
misleading commit permalinks. The public revision page explains compatibility with
Python 3.12, Node 24.x and the current Next.js/FastAPI architecture.

The article header displays review date, revision, source base and approval status.
The source details show technical references, test associations, requirements and
limitations. Self-review is explicit; no independent approval is invented.
The public changelog distinguishes the earlier foundation from this expansion.

## Determinism and maintenance

Review dates are fixed editorial dates, never generated from the build clock.
Changed article bytes fail their approved hashes. Changed source/test/symbol or
requirement references fail docs:check. Asset hashes and PNG dimensions are checked
separately. Updating metadata requires substantive technical/publication review.

The manifest is authoritative; internal coverage/traceability reports are derived
projections. Search/navigation/static params are generated only from approved entries.
The source-reference report includes original requirement clauses without claiming
that every clause is implemented.

## Release status

All docs remain noindex. Canonical-domain/sitemap activation is deferred to separately
approved release work. No uncommitted content is described as a released revision.
No deployment, commit, push, credential or hosted-configuration change occurred.
An old source-bound release plan must not authorise this working-tree candidate.
