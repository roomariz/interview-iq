"""Frontend-only source, credential and deployment guards; no hosted requests."""

from pathlib import Path
import importlib.util
import subprocess
import tempfile

import pytest

from tests.test_vercel_deployment_script import run_script

ROOT = Path(__file__).resolve().parents[1]


def test_frontend_only_reviewed_manifest_secret_and_single_deployment_guards():
    with tempfile.TemporaryDirectory(prefix="frontend-guards-", dir=ROOT / ".verification-local") as work:
        result = run_script([str(ROOT / "tests/vercel_frontend_recovery_checks.ps1"), "-Root", str(ROOT), "-Work", work])
        assert result.returncode == 0, result.stdout + result.stderr
        assert "frontend-only recovery assertions" in result.stdout


@pytest.mark.parametrize("arguments", [["-Apply"], ["-ApprovedPlanHash", "0" * 64],
                                      ["-ResumeFrontendId", "dpl_Existing"]])
def test_frontend_recovery_invalid_modes_stop_before_network(arguments):
    result = run_script([str(ROOT / "scripts/recover-vercel-frontend.ps1"), *arguments])
    assert result.returncode == 1
    assert "[Blocked]" in result.stdout


@pytest.mark.parametrize("content", [b"ordinary client code", b"BACKEND_PROTECTION_BYPASS_SECRET", b"synthetic-private-canary"])
def test_public_asset_privacy_rejects_configuration_and_values(tmp_path, content):
    spec = importlib.util.spec_from_file_location("asset_privacy", ROOT / "scripts/vercel/verify_browser_assets.py")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    (tmp_path / "client.js").write_bytes(content)
    if content == b"ordinary client code":
        assert module.check(tmp_path, ["synthetic-private-canary"]) == 1
    else:
        with pytest.raises(ValueError, match="private_configuration_in_public_assets"):
            module.check(tmp_path, ["synthetic-private-canary"])


def test_windows_absolute_loader_uses_file_url_before_typescript_import():
    command = "$loaderUrl=[Uri]::new((Join-Path (Get-Location).Path 'web/node_modules/tsx/dist/loader.mjs')).AbsoluteUri; " \
              "& node --import $loaderUrl --input-type=module -e \"import { backendConfig } from './web/lib/proxy.ts'; " \
              "if (typeof backendConfig !== 'function') process.exit(1);\"; exit $LASTEXITCODE"
    result = subprocess.run(["pwsh", "-NoProfile", "-Command", command], cwd=ROOT, capture_output=True,
                            text=True, timeout=30)
    assert result.returncode == 0, "Local TypeScript verifier bootstrap failed"
