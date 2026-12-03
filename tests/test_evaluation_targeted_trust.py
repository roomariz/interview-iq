import pytest
from unittest.mock import patch

from interview_app_backend.services.evaluation_service import evaluate_submission


QUESTION = "Describe a time you improved system performance under constraints."


@pytest.mark.parametrize(
    "answer",
    [
        "We improved teamwork by setting clearer meeting notes and helping the squad stay aligned.",
        "I wrote documentation for the release process and kept the project wiki up to date.",
        "I led the project planning, coordinated milestones, and managed stakeholder updates.",
        "I handled leadership duties and project management, but not system performance work.",
    ],
)
def test_relevance_gate_variants_fail(answer):
    with patch("interview_app_backend.services.evaluation_service.is_answer_relevant", return_value=False):
        result = evaluate_submission(QUESTION, answer)

    assert result["overall_decision"] == "fail"
    assert result["scores"]["relevance"] == 1
    assert result["scores"]["specificity"] == 1
    assert result["relevance_gate_applied"] is True
    assert result["follow_up"]["type"] == "relevance_gate"
