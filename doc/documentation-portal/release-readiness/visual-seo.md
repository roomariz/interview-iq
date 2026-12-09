# Visual quality and SEO verification

7 December 2026, Europe/Berlin. `frontend-update`, source base `1b4bde7dd1079cf4fd814312245eec39d48cfeec`. Unreleased working tree; assisted self-review, not independent certification. Raw evidence: `.verification-local/release-readiness/` (excluded from publication).

All75approved routes are requested from the production build and checked for successful HTML,
single article/H1, source metadata, valid internal destinations and stable heading anchors.
Representative genuine captures cover desktop/tablet/mobile, both themes, engineering studies,
skills/timeline/roadmap, architecture diagrams, code, API examples and wide tables. Screenshots
are new under this phase's evidence root; historical captures are preserved.
Reviewed native200%/400% screenshots show readable wrapping and corrected short-height header.
Final image inspection and screenshot inventory are in `visual-inspection.json`.

Navigation/search/TOC/breadcrumbs/previous-next and both app/docs directions are exercised;
code copy/themes/drawer, long-page flow, local table scroll and source details retain checks.
Automated axe results retain zero-violation results and raw incomplete contrast groups; manual
CTA numerical checks supplement them. No layout assertion is silently removed for screenshots.

New SEO check caught duplicate Providers and Troubleshooting titles across sections. Metadata
now appends the section name only for duplicate titles. All75titles must be unique before
acceptance. Descriptions remain manifest-specific. Canonical and sitemap are deliberately
unimplemented/noindex under the existing publication policy, not marked as SEO passes.
There is no documentation OpenGraph implementation to verify. Private/draft content remains
excluded. Every approved route is locally discoverable through directory/sidebar/search,
including no-JS category hubs; search-engine indexing is not claimed before deployment.
For a public-indexed release, approve exact-domain canonicals,75-entry allowlisted sitemap and
index/follow changes, test Preview exclusion and Production-only activation before release.
