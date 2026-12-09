## Independent environment configuration

Frontend and backend environment snapshots are separate. A secret added to one
project does not automatically appear in another project or an existing deployment.
Preview and Production targets must be reviewed independently. Environment names
in source are configuration categories, not permission to change hosted values.

| Category | Server-side variables / source | Boundary |
| --- | --- | --- |
| Proxy connection | `BACKEND_API_URL`, `BACKEND_TRUSTED_ORIGIN` | Exact allowed backend origin; HTTPS for ordinary trusted remote mode |
| Service authentication | `BACKEND_API_SECRET` | Shared only by authorised servers |
| Anonymous identity | `BACKEND_VISITOR_SIGNING_KEY` | Separate signing material on proxy and backend |
| Hosting protection | `BACKEND_PROTECTION_BYPASS_SECRET` | Dedicated frontend-to-protected-backend transport credential |
| Personal-key policy | `BACKEND_ALLOW_SESSION_API_KEYS` | Explicit opt-in; policy independently checked at both layers |
| Resource policy | `BACKEND_RATE_*`, visitor/global/ingress limits, max concurrent, deadline | Production validation and distributed admission |
| Datastore connection | `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Private HTTPS Redis service settings; values never public |
| Provider service mode | Provider/model/timeouts and configured service keys | Backend only; personal-key and pinned overlays impose other restrictions |

No values, secret fingerprints, private namespace or infrastructure identifiers are
included. Never use a public-prefixed frontend variable for service credentials.

## Source validation

`backendConfig` rejects credentials/query/fragment/non-root paths, unsupported remote
origins and local backend use on Vercel. It requires separate sufficiently long
service/signing secrets and printable bypass input for remote forwarding. Hosted
personal-key mode additionally needs the explicit policy flag.

`BackendConfig.load` requires production controls on Vercel, Redis in production,
signed identities, strong separate keys and valid bounds. Signed identities also
require Redis in non-production configurations. Local unsigned memory mode exists
for development/tests; it does not supply distributed equivalence.

`config/settings.py` bypasses local dotenv loading in test/production/Vercel modes.
Model/profile settings can change branches, counts, retries and optional calls.
Source-defined defaults must not be described as current live environment values.

## Build configuration and artefacts

`web/vercel.json` specifies npm ci/build and Frankfurt, while runtime engine belongs
in package/project settings. Root `vercel.json` binds the FastAPI function and
excludes tests, internal docs, local evidence, environment files and frontend source
from its backend function package. The frontend docs pipeline separately allowlists
canonical content/assets; backend excludes do not establish frontend publication safety.

Release preflight checks independent project settings and source inventory. A
configuration failure must be investigated without printing secret inputs or
relaxing production controls. See [drift](/docs/operations/releases-and-drift).
