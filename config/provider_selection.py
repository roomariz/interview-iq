"""Request-local selection from existing integrations; never persist user keys."""

from contextvars import ContextVar
from dataclasses import dataclass, field
import os

from config import settings


@dataclass(frozen=True)
class Selection:
    provider: str
    model: str
    api_key: str = field(repr=False)


CURRENT: ContextVar[Selection | None] = ContextVar("provider_selection", default=None)


def model_options() -> dict[str, list[str]]:
    return {
        "google": [settings.GOOGLE_MODEL],
        "open-router": list(dict.fromkeys([settings.OPENROUTER_MODEL_NAME, *settings.FREE_MODELS])),
        "ollama": [settings.OLLAMA_MODEL],
        "grok": [settings.GROK_MODEL],
    }


def custom_selection_allowed() -> bool:
    # Existing protected hosted artefacts retain their pinned provider and secrets.
    return not os.getenv("VERCEL") and os.getenv("APP_ENV", "local") in {"local", "test"}


def selected_model(fallback: str) -> str:
    selection = CURRENT.get()
    return selection.model if selection else fallback


def selected_provider() -> str:
    selection = CURRENT.get()
    return selection.provider if selection else settings.LLM_PROVIDER


def valid_api_key(key: str) -> bool:
    return 1 <= len(key) <= 512 and all(33 <= ord(char) <= 126 for char in key)


def create_selected_client(selection: Selection):
    from interview_app_backend.llm.client import create_openrouter_client
    from interview_app_backend.llm.ollama_client import OllamaCloudClient
    from interview_app_backend.llm.provider_clients import create_google_client, create_grok_client

    if selection.provider == "google":
        return create_google_client(selection.api_key)
    if selection.provider == "grok":
        return create_grok_client(selection.api_key)
    if selection.provider == "ollama":
        return OllamaCloudClient()
    return create_openrouter_client(selection.api_key)
