# Publication security assessment

7 December 2026, Europe/Berlin. `frontend-update`, source base `1b4bde7dd1079cf4fd814312245eec39d48cfeec`. Unreleased working tree; assisted self-review, not independent certification. Raw evidence: `.verification-local/release-readiness/` (excluded from publication).

Publication remains limited to the75approved hash-bound manifest entries and reviewed assets.
Negative tests reject traversal, symlinks, stale approvals, unsafe Markdown/URLs/HTML, unknown
assets and private canaries. Search/static params/navigation derive from the same approvals.
Internal reports, private evidence and operational receipts are outside public roots.

Final actual-output scan includes75HTML pages, nested RSC, static JS/CSS, full search JSON,
approved SVGs, generated content projections and error pages. Raw result `publication-scan.json`
records counts and zero matches for private canaries/internal report paths, infrastructure IDs,
credential patterns and restricted terminology. Pattern scans cannot prove absence of all
possible secrets; allowlist/hash/AST checks, source review and malicious fixtures provide
independent controls. Public source repository identifiers are intentional attribution.
No sitemap/robots route is introduced; all documentation retains noindex/nofollow and no
canonical until a separate reviewed metadata policy. Never publish this report or raw evidence.

Existing server proxy keeps bearer/signing/bypass keys server-side, validates trusted HTTPS
origins and personal-key opt-in, sets no-store, and forwards private headers only to the backend.
Security headers/CSP, strict schemas, identity/origin/admission/lease regression tests retained.
No credential values fetched or modified. Existing cloud protection settings are not inferred
from local source or historical receipts. Read-only hosted/docs retrieval failed through the
available web tool; no hosted publication/protection verdict is claimed.

Current npm audit:0advisories across544dependencies. Fresh Linux pip-audit2.10.1 scans55installed
packages via --path/--strict: initial pip24 bootstrap had6unique advisory IDs (12database
records), isolated to verification installer tooling. Updated only that disposable venv to
pip26.3, matching existing Windows installer; final audit0known vulnerabilities. No app pins,
lockfiles or runtime dependency upgrade. Before remote/managed builds, audit their installer
version as well; local remediation is not proof of remote toolchain patch level.
See [pip-audit options](https://pypi.org/project/pip-audit/). No unrelated upgrades or weakened checks.
