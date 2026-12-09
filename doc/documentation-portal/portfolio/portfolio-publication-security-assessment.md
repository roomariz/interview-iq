# Portfolio publication security assessment

7 December 2026, Europe/Berlin. Local `frontend-update` working tree; source base `1b4bde7dd1079cf4fd814312245eec39d48cfeec`. Technical/publication self-review, not independent certification.

## Publication boundary

Only canonical approved Markdown, fixed manifest metadata and reviewed static assets
are eligible. The synthetic draft binding is replaced, while private-canary content
stays outside approved membership. Negative tests still reject draft/planned paths,
traversal, stale hashes, executable ASTs, unsafe URLs and unreviewed assets.

The ten new pages contain no service/personal key values, personal identifiers,
infrastructure IDs, raw receipts, private operational reports or unsupported personal
claims. Public configuration variable names and Git hashes are intentional references.
Source footer tests assert working-tree labels. Private contribution metadata remains
ignored local evidence, without route/download/search/metadata/asset projection.

Built HTML, RSC, static JS/CSS, generated index and approved assets are scanned.
No sitemap/robots activation is introduced; docs retain noindex pending release.
The existing terminology validator is retained without reproducing restricted terms.
Full scan results and inspected path membership are in publication-scan.json.

## Limitations

This is source/output self-review and automated negative coverage, not a penetration
test or independent security certification. The custom codec only decodes approved
build-produced content; round-trip and AST/hash checks precede the HTML sink.
No user/session material enters the content generator. Runtime security is unchanged.
