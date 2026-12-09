# Audit verification log

Snapshot: `1b4bde7dd1079cf4fd814312245eec39d48cfeec`; 4 December 2026.

## Scope

Local read-only inspection; only this audit directory is written. No application execution against hosted services, deployment, cloud changes, credential inspection or live inference. No existing evidence is overwritten.

## Initial commands

| Command | Exit | Actual result |
|---|---|---|
| `git status --short` | 0 | Empty before work. |
| `git rev-parse HEAD` | 0 | Snapshot above. |
| `git log -18 --format=... --date=short`; `git shortlog -sne HEAD` | 0 | 30 reachable commits attributed to two author-name variants; metadata is not proof of sole authorship. |
| Python tracked-file/document inventory | 1 initially; 0 after UTF-8 output | Initial console encoding failure; corrected using `PYTHONIOENCODING=utf-8`, no repository change. |

## Current checks

The following checks ran locally. Initial shell group exit 0 applies to the combined version/manifest/pip/Ruff invocation; individual numeric exits were not separately captured, but each tool printed its explicit successful result. No test is inferred passed from an empty log.

| Actual command/check | Exit / result | Scope |
|---|---|---|
| `.venv/Scripts/python.exe --version`; `node --version`; `npm --version`; `$PSVersionTable.PSVersion.ToString()` | Group 0; Python 3.12.7, Node 24.18.0, npm 11.16.0, PowerShell 7.6.9 | Installed environment, no install attempted. |
| `.venv/Scripts/python.exe scripts/check_dependency_manifests.py` | Group 0; “Backend manifests and Python 3.12 runtime agree.” | Exact backend dependency sets, Python constraint/version and requirements inclusion. |
| `.venv/Scripts/python.exe -m pip check` | Group 0; “No broken requirements found.” | Installed package consistency only; no vulnerability-advisory lookup. |
| `.venv/Scripts/python.exe -m ruff check . --no-cache` | Group 0; “All checks passed!” | Repository Python lint; no cache write. |
| `ast.parse` over every `git ls-files` Python path | Parsing succeeded for 195 files | Syntax only, no imports/provider calls; `PYTHONIOENCODING=utf-8`. |
| JSON parse of `web/package.json` and `web/package-lock.json` | 0; lockfileVersion 3; dependencies/devDependencies/engines equal | Root metadata agreement, not fresh npm resolution or transitive advisory audit. |
| Markdown local path scan | Findings produced; 36 broken occurrences/32 destination strings / one file | 468 link/image occurrences in 99 tracked Markdown files; external URLs excluded. |
| Local fragment scan | 0; 3 applicable fragments checked, no candidate mismatch | Only fragments whose target file exists; no duplicate broken-path count. |
| Text/line inventory | 0; 371 text files, 35,969 lines; two oversized Markdown documents | 386 tracked files including 15 images; original content unchanged. |
| PowerShell parser over `git ls-files '*.ps1'` | 0; 16 scripts, zero parser errors | `[System.Management.Automation.Language.Parser]::ParseFile`; does not run operators. |
| `node --check scripts/vercel/verify_frontend_preview.mjs`; `node --check web/eslint.config.mjs` | 0 | Both tracked MJS files; no module execution/browser launch. |
| Selected accepted frontend SHA-256 comparison | 0; 18 entries checked, zero mismatches | Recovery plan `source.manifest`, filters match `scripts/vercel/production.ps1:Get-ReleaseEvidence`. |
| `git diff --name-only 71c4c0d559899a8e25c895c628fb8bb2bf19e405 HEAD -- api config interview_app_backend shared vercel.json pyproject.toml requirements-backend.txt` | 0; empty output | Backend source/config/contracts unchanged from accepted base. |
| Safe selected receipt fields | 0;`passed=true`, backend/frontend IDs match recovery report | `.verification-local/frontend-bypass-recovery/result.json`; no private values printed. |
| Audit concrete root-qualified source paths | 0;293 reference occurrences checked, zero missing before final additions | Abbreviations/globs not counted; final pass also checks new report links. |
| Explicit test-case reference check using AST | 0;14 distinct named cases exist | Five class-based references corrected to include their test class. |
| `git diff --check`; `git status --short`; `git branch --show-current` | 0;no tracked diff; only `doc/audit/`; branch `frontend-update` | Further final scope check follows. |

## Focused current-snapshot tests

Executed after reviewing historical evidence, to verify the material progression, verdict/confidence and request-key claims at current HEAD. External Python sockets are blocked by `tests/conftest.py`; tests use synthetic providers and Redis transport. `PYTHONDONTWRITEBYTECODE=1` and `-p no:cacheprovider` prevent normal repository bytecode/pytest-cache writes.

```powershell
.venv/Scripts/python.exe -B -m pytest -p no:cacheprovider tests/test_single_question_steps.py tests/test_performance_reliability_separation.py tests/test_provider_selection.py tests/test_hosted_provider_selection.py tests/test_network_isolation.py -q --tb=short
```

**Actual:** exit 0, **52 passed**, two dependency deprecation warnings, 3.20 seconds. No skips/deselections reported in this selected run. Warnings concern Starlette TestClient/httpx and the AnyIO BlockingPortal alias. This is a focused run, not the complete backend suite or a live quality evaluation.

## Historical evidence recovered before new checks

