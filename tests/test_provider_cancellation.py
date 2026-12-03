"""Provider cancellation and explicit single-provider routing remain covered."""

from threading import Event
from unittest.mock import patch
from interview_app_backend.llm import provider_fallback
from interview_app_backend.llm.provider_fallback import call_llm_with_fallback


def test_cancelled_question_generation_stops_before_client_lookup():
    cancel_event = Event()
    cancel_event.set()

    with patch("interview_app_backend.llm.provider_fallback.get_openrouter_client") as mock_client:
        response, call_log = call_llm_with_fallback("prompt", should_abort=cancel_event.is_set)

    assert response is None
    assert call_log.fallback_reason == "cancelled"
    mock_client.assert_not_called()


def test_question_generation_uses_one_openrouter_model():

    response_payload = (
        '{"questions":[{"sequence_order":1,"question":"Single model question","question_type":"technical","focus_area":"performance",'
        '"source_basis":{"cv_terms_used":[],"jd_terms_used":[],"gap_used":null},"difficulty_level":"Easy",'
        '"what_interviewer_is_testing":["Performance investigation"]}],"meta":{"total_questions":1,"distribution":'
        '{"cv_based":0,"jd_based":0,"behavioural":0,"deep_dive":0,"gap_targeted":1}}}'
    )

    with patch.object(provider_fallback.PROVIDER_CONFIGS["open-router"], "api_key_getter", return_value="configured-key"), patch.object(
        provider_fallback.PROVIDER_CONFIGS["open-router"],
        "client_getter",
        return_value=object(),
    ), patch.object(provider_fallback.PROVIDER_CONFIGS["grok"], "api_key_getter") as mock_grok_key, patch.object(
        provider_fallback.PROVIDER_CONFIGS["grok"],
        "client_getter",
    ) as mock_grok_client, patch.object(provider_fallback.PROVIDER_CONFIGS["google"], "api_key_getter") as mock_google_key, patch.object(
        provider_fallback.PROVIDER_CONFIGS["google"],
        "client_getter",
    ) as mock_google_client, patch(
        "interview_app_backend.llm.provider_fallback._call_openrouter",
        return_value=response_payload,
    ) as mock_call:
        response, call_log = call_llm_with_fallback("prompt", max_models_per_provider=1)

    assert response == response_payload
    assert call_log.response_valid is True
    assert mock_call.call_args.kwargs["max_models_per_provider"] == 1
    mock_grok_key.assert_not_called()
    mock_grok_client.assert_not_called()
    mock_google_key.assert_not_called()
    mock_google_client.assert_not_called()
