# Conditional sealed prebuilt procedure - 8 December 2026

**PROPOSAL ONLY: none of these commands was executed.** Read the
[assessment/revisions/blockers](sealed-prebuilt-assessment.md). One recommended path,three checkpoints:
approve revisions/local packaging -> review exact resulting artifact -> separately approve one staged
upload/runtime check. Promotion/recovery remain later separate actions. No secret pull or placeholders.

## A. Local packaging after separate approval

Use the existing pinned Linux Node24.22.3/npm11.19.1. CLI66.5.0 pins @vercel/next31.0.1. Bootstrap
public tools/builders into isolated directories only if that download/install scope is approved;
record package integrity and actual native CLI digest. Existing exact-lockfile app cache is reused.
No broad audit/CI rerun. Missing cache,wrong versions or a network attempt during the offline build
must stop;do not repair shared caches or upgrade silently. Example Linux shell:

```bash
set -euo pipefail
repo='/mnt/d/workspace/Turing_College_exexercises/interview-practice-app/interview-iq'
sha='6cbc49fa2daf15c8082bbaccaedd8b4234d1cb06'
node_bin='/tmp/interviewiq-readiness-bzt23lpb/node-v24.22.3-linux-x64/bin'
export PATH="$node_bin:$PATH"
work=$(mktemp -d /tmp/interviewiq-prebuilt-XXXXXXXX)
build="$work/build"; admin="$work/admin"; ship="$work/ship"
mkdir -p "$build" "$admin/cli-global" "$ship/.vercel" "$ship/web"
printf '{}\n' > "$admin/cli-global/config.json"
printf '{}\n' > "$admin/cli-global/auth.json"
: > "$admin/empty.npmrc"
test "$(node --version)" = 'v24.22.3'
test "$(npm --version)" = '11.19.1'
# Public-package bootstrap ONLY after its own approved scope;never copies authentication.
env -i PATH="$PATH" npm --userconfig="$admin/empty.npmrc" install \
  --prefix "$admin/tools" --no-save vercel@66.5.0
env -i PATH="$PATH" npm --userconfig="$admin/empty.npmrc" install \
  --prefix "$admin/builders" --no-save @vercel/next@31.0.1
cli="$admin/tools/node_modules/vercel/dist/vc.js"
test "$(node "$cli" --version)" = '66.5.0'  # Record actual Linux binary/provenance too.
```

Materialise only the sealed407 blobs from Git. This is the existing manifest/materialisation pattern,
not an archive of the dirty development tree. Original config/envelope bytes are not normalised:

```bash
python3 - "$repo" "$sha" "$build" <<'PY'
import hashlib,json,subprocess,sys
from pathlib import Path
repo,sha,destination=sys.argv[1:]; root=Path(destination)
def blob(path):
    return subprocess.check_output(['git','-C',repo,'-c','core.autocrlf=false','show',sha+':'+path])
b=blob('release/frontend-candidate.json')
assert hashlib.sha256(b).hexdigest()=='d873acbbebf2b9c144a11c9deac7b7792e55d6ea74e30a55d9059b87d9c56919'
envelope=json.loads(b)
rows={r['path']:r for g in envelope['inputs'].values() if isinstance(g,list)
      for r in g if isinstance(r,dict) and 'path' in r}
assert len(rows)==407 and len(envelope['inputs']['routes'])==75 and not list(root.iterdir())
for path,row in rows.items():
    assert not Path(path).is_absolute() and '\\' not in path and '..' not in Path(path).parts
    data=blob(path); assert hashlib.sha256(data).hexdigest()==row['sha256']
    file=root/path; file.parent.mkdir(parents=True,exist_ok=True); file.write_bytes(data)
(root/'release').mkdir(exist_ok=True)
(root/'release/frontend-candidate.json').write_bytes(b)
PY
```

Prepare only non-secret local administration from a previously sanitised metadata receipt. A fresh
read-only safe metadata recheck is required before eventual upload;this saved receipt is not fresh
hosted verification. The local wrapper changes only external buildCommand;source configs stay exact.