| Record | Recorded result | Relevance to audited snapshot |
|---|---|---|
| `doc/frontend-cleanup-acceptance.md`, base `8b3f21012f79d02ef8b076667796df038de0b317` plus described closure edits | 574 passed, 30 skipped, 3 deselected; historical 24 Node tests / 18 final browser cases | Historical migration acceptance; current additions mean totals are not the current complete suite. |
| `doc/vercel-preparation-verification.md` | 607 passed, 30 skipped, 3 deselected; 30 Node tests; 22 browser tests; lint/type/build success | Historical preparation results; do not aggregate with newer selected runs. |
| `doc/frontend-bypass-recovery.md` | 43 unique tests = 24 Python/tooling + 17 frontend + 2 browser; build/lint/types/privacy separate | Accepted recovery source unchanged in compared runtime paths; safe local receipt confirms IDs/pass. Hosted inference intercepted. |
| `doc/preview-completion-results.md` and local `backend-controls.json` | Historical bearer/visitor/catalogue, real Redis quota/lease gates; original frontend 401 stopped | Backend equivalence supports evidence reuse; later frontend recovery supersedes the failed frontend gate. No fresh Redis call here. |
| `doc/free-model-verification-execution.md`, `cef29b880de0e003aa83567eb9fd5a0c368e5bf6` | Hosted preflight passed; live verification stopped 429 | Failure/limitation retained; no success or free-route availability inferred. |
| `doc/production-readiness-report.md` / `production-release-runbook.md` | Three focused preparation tests; public bootstrap/docs observations; release prepared only | Does not establish successful Production release or present remote state. |
| Historical security/dependency reports | Point-in-time advisory scans and baseline failures/fixes | Fresh `pip check` is not a new advisory audit. No “zero current vulnerabilities” claim. |

Ignored receipts are local evidence, not automatically available in a fresh clone. Their presence/source hashes are useful but do not independently authenticate a cloud event. No raw secrets/credential stores were read or exported.

## Inspection failures and limitations

- Initial inventory hit Windows cp1252 `UnicodeEncodeError`; reran with UTF-8 output. A later update to an audit file also hit an implicit cp1252 read; corrected the audit-only update with explicit UTF-8. Existing files were not affected.
- `git submodule status` returned 66 because Git's shell could not create an MSYS named object (`0xC0000022`). Do not treat it as an empty successful result. Direct `git ls-tree HEAD .codex` shows an ordinary empty blob, not a gitlink; tracked inventory required no submodule traversal. No environment workaround/retry attempted.
- Some broad inspection outputs were truncated; material source/findings were subsequently reread in targeted batches. Mechanical inventory and explicit uncertainty labels do not imply every prose sentence was independently certified.
- No fresh install/network dependency resolution, full backend/frontend suite, TypeScript build or browser run. Existing accepted evidence was reviewed and source equivalence checked instead.
- Earlier acceptance records lack disposable Redis/Docker and fresh-install registry connectivity. Those prerequisites were not probed/retried; real Redis execution remains historical, not a fresh pass.
- No external URL availability, current vendor documentation/terms/prices/free-plan headroom, provider/model availability, legal proposition or latest remote Linux CI result verified.
- No current hosted request, inference, cloud mutation, deployment, secret installation/rotation, commit or push.

## Reproduction of static scans

From repository root, collect `git ls-files -z`. Decode tracked text with `utf-8-sig`; parse `.py` with `ast.parse`; parse JSON/TOML with the standard library. For Markdown, extract `!?\[[^\]\n]*\]\((<[^>]+>|[^)\n]+)\)`, exclude scheme URLs, URL-decode paths, resolve from the containing document and test existence. Check existing-target fragments against Markdown heading slugs; report broken paths separately. Line counts use `splitlines()` and the 250-line policy. Root-qualified audit references are checked against repository paths; named Python test cases are checked through AST class/function definitions.

This scanner is deliberately described with its limits: it is not a full Markdown renderer, external HTTP checker, secret scanner or semantic proof of every documentation assertion.


## Final quality and scope results

Final validation exited 0: ten requested reports; all within 250 lines; no trailing whitespace; 304 concrete root-qualified source-reference occurrences resolve; ten report navigation links resolve; all 35 original FR/NFR IDs and all 99 tracked Markdown dispositions present. Findings register counts agree: three high, seven medium, three low.

`git diff --exit-code` exited 0; `git diff --check` exited 0. `git status --short --untracked-files=all` exited 0 and listed exactly the ten new files in `doc/audit/2026-12-04/`. `git rev-parse HEAD` exited 0 and still returned the audited snapshot. No existing tracked file changed; reports remain uncommitted. Completeness and accuracy passes are documented in audit-progress-log.md.

## Resolved commit identifiers

`git rev-parse <short-id>` succeeded for each referenced change:

| Short reference | Full commit |
|---|---|
| `a6447e1` | `a6447e1bcfd8b69d286c4fb4ecc9af4c5b4bbfc3` |
| `9ee6810` | `9ee68105f50946dd2926706eb6a574280e02d288` |
| `c80cb7a` | `c80cb7a2150471d930c5d01b43cd9a552e025dc3` |
| `411763f` | `411763fe47b4c04a342a4f253f9fd32656776fc1` |
| `53e5428` | `53e54283d2ea42bc7cb544a24f6fecaef230989c` |
| `b879da8` | `b879da871c88715aeb4ff376904cf024ece9d398` |
| `977a777` | `977a7774664380989ae4b7b872874d861464731e` |
| `738a54f` | `738a54fe91ce58ad37dc0cbb9c16bd03119c662e` |
| `1b4bde7` | `1b4bde7dd1079cf4fd814312245eec39d48cfeec` |
