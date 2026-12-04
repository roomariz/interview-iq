"""Frontend-only source, credential and deployment guards; no hosted requests."""

from pathlib import Path
import importlib.util
import subprocess

import pytest

from tests.test_vercel_deployment_script import PWSH, run_script, verification_directory

ROOT = Path(__file__).resolve().parents[1]


@pytest.mark.skipif(not PWSH, reason="PowerShell 7 required for deployment-script verification")
@pytest.mark.parametrize("dirty_source", [False, True], ids=["committed-source", "reviewed-patch"])
def test_frontend_only_reviewed_manifest_secret_and_single_deployment_guards(dirty_source):
    with verification_directory("frontend-guards-") as work:
        arguments = [str(ROOT / "tests/vercel_frontend_recovery_checks.ps1"), "-Root", str(ROOT), "-Work", work]
        result = run_script([*arguments, *(["-DirtySource"] if dirty_source else [])])
        assert result.returncode == 0, result.stdout + result.stderr
        assert "frontend-only recovery assertions" in result.stdout


@pytest.mark.parametrize("arguments", [["-Apply"], ["-ApprovedPlanHash", "0" * 64],
                                      ["-ResumeFrontendId", "dpl_Existing"]])
@pytest.mark.skipif(not PWSH, reason="PowerShell 7 required for deployment-script verification")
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


@pytest.mark.skipif(not PWSH, reason="PowerShell 7 required for deployment-script verification")
def test_absolute_loader_uses_file_url_before_module_import(tmp_path):
    loader = tmp_path / "loader with spaces.mjs"
    loader.write_text("globalThis.verifierLoaderReady = true;\n")
    driver = tmp_path / "bootstrap.ps1"
    driver.write_text("param([string]$Loader)\n"
                      "$loaderUrl=[Uri]::new((Resolve-Path -LiteralPath $Loader).Path).AbsoluteUri\n"
                      "& node --import $loaderUrl --input-type=module -e "
                      "'if (globalThis.verifierLoaderReady !== true) process.exit(1);'\n"
                      "exit $LASTEXITCODE\n")
    result = subprocess.run([PWSH, "-NoProfile", "-File", str(driver), str(loader)], cwd=ROOT, capture_output=True,
                            text=True, timeout=30)
    assert result.returncode == 0, "Local file-URL verifier bootstrap failed"


@pytest.mark.parametrize("existing_parent", [False, True], ids=["fresh-checkout", "preserved-evidence"])
def test_verification_directory_creates_parent_and_preserves_existing_evidence(tmp_path, monkeypatch, existing_parent):
    from tests import test_vercel_deployment_script as scripts

    monkeypatch.setattr(scripts, "ROOT", tmp_path)
    parent = tmp_path / ".verification-local"
    evidence = parent / "receipt.json"
    if existing_parent:
        parent.mkdir()
        evidence.write_text("preserved fixture evidence")
    with scripts.verification_directory("isolated-check-") as work:
        temporary = Path(work)
        assert temporary.is_dir() and temporary.parent == parent
    assert not temporary.exists()
    if existing_parent:
        assert evidence.read_text() == "preserved fixture evidence"
