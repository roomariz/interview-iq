"""Focused Production operator checks; no hosted traffic or provider calls."""

import os
from pathlib import Path
import shutil
import subprocess
import tempfile

import pytest

ROOT = Path(__file__).resolve().parents[1]
PWSH = shutil.which('pwsh')
pytestmark = pytest.mark.skipif(not PWSH, reason='PowerShell 7 required')


def run(*arguments):
    return subprocess.run([PWSH, '-NoProfile', '-File', *map(str, arguments)], cwd=ROOT,
                          env=dict(os.environ, GIT_CONFIG_COUNT='0'), capture_output=True,
                          text=True, timeout=30)


@pytest.mark.parametrize('arguments', [['-Apply'], ['-ApprovedPlanHash', '0' * 64]])
def test_missing_or_misplaced_approval_stops_before_cli(arguments):
    result = run(ROOT / 'scripts/release-production.ps1', *arguments)
    assert result.returncode == 1
    assert '[Blocked] Apply requires' in result.stdout


def test_production_scope_and_public_security_gates_with_synthetic_transport():
    parent = ROOT / '.verification-local'
    parent.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(prefix='production-tests-', dir=parent) as work:
        result = run(ROOT / 'tests/production_release_checks.ps1', '-Root', ROOT, '-Work', work)
    assert result.returncode == 0, result.stdout + result.stderr
    assert 'PASS: Production scope' in result.stdout
