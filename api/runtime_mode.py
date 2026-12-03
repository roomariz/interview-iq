"""Server-owned disclosure for the existing permanent mocked artefact."""

import sys


def mock_mode() -> bool:
    return any(getattr(sys.modules.get(name), "INSTALLED", False)
               for name in ("mock_preview", "deployment.mock_preview"))
