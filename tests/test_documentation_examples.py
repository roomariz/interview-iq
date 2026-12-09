"""Validate the published examples directly, with no external services."""

import json
from pathlib import Path
import re

import pytest
from pydantic import ValidationError

from shared import api_contracts as c
from shared.scoring import derive_overall_decision
from interview_app_backend.services.evaluation_calibration import build_normalisation_detail

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / "web/content/docs"
MODELS = {
    "providers": (c.RequestModel, c.ProviderOptionsResponse),
    "context": (c.ContextRequest, c.ContextResponse),
    "question": (c.QuestionRequest, c.QuestionResponse),
    "evaluate": (c.EvaluationRequest, c.EvaluationResponse),
    "example-answer": (c.ExampleRequest, c.ExampleResponse),
}
DIMENSIONS = ("relevance", "structure", "specificity", "communication", "problem_solving_approach")


def examples(action):
    body = (CONTENT / f"api/{action}.md").read_text(encoding="utf-8")
    return [json.loads(value) for value in re.findall(r"```json\n(.*?)\n```", body, re.S)]


@pytest.mark.parametrize("action", MODELS)
def test_published_api_examples_and_schema_tables(action):
    request, response = examples(action)
    body = (CONTENT / f"api/{action}.md").read_text(encoding="utf-8")
    for model, payload, section in zip(MODELS[action], (request, response), ("Request", "Response"), strict=True):
        model.model_validate(payload)
        table = body.split(f"## {section} fields\n", 1)[1].split("\n## ", 1)[0]
        schema = model.model_json_schema()
        assert re.findall(r"^\| `([^`]+)`", table, re.M) == list(schema["properties"])
        for field, info in schema["properties"].items():
            row = next(line for line in table.splitlines() if line.startswith(f"| `{field}` |"))
            assert f"| {'yes' if field in schema.get('required', []) else 'no'} |" in row
            for value in info.get("enum", []):
                assert str(value) in row
            for key in ("default", "minimum", "maximum", "minLength", "maxLength", "minItems", "maxItems"):
                if key in info:
                    assert f'"{key}": {json.dumps(info[key])}' in row


def test_published_health_and_error_examples():
    assert examples("health") == [{"status": "ok"}]
    error, = examples("errors-and-authentication")
    assert c.ErrorResponse.model_validate(error).error.code == "validation"


def test_documented_openapi_inventory_and_security():
    from api.index import app
    schema = app.openapi()
    assert set(schema["paths"]) == {"/api/health", *(f"/api/interview/{action}" for action in MODELS)}
    assert set(schema["paths"]["/api/health"]) == {"get"}
    for action in MODELS:
        route = schema["paths"][f"/api/interview/{action}"]
        assert set(route) == {"post"}
        assert route["post"]["security"] == [{"HTTPBearer": []}]
    paths = {route.path for route in app.routes}
    assert {"/docs", "/docs/oauth2-redirect", "/redoc", "/openapi.json"} <= paths


def test_published_scoring_rows_against_implementation():
    body = (CONTENT / "ai/evaluation-and-scoring.md").read_text(encoding="utf-8")
    rows = re.findall(r"^\| ((?:\d+, ){4}\d+) \| ([\d.]+) \| (pass|borderline pass|fail) \|", body, re.M)
    assert len(rows) == 7
    for values, average, decision in rows:
        numbers = list(map(int, values.split(", ")))
        scores = dict(zip(DIMENSIONS, numbers, strict=True))
        assert sum(numbers) / 5 == float(average)
        assert derive_overall_decision(scores) == decision


@pytest.mark.parametrize(("value", "expected"), [(9, 8.8), (7, 7.2), (5, 5.6), (3, 3.2)])
def test_documented_optional_normalisation(value, expected):
    scores = dict.fromkeys(DIMENSIONS, value)
    assert build_normalisation_detail(scores)["normalised_average"] is None
    assert build_normalisation_detail(scores, enabled=True)["normalised_average"] == expected


def test_documented_backend_contract_differences():
    c.QuestionRequest.model_validate({"role": "Engineer"})
    c.RequestModel.model_validate({"provider": "google", "model": "synthetic-model"})
    c.ProviderOptionsResponse.model_validate({
        "providers": [{"provider": "google", "models": []}], "allow_api_key": False,
        "default_provider": "google", "default_model": "synthetic-model",
    })
    with pytest.raises(ValidationError):
        c.ContextRequest.model_validate({"role": "Engineer", "cv_context": None})
    with pytest.raises(ValidationError):
        c.EvaluationRequest.model_validate({"question": "Question?", "answer": "short"})
    with pytest.raises(ValidationError):
        c.Scores.model_validate({**dict.fromkeys(DIMENSIONS, 7), "extra": 11})


def test_documented_confidence_branch_difference():
    from interview_app_backend.services.pipeline_output import _evaluation_confidence
    from interview_app_backend.services.evaluation_output import finalise_evaluation
    state = {"confidence": 0.49, "assessment": {"status": "uncertain"}, "conflict": False}
    result = _evaluation_confidence({"evaluation_context": {}}, state, 0.8)
    assert result["overall"] == 0.29
    assert result["completeness"] == 0
    final = finalise_evaluation({
        "question": "How would you inspect a query plan?", "answer": "I inspect the plan.",
        "scores": dict.fromkeys(DIMENSIONS, 7), "labels": {}, "reasoning": {},
        "feedback": {"strengths": ["Inspect the plan"], "key_issues": [], "improvements": []},
        "trust": {"score_confidence": 0.8}, "validation_warning": {"score_confidence": 0.8},
        "evaluation_confidence": result, "relevance_assessment": {"status": "uncertain"},
    })
    assert final["evaluation_confidence"]["overall"] == 0.49
    assert final["trust"]["trust_level"] == "low"
    assert final["provisional"] is True


def test_documented_confidence_formula_and_score_helper_limits():
    from interview_app_backend.services.evaluation_interpretation import _score_confidence
    assert _score_confidence({"confidence": {"reasoning": 0.9}, "anomaly_flags": ["classifier_conflict"]}, {}) == 0.78
    assert derive_overall_decision({}) == "fail"
    with pytest.raises(ValueError):
        derive_overall_decision({"relevance": "invalid"})
