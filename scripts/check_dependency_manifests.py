"""Fail when independently installable backend manifests drift."""

from pathlib import Path
import sys
import tomllib

ROOT = Path(__file__).resolve().parents[1]


def check():
    project = tomllib.loads((ROOT / "pyproject.toml").read_text())
    manifest = (ROOT / "requirements-backend.txt").read_text().splitlines()
    assert project["project"]["requires-python"] == ">=3.12,<3.13"
    assert set(manifest) == set(project["project"]["dependencies"]), "Backend pins differ"
    assert (ROOT / "requirements.txt").read_text().strip() == "-r requirements-backend.txt"
    assert (ROOT / ".python-version").read_text().strip() == "3.12"
    assert sys.version_info[:2] == (3, 12), "Python 3.12 is required"
    print("Backend manifests and Python 3.12 runtime agree.")


if __name__ == "__main__":
    check()