```bash
python3 - "$build" "$admin" "$ship" "$sha" "$repo" <<'PY'
import json,sys
from pathlib import Path
build,admin,ship=map(Path,sys.argv[1:4]); sha=sys.argv[4]; repo=Path(sys.argv[5])
saved=json.loads((repo/'.verification-local/release-candidate/root-fingerprint-observation/hosted-before.json').read_text())
p=saved['projects']['interviewiq']; assert p['id']=='prj_dqIeatR9h5QgnM2qxNdQn1aE2GU5' and p['rootDirectory']=='web'
settings={k:p[k] for k in ['framework','rootDirectory','nodeVersion','buildCommand','installCommand','sourceFilesOutsideRootDirectory']}
link={'projectId':p['id'],'orgId':p['accountId']}
(build/'.vercel').mkdir()
(build/'.vercel/project.json').write_text(json.dumps({**link,'settings':settings})+'\n')
(ship/'.vercel/project.json').write_text(json.dumps(link)+'\n')
front=(build/'web/vercel.json').read_bytes(); (ship/'web/vercel.json').write_bytes(front)
c=json.loads(front)
check='node node_modules/tsx/dist/cli.mjs scripts/release-inputs.ts verify ../release/frontend-candidate.json'
c['buildCommand']=check+' && npm run build && npm run docs:output-check && '+check
(admin/'prebuilt-build.json').write_text(json.dumps(c,indent=2)+'\n')
(build/'.vercel/.env.production.local').write_text('VERCEL_ENV=production\nVERCEL_TARGET_ENV=production\nVERCEL_PROJECT_ID='+p['id']+'\nVERCEL_GIT_COMMIT_SHA='+sha+'\n')
PY
# Review/hash the operator config,metadata projection,tool pins and public target declaration.
# No BACKEND_ variable or protected credential exists in this build environment.
env -i PATH="$PATH" CI=1 VERCEL_TELEMETRY_DISABLED=1 NEXT_TELEMETRY_DISABLED=1 \
  NPM_CONFIG_OFFLINE=true NPM_CONFIG_USERCONFIG="$admin/empty.npmrc" \
  VERCEL_BUILDERS_DIR="$admin/builders" \
  NODE_OPTIONS="--require=$repo/.verification-local/release-candidate/managed-build-correction/network-guard.cjs" \
  LOCAL_NETWORK_LOG="$admin/network-attempts.log" \
  node "$cli" build --prod --standalone --cwd "$build" \
    --local-config "$admin/prebuilt-build.json" --global-config "$admin/cli-global"
test ! -e "$admin/network-attempts.log"
(cd "$build/web" && node node_modules/tsx/dist/cli.mjs scripts/release-inputs.ts \
  verify ../release/frontend-candidate.json)
```

This performs one actual application compilation. CLI runs its original npm ci before the wrapper;
the wrapper uses installed dependencies to run the original source check before/after compilation.
The final check occurs after adapter completion. Reject any CLI source/config mutation;no restoration.
If the isolated preinstalled builder layout is unsupported,stop and review that packaging blocker.
Do not substitute a successful raw npm build for successful Vercel Build Output generation.

## B. Inspect,measure and seal actual output - local review checkpoint

Require build/output success,target=production,CLI/adapter pins,no failed builds and correct Node/fra1
frontend resources. Inspect every .vc-config.json:reject Python/FastAPI/backend resources or any
BACKEND_/protected credential override in environment. Verify packaged proxy reads real process.env
at request time. Reject .env files,private/publication canaries,unexpected public files and traces
outside the declared source/dependency closure. No marker or synthetic key is allowed as real auth.

Use the existing output checker/measurement code for all75 HTML routes,search gzip,ALL static JS gzip
and15 assets. Keep2,000,000/50,000/250,000/500,000 caps. Map the packaged routes to original projections
and prove their bytes match;missing mappings or changed bytes stop. Do not equate server code with
public content. Existing CI numbers are supporting evidence,not new packaging measurements.

Only after those manual/focused gates pass,copy the complete output and inventory it. Standalone
closure must be wholly within output;unexpected external links are blockers,not silently expanded.

