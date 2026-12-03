import json


from interview_app_backend.llm.prompts.question_generation_prompt import build_question_generation_prompt
from interview_app_backend.llm.question_generation_parser import parse_question_generation_response


def test_free_mode_prompt_requests_a_single_item_array() -> None:
    prompt = build_question_generation_prompt(
        role="Backend Engineer",
        difficulty="Medium",
        persona="Strict",
        response_style="Concise",
        temperature=0.7,
        cv_profile="Python",
        job_description="API role",
        gap_analysis={},
        prompt_style="simple",
    )

    assert "Return a JSON array with exactly ONE question object." in prompt
    assert "Keep the array shape even when there is only one question." in prompt


def test_question_generation_parser_normalises_single_object_to_list() -> None:
    payload = json.dumps({"question": "How would you improve API performance?", "type": "technical", "focus": "performance"})

    parsed = parse_question_generation_response(payload, strict=False)

    assert isinstance(parsed, list)
    assert len(parsed) == 1
    assert parsed[0]["question"] == "How would you improve API performance?"
