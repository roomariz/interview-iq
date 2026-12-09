# Frontend-only release scope assessment

7 December 2026, Europe/Berlin. Phase 8A local preparation. Branch `frontend-update`; HEAD `1b4bde7dd1079cf4fd814312245eec39d48cfeec` is the committed base, not the current release content. No remote execution or deployment authorisation.

The release is the reviewed complete frontend, including the existing app→docs link and75
approved articles/assets, rather than all68staged paths or every dirty repository file.
The exact inventories and hashes are in candidate-scope-reviewed.json, identity `iq-web-wt-b48b71d3f39ffb42e08455ab1a4d30ef595073fa0eb1dd624c9240d1f744d9f3`.
Frontend input count=141; build-reference count=111;
verification=42; backend compatibility=96.

Frontend inputs: app/components/lib/scripts, package/lock/config files,75approved Markdown
sources and15reviewed documentation assets. New source checker/test is verification tooling;
it is not imported by the application. Ignored navigation/markup/articles/search projections
are regenerated from approvals. No dependency or lockfile change in Phase8A.

External source/test/requirement files are required by documentation validation at BUILD time.
They are not a backend deployment or public asset set. Use the full controlled verification
checkout and a separately scanned frontend prebuilt output; do not upload private operational
records or the whole repository. Actual Build Output API adapter/root/protection compatibility
must be checked in the authorised staging procedure, before a Production upload.

Exclude internal audit/readiness reports, raw receipts, .env files, private canary, unapproved
articles, caches, Git metadata, local node_modules/.next and unrelated dirty changes from release
source publication/deployment. Tests/CI source belong to verification, not public static files.
The original staged audit documents require a separate publication review if ever committed
to the intentionally public repository. Existing index preservation is not permission to publish it.

Backend/shared contracts/model/scoring/security/admission/Redis/runtime requirements remain
unchanged from Phase7. Backend deployment is unnecessary. Existing frontend backendConfig
uses server-only values at request time. Preserve these names/values/scopes, verify names only:
BACKEND_API_URL, BACKEND_TRUSTED_ORIGIN, BACKEND_ALLOW_SESSION_API_KEYS,
BACKEND_API_SECRET, BACKEND_VISITOR_SIGNING_KEY, BACKEND_PROTECTION_BYPASS_SECRET.
The exact existing trusted backend must support the accepted Python/Zod contracts, bearer and
signed visitor policy and existing quotas; current hosted compatibility is not inferred.

No new environment variable or backend setting is required by documentation itself. Proposed
indexing environment logic is pending approval and would require a new source/budget review.
Any backend incompatibility, credential/signing/protection drift or required shared-runtime
change stops this frontend-only plan and requires separate backend authorisation.
