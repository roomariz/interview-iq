## Verify with synthetic inputs

Use the project Python environment and installed frontend dependencies. Tests mock provider work and block external Python networking. No provider key or paid inference is needed. Browser fixtures start owned local services and shut them down after the suite.

From the repository root:

```bash
.venv/Scripts/python.exe scripts/check_dependency_manifests.py
.venv/Scripts/python.exe -m pip check
.venv/Scripts/python.exe -m ruff check .
.venv/Scripts/python.exe -m pytest
```

From web/:

```bash
npm run docs:check
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run docs:output-check
```

## What each layer establishes

Python regressions exercise validation, relevance, grounding, provider routing and resource controls. Node tests cover session transitions, presentation, proxy privacy and cross-language payload compatibility. Playwright checks actual rendered routes and synthetic interview workflows. Documentation checks validate approved content hashes, safe Markdown, source references, links and generated publication membership.

Set PYTHON to the absolute project interpreter path for cross-language tests if required. Browser installation and local sandbox permissions are separate prerequisites. A skipped external Redis test is not a passed Redis lifecycle test. Preserve failed environmental attempts and distinguish them from assertion failures.

## Evidence discipline

Record command, source/content revision, runtime, result counts, skips and limitations. Screenshots prove a rendered state, not AI quality. Automated accessibility results do not replace assistive-technology review. Local production-build timing is not real-user performance.

See [conventions](/docs/development/conventions-and-contributing) and [revision semantics](/docs/resources/revisions).
