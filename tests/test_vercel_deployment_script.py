"""Local PowerShell deployment safety checks; subprocess providers are synthetic."""

import os
import json
from pathlib import Path
import re
import shutil
import subprocess
import tempfile

import pytest

from shared.visitor_identity import validate

ROOT = Path(__file__).resolve().parents[1]
PWSH = shutil.which("pwsh")
pytestmark = pytest.mark.skipif(not PWSH, reason="PowerShell 7 required for deployment-script verification")


def run_script(arguments):
    environment = dict(os.environ, GIT_CONFIG_COUNT="0")
    return subprocess.run([PWSH, "-NoProfile", "-File", *arguments], cwd=ROOT, env=environment,
                          capture_output=True, text=True, timeout=120)


def verification_directory(prefix):
    parent = ROOT / ".verification-local"
    parent.mkdir(parents=True, exist_ok=True)
    return tempfile.TemporaryDirectory(prefix=prefix, dir=parent)


def test_powershell_transport_contexts_secrets_recovery_and_inference_guards():
    with verification_directory("vercel-checks-") as work:
        result = run_script([str(ROOT / "tests/vercel_script_checks.ps1"), "-Root", str(ROOT), "-Work", work])
        assert result.returncode == 0, result.stdout + result.stderr
        assert "deployment-script assertions" in result.stdout
        assert len(validate((Path(work) / "visitor.txt").read_text().strip(), "b" * 64)) == 64


@pytest.mark.parametrize("arguments", [["-Apply"], ["-Apply", "-Offline"], ["-PrepareSecrets", "-Offline"],
                                      ["-VerifyBackendOnly"],
                                      ["-VerifyBackendOnly", "-ResumeBackendId", "dpl_Existing", "-Apply"],
                                      ["-VerifyBackendOnly", "-ResumeBackendId", "dpl_Existing", "-PrepareSecrets"]])
def test_invalid_execution_modes_stop_before_network_or_secrets(arguments):
    result = run_script([str(ROOT / "scripts/deploy-vercel.ps1"), *arguments])
    assert result.returncode == 1
    assert "[Blocked]" in result.stdout


def test_offline_dry_run_never_executes_cli_and_cannot_authorise_deployment():
    with verification_directory("vercel-offline-") as work:
        cli = Path(work) / "never.js"
        cli.write_text('throw new Error("Dry-run executed the CLI");')
        result = run_script([str(ROOT / "scripts/deploy-vercel.ps1"), "-DryRun", "-Offline",
                             "-StateDirectory", work, "-VercelCliPath", str(cli)])
        assert result.returncode == 0, result.stdout + result.stderr
        assert "No remote changes" in result.stdout
        assert '"hostedVerified": false' in (Path(work) / "plan.json").read_text()
        assert not (Path(work) / "receipt.json").exists()


def test_safe_status_categories_and_existing_backend_only_recovery():
    with verification_directory("vercel-recovery-") as work:
        result = run_script([str(ROOT / "tests/vercel_recovery_checks.ps1"), "-Root", str(ROOT), "-Work", work])
        assert result.returncode == 0, result.stdout + result.stderr
        assert "safe diagnostic/recovery assertions" in result.stdout


def test_online_plan_and_approval_fail_closed_with_synthetic_cli():
    projects = json.loads((ROOT / "scripts/vercel/projects.json").read_text())
    with verification_directory("vercel-approval-") as work:
        cli = Path(work) / "synthetic-cli.js"
        marker = Path(work) / "unauthorised-mutation.txt"
        cli.write_text("const projects=" + json.dumps(projects) + ";const marker=" + json.dumps(str(marker)) + ";" + r'''
const args = process.argv.slice(2);
if (args[0] === '--version') { process.stdout.write('66.5.0'); process.exit(0); }
const path = args[1].split('?')[0];
const method = args[args.indexOf('--method') + 1];
if (method !== 'GET') { require('fs').writeFileSync(marker, method); process.exit(99); }
let data;
if (path.startsWith('/v2/teams/')) data = {id: projects.teamId, slug: projects.scope, billing: {plan:'hobby'}};
else if (path === '/v2/user') data = {user:{id:'synthetic-user'}};
else {
  const role = path.includes(projects.backend.id) ? 'backend' : 'frontend';
  const project = projects[role];
  data = path.endsWith('/env') ? {envs:[]} : {...project.settings, id:project.id, name:project.name,
    accountId:projects.teamId, ssoProtection:{deploymentType:'all_except_custom_domains'},
    targets:{production:{id:'dpl_SyntheticProduction'+role}}};
}
process.stdout.write(JSON.stringify(data));
''')
        base = [str(ROOT / "scripts/deploy-vercel.ps1"), "-StateDirectory", work, "-VercelCliPath", str(cli)]
        planned = run_script([*base, "-DryRun"])
        assert planned.returncode == 0, planned.stdout + planned.stderr
        approved = re.search(r"Approval hash: ([a-f0-9]{64})", planned.stdout).group(1)
        wrong = run_script([*base, "-Apply", "-ApprovedPlanHash", "0" * 64])
        assert wrong.returncode == 1 and "[Blocked]" in wrong.stdout
        without_inputs = run_script([*base, "-Apply", "-ApprovedPlanHash", approved])
        assert without_inputs.returncode == 1
        assert not marker.exists()
        assert not (Path(work) / "receipt.json").exists()
