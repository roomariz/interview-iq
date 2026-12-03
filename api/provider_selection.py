"""Validate user selection and bind it to this request's async/thread context."""

from fastapi import HTTPException, Request

from config.provider_selection import (
    CURRENT, Selection, custom_selection_allowed, model_options, session_keys_required, valid_api_key,
)


async def use_provider_selection(request: Request):
    try:
        body = await request.json()
    except ValueError:
        yield
        return
    if not isinstance(body, dict):
        yield
        return
    provider, model = body.get("provider", ""), body.get("model", "")
    api_key = request.headers.get("x-interview-provider-key", "")
    if not provider and not model and not api_key:
        if session_keys_required() and custom_selection_allowed() and not request.url.path.endswith("/providers"):
            raise HTTPException(422, "A provider, model and session API key are required")
        yield
        return
    if not custom_selection_allowed():
        raise HTTPException(422, "Provider selection is unavailable for this service")
    if not isinstance(provider, str) or not isinstance(model, str) or model not in model_options().get(provider, []):
        raise HTTPException(422, "Invalid provider or model")
    if not valid_api_key(api_key):
        raise HTTPException(422, "A valid session API key is required")
    token = CURRENT.set(Selection(provider, model, api_key))
    try:
        yield
    finally:
        CURRENT.reset(token)