```bash
cp -a "$build/.vercel/output" "$ship/.vercel/output"
inventory_output() {
python3 - "$ship/.vercel/output" "$1" <<'PY'
import hashlib,json,stat,sys
from pathlib import Path
root=Path(sys.argv[1]).resolve(); rows=[]
for p in sorted(root.rglob('*')):
    s=p.lstat(); row={'path':p.relative_to(root).as_posix(),'mode':stat.S_IMODE(s.st_mode)}
    if p.is_symlink():
        target=p.resolve(strict=True); assert target.is_relative_to(root)
        row.update(type='link',target=p.readlink().as_posix())
    elif p.is_file():
        b=p.read_bytes(); row.update(type='file',bytes=len(b),sha256=hashlib.sha256(b).hexdigest())
    else:
        assert p.is_dir(); row.update(type='directory')
    rows.append(row)
Path(sys.argv[2]).write_text(json.dumps(rows,sort_keys=True,separators=(',',':'))+'\n')
PY
}
inventory_output "$admin/output-inventory.json"
tar --sort=name --mtime=@0 --owner=0 --group=0 --numeric-owner \
  --pax-option=delete=atime,delete=ctime -cf "$admin/prebuilt-output.tar" \
  -C "$ship" .vercel/output
sha256sum "$admin/output-inventory.json" "$admin/prebuilt-output.tar" \
  "$admin/prebuilt-build.json" "$ship/web/vercel.json"
```

Record these actual digests with release/envelope/tool/admin identities,source-check receipts and
the four actual measurements in the reviewed release receipt. Recompute inventory and compare
before upload;also bind builds.json,route/function configs,contained links and modes. The archive
is retained evidence;CLI --archive=tgz may repack it,so do not claim identical transport-archive bytes.
This review checkpoint must approve the actual artifact hash;no artifact hash is invented here.

## C. Separately approved one-candidate staging - NOT authorised now

Use the same pinned native Linux CLI and output with an existing supported authenticated operator
session,without exporting/copying tokens. Current confirmed authentication is Windows;Linux availability
is an explicit unresolved prerequisite. Stop if unavailable;no automatic login or credential migration.
Freshly verify existing personal Hobby project/root/Production env versions/protection/aliases and
recovery pair. Do not pull env files,read secret values,change settings or use old two-role operators.

```bash
recipe_sha='<actual reviewed release-receipt SHA256>'
artifact_sha='<actual approved complete-output inventory SHA256>'
[[ "$recipe_sha" =~ ^[0-9a-f]{64}$ ]] && [[ "$artifact_sha" =~ ^[0-9a-f]{64}$ ]]
# A normal directory link,not a repo link:dry output must select ship/.vercel/output.
node "$cli" deploy --prebuilt --dry --json --prod --skip-domain --scope roomas-projects \
  --project prj_dqIeatR9h5QgnM2qxNdQn1aE2GU5 --cwd "$ship" \
  --local-config "$ship/web/vercel.json" --meta "githubCommitSha=$sha" \
  --meta "releaseRecipeSha256=$recipe_sha" --meta "releaseArtifactSha256=$artifact_sha"
# Stop unless dry target/path/member hashes and the reviewed artifact still agree.
inventory_output "$admin/output-inventory.before-upload.json"
cmp "$admin/output-inventory.json" "$admin/output-inventory.before-upload.json"
test "$(sha256sum "$admin/output-inventory.before-upload.json" | cut -d' ' -f1)" = "$artifact_sha"
# ONLY after exact-artifact,one-upload/runtime/admission approval;consume receipt before invocation.
node "$cli" deploy --prebuilt --archive=tgz --json --no-wait --prod --skip-domain \
  --scope roomas-projects --project prj_dqIeatR9h5QgnM2qxNdQn1aE2GU5 --cwd "$ship" \
  --local-config "$ship/web/vercel.json" --meta "githubCommitSha=$sha" \
  --meta "releaseRecipeSha256=$recipe_sha" --meta "releaseArtifactSha256=$artifact_sha"
```

No --env/--build-env,--verify,--force,source deployment,fallback or retry. Confirm immutable ID,
Production target/no domain assignment,actual frontend resources and available uploaded identifiers.
Before owner SSO smoke,require anonymous root/robots/sitemap denial. Then perform the separately
approved single providers POST through the candidate using existing UI/route with synthetic inputs;
account for automatic UI load,never log secret/cookie values. Success plus unchanged env/pin metadata
and unchanged backendConfig code establishes genuine runtime auth/configuration,not local placeholders.
Run only the remaining bounded hosted route/header/indexing/byte and intercepted interview checks.

Stop on any mandatory failure. No promotion or recovery command is authorised by this procedure.
All four existing rejected candidates stay excluded. Any future promotion requires a later exact-ID
approval and fresh pre/post checks of the intended previous Production/recovery deployment.
