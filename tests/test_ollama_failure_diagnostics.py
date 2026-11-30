"""Provider failure diagnostics expose categories, never prompts or credentials."""

import io
import logging
from unittest.mock import Mock

import pytest

from config import settings
from interview_app_backend.llm import ollama_client
from interview_app_backend.utils.private_logging import DiagnosticFormatter, PrivateFields, install


@pytest.mark.parametrize("status,reason", [(401, "authentication_failed"), (429, "rate_limited"),
                                         (200, "invalid_json_or_schema")])
def test_failures_keep_safe_reason_attempt_task_and_status(monkeypatch, status, reason):
    install()
    for name, value in {"OLLAMA_API_KEY": "private-key", "OLLAMA_HOST": "https://ollama.com",
                        "OLLAMA_MODEL": "test-model", "LLM_TIMEOUT": 10}.items():
        monkeypatch.setattr(settings, name, value)
    response = Mock(status_code=status)
    response.json.return_value = {"done": True, "message": {"content": "private invalid provider output"}}
    monkeypatch.setattr(ollama_client.requests, "post", Mock(return_value=response))
    monkeypatch.setattr(ollama_client, "pause", lambda *args: None)
    output = io.StringIO()
    handler = logging.StreamHandler(output)
    handler.addFilter(PrivateFields())
    handler.setFormatter(DiagnosticFormatter("%(message)s"))
    logger = logging.getLogger("llm")
    logger.addHandler(handler)
    previous = logger.level
    logger.setLevel(logging.WARNING)
    try:
        with pytest.raises(RuntimeError):
            ollama_client.OllamaCloudClient().call("private prompt", 0.1, "evaluation.scoring")
    finally:
        logger.removeHandler(handler)
        logger.setLevel(previous)
    logs = output.getvalue()
    assert f"reason={reason}" in logs
    assert "attempt=1" in logs
    assert "task=scoring" in logs
    assert f"status_code={status}" in logs
    assert "private" not in logs


def test_untrusted_failure_details_are_removed():
    install()
    record = logging.getLogger("llm").makeRecord("llm", logging.WARNING, "", 0,
        "OLLAMA_FAILURE", (), None, extra={"reason": "private secret", "attempt": "private token",
                                         "task": "private prompt", "status_code": "private status"})
    PrivateFields().filter(record)
    output = DiagnosticFormatter("%(message)s").format(record)
    assert "private" not in output
    assert "reason=unclassified" in output
