"""Existing-provider selection, user-key privacy and request isolation."""

import asyncio
from unittest.mock import Mock

from fastapi.testclient import TestClient
import pytest

from api.index import app
from config import settings
from config.provider_selection import CURRENT, Selection, model_options, selected_model
from interview_app_backend.llm import client as llm, provider_clients
from interview_app_backend.llm.ollama_client import OllamaCloudClient

KEY = "synthetic-user-key"
HEADERS = {"Authorization": "Bearer provider-test-secret", "X-Interview-Provider-Key": KEY}


@pytest.fixture
def api(monkeypatch):
    monkeypatch.setenv("APP_ENV", "test")
    monkeypatch.setenv("BACKEND_API_SECRET", "provider-test-secret")
    monkeypatch.setenv("BACKEND_RATE_BACKEND", "memory")
    monkeypatch.setenv("BACKEND_RATE_LIMIT", "1000")
    monkeypatch.delenv("BACKEND_VISITOR_SIGNING_KEY", raising=False)
    monkeypatch.delenv("VERCEL", raising=False)
    app.middleware_stack = None
    with TestClient(app) as client:
        yield client
    assert CURRENT.get() is None


def choice(provider="google"):
    return {"provider": provider, "model": model_options()[provider][0]}


def test_catalogue_contains_only_existing_models_and_no_keys(api):
    response = api.post("/api/interview/providers", json={}, headers={"Authorization": HEADERS["Authorization"]})
    assert response.status_code == 200
    data = response.json()
    assert {item["provider"]: item["models"] for item in data["providers"]} == model_options()
    assert data["allow_api_key"] is True
    assert KEY not in response.text


@pytest.mark.parametrize("provider", ["google", "open-router", "ollama", "grok"])
def test_context_uses_selected_provider_model_without_echoing_key(api, provider):
    response = api.post("/api/interview/context", json={"role": "Backend Engineer", **choice(provider)}, headers=HEADERS)
    assert response.status_code == 200
    assert response.json()["provider"] == provider
    assert response.json()["model"] == choice(provider)["model"]
    assert KEY not in response.text


@pytest.mark.parametrize("selection", [
    {"provider": "new-provider", "model": "new-model"},
    {"provider": "google", "model": "unapproved-model"},
    {"provider": "google", "model": settings.OLLAMA_MODEL},
    {"provider": "", "model": settings.GOOGLE_MODEL},
])
def test_unapproved_or_mismatched_selection_is_rejected(api, selection):
    response = api.post("/api/interview/context", json={"role": "Backend Engineer", **selection}, headers=HEADERS)
    assert response.status_code == 422
    assert KEY not in response.text


@pytest.mark.parametrize("key", ["", "contains spaces", "x" * 513])
def test_personal_selection_requires_valid_own_key(api, key):
    response = api.post("/api/interview/context", json={"role": "Backend Engineer", **choice()},
                        headers={**HEADERS, "X-Interview-Provider-Key": key})
    assert response.status_code == 422


def test_hosted_provider_override_remains_disabled(api, monkeypatch):
    monkeypatch.setattr("api.provider_selection.custom_selection_allowed", lambda: False)
    response = api.post("/api/interview/context", json={"role": "Backend Engineer", **choice()}, headers=HEADERS)
    assert response.status_code == 422


def test_google_uses_personal_key_and_associated_model(monkeypatch):
    sdk = Mock()
    sdk.chat.completions.create.return_value = Mock(
        choices=[Mock(finish_reason="stop", message=Mock(content="YES"))])
    factory = Mock(return_value=sdk)
    monkeypatch.setattr(provider_clients, "create_google_client", factory)
    monkeypatch.setattr(settings, "LLM_PROVIDER", "ollama")
    token = CURRENT.set(Selection(**choice(), api_key=KEY))
    try:
        assert llm.call_llm("Relevant?", llm.get_openrouter_client(), task="evaluation.relevance_check") == "YES"
        factory.assert_called_once_with(KEY)
        assert sdk.chat.completions.create.call_args.kwargs["model"] == settings.GOOGLE_MODEL
        sdk.responses.create.assert_not_called()
    finally:
        CURRENT.reset(token)


