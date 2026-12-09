# Documentation security and publication policy

Design policy, 4 December 2026. Applies to future HTML, JSON search indexes, assets, metadata,
sitemaps, client bundles, RSC payloads, downloadable examples and source links.
Public repository availability is not approval for documentation republication.

## Threat model and boundaries

Assets: service credentials, personal input, provider keys, private operator evidence, application isolation,
reader browser integrity, source/evidence accuracy and availability of interview resources.
Threat actors: malicious content contributions, accidental editorial disclosure, unsafe renderer/plugin,
crafted slugs/URLs/search strings and a compromised dependency. Model-generated prose is untrusted draft.

| Boundary / risk | Required control | Negative verification |
|---|---|---|
| Repository → public content | Explicit approved manifest with reviewed byte hashes; default deny | Plant private/draft canary; absent from all outputs/indexes. |
| URL → filesystem | Route lookup to fixed manifest entry; realpath containment at build | Encoded/double-encoded traversal, separators, absolute paths and unknown slugs fail. |
| Symlink → outside root | Resolve realpath under canonical content root; reject symlinks/junctions for content/assets | Outside-root symlink/junction fixture rejected. |
| Markdown → browser | No MDX, JSX, imports, raw HTML or executable directives; React-escaped text | Script/event-handler/iframe/raw SVG/JSX fixtures rejected. |
| Link/image URL → navigation | Protocol/host/asset allowlist and normalised URL validation | javascript/data/vbscript/file, protocol-relative and encoded/control-character payloads rejected. |
| Search index → DOM | Approved text only; render text/escaped highlights; literal matching | Stored/reflected markup/query payload cannot execute or disclose drafts. |
| Docs → interview resources | No proxy/session imports, backend fetches, cookie minting or providers | Read/search docs with backend disabled; assert zero interview requests. |
| Private operations → public evidence | Sanitised derivative only; human review; no raw output links | Secret/private-ID canaries absent from HTML/JSON/assets/bundles. |
| Library/plugin → build | Pin reviewed dependency graph; minimal plugin set, no remote loaders | Dependency audit, licence review and offline deterministic build fixture. |

This is a documentation threat model, not a completed penetration test of InterviewIQ.
Pattern scanners assist review; they cannot establish absence of personal data or all possible secrets.

## Content exclusions

Never include credentials, bearer/session/signing/bypass tokens, Redis URLs/passwords, secret values or
credential fingerprints; private environment configuration; personal CVs, answers or contact data;
client information; confidential discussions; raw deployment receipts; private infrastructure IDs;
unreviewed traces/debugging logs; sensitive exploitation procedures; immigration/petition strategy.

Default-exclude `.verification-local/`, `.env*`, `.vercel/`, `.git/`, local caches/logs, operator inputs,
and all existing Markdown outside canonical public content. `.env.example` files may be editorial
sources for safe variable names, but are not automatically copied. Never read real environment files
to generate documentation. Do not copy deployment IDs/owner-specific URLs from historical audit reports.
An operational record's public summary must describe the mechanism without exposing private identifiers.

## Publication manifest and approval gates

Use the [manifest fields](documentation-content-strategy.md) with `publication=draft` default.
Only approved exact paths/hashes produce routes, indexes, sitemap entries or linked assets.
Reject duplicate slugs, missing source references, invalid metadata, stale approvals and links to drafts.
Asset approval includes final SVG/PNG/text bytes; no folder-level approval.
No recursive source glob, remote fetch, generic file server, archive download or runtime reader endpoint.
Publication requires content review, privacy/security review, technical source validation and release approval.
Self-review must be labelled; no invented independent approver. A release approval never substitutes
for content approval. Changed bytes invalidate the previous approval.

Before a future release, inspect the built artefact (not just source) for allowlist membership,
unexpected manifests, source maps exposing private content, raw paths and private canaries.
Derived schema/search metadata must not contain operational inputs or secrets.
Deleting a public page does not erase mirrors/search caches; stop release if any exposure is found,
follow the project's incident process and obtain separately scoped remedial authority.

## Rendering and URL rules

Permit standard Markdown/GFM text, lists, headings, tables, code and approved local images only.
Reject raw HTML nodes even if a renderer would otherwise skip them, so dangerous content cannot silently
reappear after a future parser setting change. No `rehype-raw`, `eval`, `Function`, MDX compilation,
remote script/style/font embeds, iframes or user-defined React components.
Disable automatic remote images. Image URLs must match approved `/docs-assets/` entries.
Use reviewed static diagrams: reject SVG scripts, event handlers, `foreignObject` and external references;
prefer PNG when SVG safety cannot be established. Provide adjacent text equivalents.

Allow relative documentation/anchor links that resolve to approved routes/headings and explicit safe
HTTPS external links. Validate source links individually, including commit/path and public-safe content.
Do not link to repository directories wholesale as an evidence download; repository link is clearly external.
External new-tab links use `rel="noopener noreferrer"` and have descriptive accessible names.
Reject remote URLs with credentials or token-like query parameters; safe sources normally need no query.
Treat percent encoding and control characters consistently before validation. Code fences escape all text.
Highlight tokens use fixed classes/styles generated by the approved highlighter; no content-supplied style props.

## API access documentation

| Surface | Required distinction |
|---|---|
| Next `/api/interview/{action}` | Browser-facing same-origin UI boundary; validated Origin/JSON/action/body and session-key policy. Not an unrestricted developer API. |
| FastAPI `/api/interview/{action}` | Internal protected service; server bearer and production signed visitor required; edge protection may apply. |
| FastAPI `/api/health` | Application-public health only; edge access/readiness meaning depends on deployment. No frontend `/api/health` is implied. |
| Backend docs/schema URLs | Operational exposure is a separate unresolved release gate, not required for this portal. |

Do not publish usable bearer/signing/bypass examples or encourage minting visitor identities from a browser.
No live playground, backend credential form or copy button with secret substitution.
Examples are inert synthetic fixtures; local code examples clearly state prerequisites and mocked scope.
Browser error envelope uses `request_failed`; backend codes remain layer-specific and may be mapped
or suppressed by the proxy. Do not promise `Retry-After` or raw provider errors reach browser callers.

## Privacy, cookies and headers

Docs must not inspect/create interview cookies, initialise provider state, submit telemetry or call backend.
An existing cookie may be sent by the browser to the same origin; docs do not consume it and reading
must work without it. Theme storage contains preference only; search query remains transient tab state.
Source/revision metadata is public and contains no operator/private environment values.
Existing no-store and security headers remain unchanged for interview routes.
Any future docs-specific cache policy/CSP requires review and assertions that API no-store and auth survive.
Preview noindex is separate from authentication; public docs do not weaken existing hosted protection.

## Release controls

The current task authorises planning files only: no dependencies, application edits, environment changes,
deployment, inference, commit or push. Preserve all original/staged documentation and verification records.
Future release must identify source/content revision, approved manifest/output hashes, test evidence,
target environment, operator approval and rollback plan. No paid search/hosting service is proposed.
Use existing frontend release safeguards after their source-manifest assumptions have been rechecked.
Do not execute the old exact-source release plan against the new docs build: changed source requires new review.


## Final release verification — 7 December 2026

The original planning-only boundary above is historical. Subsequent user approval permits
local documentation implementation/verification, never deployment. Final75-route generated
HTML/RSC/search/static/error projections and negative publication fixtures are checked in
[publication security](release-readiness/publication-security.md). Internal readiness reports
and raw evidence remain excluded. Retain noindex/no-canonical/no-sitemap until separately
reviewed release policy; old exact-source/two-role/docs404 automation is not valid authorisation.
