## Prerequisites

Use Python 3.12, Node.js 24.x, npm and Git. Python is constrained to 3.12 by the backend manifests; Node 22 instructions in earlier documents are obsolete. Check the actual shell executables before installing. The commands below use PowerShell on Windows.

```bash
python --version
node --version
npm --version
python -m venv .venv
.venv/Scripts/python.exe -m pip install -r requirements-dev.txt
.venv/Scripts/python.exe scripts/check_dependency_manifests.py
.venv/Scripts/python.exe -m pip check
```

In a second terminal, install frontend dependencies from the lockfile:

```bash
cd web
npm ci
npm run docs:check
npm run typecheck
```

On POSIX systems, use `.venv/bin/python` for the interpreter path. Keep the same runtime versions and requirements. Network/package-registry access is needed for a fresh install; a populated local environment is not proof of clean-install reproducibility.

## Dependency ownership

Backend runtime pins live in pyproject.toml and requirements-backend.txt and must agree. requirements.txt includes backend requirements; requirements-dev.txt supplies test/lint tools. Frontend packages belong in web/package.json and its lockfile. Do not add a package based on an assumed import.

## Verify the environment

Run pip check, the manifest checker, frontend lint/typecheck and relevant tests. If an install fails because a registry is unreachable, retain the actual error and avoid reporting the environment as freshly verified. Dependency security audit findings require review, not an uncontrolled force upgrade.

Continue with [environment configuration](/docs/development/environment) and [local workflow](/docs/development/frontend-and-backend).
