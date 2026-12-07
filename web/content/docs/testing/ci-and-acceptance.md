## Source-defined CI

`.github/workflows/ci.yml` defines separate backend/frontend jobs on Ubuntu 24.04,
triggered by pushes and pull requests. Both install Python from `.python-version`;
Node is 24. The backend installs development requirements, checks dependency pins,
runs pip check, Ruff and pytest. The frontend performs npm ci, lint, type generation/
TypeScript, units, Chromium installation and production build plus browser regression.

The workflow's presence is not proof that the current uncommitted candidate passed
Linux CI. No push or remote job dispatch is authorised by documentation authoring.
Windows local results and historical remote evidence must remain labelled separately.

## Local documentation acceptance

| Gate | Required evidence |
| --- | --- |
| Content/source | Approved exact hashes; valid routes, headings, links, source symbols and requirements |
| Examples | JSON fences accepted by both contract implementations; score rows recomputed by source |
| Publication | Draft/private canary excluded from HTML, RSC, search and browser assets |
| Code quality | Lint, TypeScript, relevant units and production build results |
| Reader | Actual desktop/mobile/theme captures, browser assertions and accessibility scans |
| Performance | Established output and interaction budgets, with actual measurements |
| Integrity | Starting staged diff preserved, runtime controls unchanged, no invented passes |

The two closing passes are separate assessments: first completeness against the
approved advanced route scope, then technical accuracy, examples, publication safety
and evidence integrity. A failed gate must remain visible and cannot be waived by
counting more published routes.

## Production acceptance strategy

A future release needs a newly reviewed source/content-bound proposal, accepted
build/output evidence, target environment/configuration review, explicit approval,
bounded hosted checks and a reviewed recovery path. Old deployment plans identify
different source and must not be reused to authorise this portal.

Verify hosted docs membership, headers, no unintended schema exposure, assets/search,
application isolation and source provenance without unnecessary inference. Live
provider or load tests require their own authorised environment and budgets.
No deployment was performed by this documentation work.

## Skips and deselections

Skipped tests were collected but did not execute their required assertion path;
deselected tests were excluded by selection/configuration. Both are different from
passes. The earlier backend result of 30 skipped and three deselected retained
real-Redis and live/environment boundaries. Inspect the specific run's skip reasons
before drawing a readiness conclusion; do not transfer historical totals to a new run.