def test_selected_openrouter_model_is_not_replaced_by_default_chain(monkeypatch):
    sdk = Mock()
    sdk.responses.create.return_value = {"output_text": "YES"}
    model = settings.FREE_MODELS[-1]
    token = CURRENT.set(Selection("open-router", model, KEY))
    try:
        assert llm.call_llm("Relevant?", sdk) == "YES"
        assert sdk.responses.create.call_args.kwargs["model"] == model
        assert llm.get_last_llm_call_metadata()["provider"] == "open-router"
    finally:
        CURRENT.reset(token)


def test_selected_openrouter_failure_keeps_model_and_provider():
    sdk = Mock()
    sdk.responses.create.side_effect = RuntimeError("404 unavailable")
    model = settings.FREE_MODELS[-1]
    token = CURRENT.set(Selection("open-router", model, KEY))
    try:
        with pytest.raises(RuntimeError):
            llm.call_llm("prompt", sdk)
        sdk.responses.create.assert_called_once()
        assert sdk.responses.create.call_args.kwargs["model"] == model
        assert llm.get_last_llm_call_metadata()["provider"] == "open-router"
    finally:
        CURRENT.reset(token)


def test_personal_ollama_failure_does_not_switch_provider(monkeypatch):
    monkeypatch.setattr(settings, "OLLAMA_FALLBACK_TO_OPENROUTER", True)
    factory = Mock()
    monkeypatch.setattr(llm, "create_openrouter_client", factory)
    monkeypatch.setattr(OllamaCloudClient, "call", Mock(side_effect=RuntimeError("http_402")))
    token = CURRENT.set(Selection(**choice("ollama"), api_key=KEY))
    try:
        sdk = llm.get_openrouter_client()
        assert sdk.api_key == KEY
        with pytest.raises(RuntimeError, match="http_402"):
            llm.call_llm("prompt", sdk)
        factory.assert_not_called()
    finally:
        CURRENT.reset(token)


def test_concurrent_selections_remain_isolated_through_worker_contexts():
    async def operation(provider, key):
        selection = Selection(**choice(provider), api_key=key)
        token = CURRENT.set(selection)
        try:
            await asyncio.sleep(0)
            return await asyncio.to_thread(lambda: (CURRENT.get(), selected_model("default")))
        finally:
            CURRENT.reset(token)

    async def run():
        return await asyncio.gather(operation("google", "first-key"), operation("ollama", "second-key"))

    first, second = asyncio.run(run())
    assert (first[0].provider, first[0].api_key, first[1]) == ("google", "first-key", settings.GOOGLE_MODEL)
    assert (second[0].provider, second[0].api_key, second[1]) == ("ollama", "second-key", settings.OLLAMA_MODEL)
    assert "first-key" not in repr(first[0])
    assert CURRENT.get() is None


def test_question_excludes_selection_from_business_arguments_and_sanitises_errors(api, monkeypatch, caplog):
    from interview_app_backend.services import question_service

    def generate(**kwargs):
        assert "provider" not in kwargs and "model" not in kwargs
        assert CURRENT.get().api_key == KEY
        raise RuntimeError(f"Synthetic provider failure: {KEY}")

    monkeypatch.setattr(question_service, "get_next_question_for_session", generate)
    response = api.post("/api/interview/question", json={"role": "Backend Engineer", **choice()}, headers=HEADERS)
    assert response.status_code == 502
    assert KEY not in response.text and KEY not in caplog.text


def test_real_evaluation_pipeline_uses_selected_google_key_for_every_stage(api, monkeypatch):
    import json
    from deployment.mock_preview import _output

    calls = []
    monkeypatch.setattr(provider_clients, "create_google_client", lambda key: Mock(api_key=key))

    def transport(sdk, request, task):
        calls.append((sdk.api_key, request["model"], task))
        value = _output(task, request["input"])
        return {"output_text": value if isinstance(value, str) else json.dumps(value)}

    monkeypatch.setattr(llm, "call_google_chat", transport)
    response = api.post("/api/interview/evaluate", headers=HEADERS, json={**choice(),
        "question": "How would you diagnose a slow service?",
        "answer": "I would measure request latency, identify the bottleneck and verify the change with representative traffic."})
    assert response.status_code == 200
    assert response.json()["scores"]["relevance"] == 7
    assert response.json()["evaluation_pipeline"]["grounded"]
    assert {task for _, _, task in calls} >= {"evaluation.relevance_check", "evaluation.scoring", "evaluation.evidence_extraction"}
    assert all(key == KEY and model == settings.GOOGLE_MODEL for key, model, _ in calls)
    assert KEY not in response.text
