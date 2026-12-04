"""Hosted personal-key opt-in preserves production controls and overlay locks."""

import sys
from types import SimpleNamespace
from unittest.mock import AsyncMock

from fastapi.testclient import TestClient
import pytest

from api.configuration import BackendConfig
from api.index import app
from config import settings
from config.provider_selection import custom_selection_allowed, model_options
from shared.visitor_identity import issue


@pytest.fixture
def hosted(monkeypatch):
    values = {
        "APP_ENV": "production", "VERCEL": "1", "BACKEND_ALLOW_SESSION_API_KEYS": "true",
        "BACKEND_API_SECRET": "synthetic-auth-" * 3, "BACKEND_VISITOR_SIGNING_KEY": "synthetic-signing-" * 3,
        "BACKEND_RATE_BACKEND": "redis", "UPSTASH_REDIS_REST_URL": "https://redis.invalid",
        "UPSTASH_REDIS_REST_TOKEN": "synthetic-redis", "BACKEND_RATE_NAMESPACE": "hosted-test",
    }
    for key, value in values.items():
        monkeypatch.setenv(key, value)
    for name in ("OPENROUTER_API_KEY", "OLLAMA_API_KEY", "GOOGLE_API_KEY", "XAI_API_KEY"):
        monkeypatch.setattr(settings, name, "")
    monkeypatch.setattr(settings, "OLLAMA_FALLBACK_TO_OPENROUTER", False)
    app.middleware_stack = None
    yield values


def test_hosted_opt_in_keeps_redis_identity_and_secret_mandatory(hosted, monkeypatch):
    assert custom_selection_allowed()
    assert BackendConfig.load().rate_backend == "redis"
    for name, value in [("BACKEND_RATE_BACKEND", "memory"), ("BACKEND_VISITOR_SIGNING_KEY", ""),
                        ("BACKEND_API_SECRET", "short"), ("UPSTASH_REDIS_REST_TOKEN", "")]:
        with monkeypatch.context() as change:
            change.setenv(name, value)
            with pytest.raises(ValueError):
                BackendConfig.load()


@pytest.mark.parametrize("flag", ["", "false", "TRUE"])
def test_hosted_default_denies_personal_keys_and_requires_service_credentials(hosted, monkeypatch, flag):
    monkeypatch.setenv("BACKEND_ALLOW_SESSION_API_KEYS", flag)
    assert not custom_selection_allowed()
    with pytest.raises(ValueError, match="Provider configuration"):
        BackendConfig.load()


@pytest.mark.parametrize("name,flag", [("mock_preview", "INSTALLED"), ("deployment.mock_preview", "INSTALLED"),
                                      ("free_model_transport", "_installed"),
                                      ("deployment.free_model_transport", "_installed")])
def test_restricted_overlays_ignore_hosted_opt_in(hosted, monkeypatch, name, flag):
    monkeypatch.setitem(sys.modules, name, SimpleNamespace(**{flag: True}))
    assert not custom_selection_allowed()
    with pytest.raises(ValueError, match="Provider configuration"):
        BackendConfig.load()


def test_hosted_requests_need_personal_selection_auth_identity_and_redis(hosted, monkeypatch, caplog):
    ingress = AsyncMock(return_value=0)
    acquire = AsyncMock(return_value=(0, 0))
    finish = AsyncMock()
    monkeypatch.setattr("api.rate_limit.RateLimiter.retry_after", ingress)
    monkeypatch.setattr("api.admission.Admission.acquire", acquire)
    monkeypatch.setattr("api.admission.Admission.finish", finish)
    headers = {"Authorization": "Bearer " + hosted["BACKEND_API_SECRET"],
               "X-Interview-Visitor": issue(hosted["BACKEND_VISITOR_SIGNING_KEY"])}
    body = {"role": "Engineer", "provider": "google", "model": model_options()["google"][0]}
    key = "synthetic-personal-key"
    with TestClient(app) as client:
        catalogue = client.post("/api/interview/providers", json={}, headers=headers).json()
        assert catalogue["allow_api_key"] and catalogue["api_key_required"]
        assert client.post("/api/interview/context", json={"role": "Engineer"}, headers=headers).status_code == 422
        assert client.post("/api/interview/context", json=body, headers=headers).status_code == 422
        selected = {**headers, "X-Interview-Provider-Key": key}
        response = client.post("/api/interview/context", json=body, headers=selected)
        assert response.status_code == 200
        assert response.json()["model"] == body["model"]
        assert key not in response.text and key not in caplog.text
        before_rejections = ingress.await_count
        rejected_auth = client.post("/api/interview/context", json=body,
                                    headers={**selected, "Authorization": "Bearer wrong"})
        assert rejected_auth.status_code == 401
        assert rejected_auth.json()["error"]["code"] == "unauthorised"
        rejected_visitor = client.post("/api/interview/context", json=body,
                                       headers={**selected, "X-Interview-Visitor": "forged"})
        assert rejected_visitor.status_code == 401
        assert rejected_visitor.json()["error"]["code"] == "visitor_identity"
        assert ingress.await_count == before_rejections
        ingress.return_value = 10
        assert client.post("/api/interview/context", json=body, headers=selected).status_code == 429
        ingress.side_effect = RuntimeError("Redis unavailable")
        redis_failure = client.post("/api/interview/context", json=body, headers=selected)
        assert redis_failure.status_code == 503
        assert redis_failure.json()["error"]["code"] == "rate_service"
    assert acquire.await_count == finish.await_count == 4
