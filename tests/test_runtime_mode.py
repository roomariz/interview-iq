"""Mock disclosure comes from the installed backend overlay, never user input."""

import sys
from types import SimpleNamespace

from fastapi.testclient import TestClient
import pytest

from api.index import app
from api.runtime_mode import mock_mode


@pytest.mark.parametrize("module", ["mock_preview", "deployment.mock_preview"])
def test_installed_overlay_is_recognised(monkeypatch, module):
    monkeypatch.delitem(sys.modules, "mock_preview", raising=False)
    monkeypatch.delitem(sys.modules, "deployment.mock_preview", raising=False)
    assert mock_mode() is False
    monkeypatch.setitem(sys.modules, module, SimpleNamespace(INSTALLED=False))
    assert mock_mode() is False
    monkeypatch.setitem(sys.modules, module, SimpleNamespace(INSTALLED=True))
    assert mock_mode() is True


@pytest.mark.parametrize("mocked", [False, True])
def test_context_and_catalogue_report_server_mode(monkeypatch, mocked):
    monkeypatch.setenv("APP_ENV", "test")
    monkeypatch.setenv("BACKEND_API_SECRET", "runtime-mode-secret")
    monkeypatch.setenv("BACKEND_RATE_BACKEND", "memory")
    monkeypatch.setenv("BACKEND_RATE_LIMIT", "1000")
    monkeypatch.delenv("BACKEND_VISITOR_SIGNING_KEY", raising=False)
    monkeypatch.delenv("VERCEL", raising=False)
    monkeypatch.setattr("api.interview.mock_mode", lambda: mocked)
    app.middleware_stack = None
    headers = {"Authorization": "Bearer runtime-mode-secret"}
    with TestClient(app) as client:
        for action, body in [("providers", {}), ("context", {"role": "Backend Engineer"})]:
            response = client.post("/api/interview/" + action, json=body, headers=headers)
            assert response.status_code == 200
            assert response.json()["mock_mode"] is mocked
        forged = client.post("/api/interview/context", json={"role": "Backend Engineer", "mock_mode": False}, headers=headers)
        assert forged.status_code == 422
