import json
from unittest.mock import patch

from interview_app_backend.services.evaluation_service import evaluate_submission


QUESTION = "Describe a time you improved system performance under constraints."




def _scores(relevance, structure, specificity, communication, problem_solving_approach, technical_accuracy=None, clarity=None):
    return {
        "technical_accuracy": specificity if technical_accuracy is None else technical_accuracy,
        "clarity": communication if clarity is None else clarity,
        "structure": structure,
        "relevance": relevance,
        "problem_solving_approach": problem_solving_approach,
        "specificity": specificity,
        "communication": communication,
    }


def _payload(scores, *, key_issues=None, improvements=None, strengths=None, summary="Clear summary.", labels=None, reasoning=None, follow_up=None):
    return {
        "evidence": {"metrics": [], "actions": [], "reasoning": ""},
        "scores": scores,
        "labels": labels or {key: "" for key in ("relevance", "structure", "specificity", "communication", "problem_solving_approach")},
        "feedback": {"summary": summary, "strengths": strengths or [], "key_issues": key_issues or [], "improvements": improvements or []},
        "reasoning": reasoning or {"clarity": "", "alternative_approaches": "", "trade_off_awareness": "", "evidence": ""},
        "follow_up": follow_up or {"question": "", "type": "", "target_dimension": ""},
        "example_answer": {},
        "strengths": strengths or [],
        "improvement_areas": improvements or [],
        "overall_summary": summary,
        "evaluation_version": "trust-v4",
        "evaluation_trace": ["version:trust-v4"],
        "impact_strength": "weak",
    }


def _evaluate(answer, context, payload, relevant=True):
    support = {"feedback_support": [
        {"claim": claim, "answer_quote": answer, "question_quote": QUESTION}
        for key in ("strengths", "key_issues", "improvements")
        for claim in payload.get("feedback", {}).get(key, [])
    ]}
    with patch("interview_app_backend.services.evaluation_service.is_answer_relevant", return_value=relevant), patch(
        "interview_app_backend.services.evaluation_service.get_openrouter_client", return_value=object()
    ), patch(
        "interview_app_backend.services.evaluation_service.call_llm", return_value=json.dumps(support)
    ), patch(
        "interview_app_backend.services.evaluation_service.generate_reference_answer", return_value="Reference answer."
    ), patch("interview_app_backend.services.evaluation_service.calculate_semantic_similarity", return_value=0.88), patch(
        "interview_app_backend.services.evaluation_service.extract_evidence_context", return_value=context
    ), patch("interview_app_backend.services.evaluation_service.parse_json_response", return_value=payload):
        return evaluate_submission(QUESTION, answer)


def test_out_of_scope_answer_fails():
    with patch("interview_app_backend.services.evaluation_service.is_answer_relevant", return_value=False), patch(
        "interview_app_backend.services.evaluation_service.generate_reference_answer"
    ) as ref, patch("interview_app_backend.services.evaluation_service.calculate_semantic_similarity") as sim:
        result = evaluate_submission(QUESTION, "I documented the rollout plan and ran weekly status meetings.")

    assert result["overall_decision"] == "fail"
    assert result["scores"]["relevance"] <= 2
    assert result["scores"]["specificity"] <= 2
    assert result["validation_warning"]["trust_level"] == "low"
    assert not result["memory_storage_allowed"]
    assert result["follow_up"]["type"] == "relevance_gate"
    assert "system performance" in result["follow_up"]["question"].lower()
    assert "cache" not in " ".join(result["feedback"]["improvements"]).lower()
    ref.assert_not_called()
    sim.assert_not_called()


def test_weak_answer_borderline_or_fail():
    payload = _payload(_scores(6, 5, 4, 6, 3), key_issues=["Missing specific metrics for improvement"], improvements=["Add metrics to show impact"])
    result = _evaluate("I improved the service a bit by tuning the slowest part and cleaning up the path.", {"has_metrics": False, "has_structure": False, "has_reasoning": False, "has_tradeoffs": False, "has_alternatives": False, "confidence": {"metrics": 0.1, "structure": 0.2, "reasoning": 0.2, "tradeoffs": 0.2, "alternatives": 0.2}, "contradiction_flags": [], "anomaly_flags": [], "numeric_signals": [], "topic_match": True, "impact_strength": "weak"}, payload)
    view = result
    follow_up = view["follow_up"]
    assert result["overall_decision"] in {"borderline pass", "fail"}
    assert result["scores"]["relevance"] >= 4
    assert result["scores"]["specificity"] <= 4
    assert view["feedback"]["improvements"] == payload["feedback"]["improvements"]
    assert not result["memory_storage_allowed"]
    assert result["validation_warning"]["reasoning_depth"] in {"none", "implicit", "developing"}
    assert QUESTION not in follow_up["question"]
    assert "decid" in follow_up["question"] or "decision" in follow_up["question"]


def test_metrics_without_reasoning_flagged():
    payload = _payload(_scores(8, 7, 8, 7, 5), key_issues=["Trade-offs are only implied", "Explain technical decisions and trade-offs"], improvements=["Name the trade-off you accepted", "Explain why this approach was chosen"])
    result = _evaluate("I cut latency from 400ms to 90ms by caching repeated work and simplifying one query.", {"has_metrics": True, "metrics": [{"type": "latency"}], "has_structure": True, "has_reasoning": False, "has_tradeoffs": False, "has_alternatives": False, "confidence": {"metrics": 0.9, "structure": 0.8, "reasoning": 0.2, "tradeoffs": 0.2, "alternatives": 0.2}, "contradiction_flags": [], "anomaly_flags": [], "numeric_signals": ["400ms", "90ms"], "topic_match": True, "impact_strength": "strong"}, payload)
    view = result
    follow_up = view["follow_up"]
    assert result["scores"]["specificity"] >= 7
    assert result["scores"]["problem_solving_approach"] <= 6
    assert result["validation_warning"]["reasoning_depth"] in {"implicit", "developing"}
    assert view["feedback"]["key_issues"] == payload["feedback"]["key_issues"]
    assert not result["memory_storage_allowed"]
    assert follow_up["target_dimension"] == "problem_solving_approach"


def test_strong_answer_passes_with_trust():
    payload = _payload(_scores(8, 7, 8, 8, 6), key_issues=["Alternative approaches were not discussed"], improvements=["Mention one rejected alternative"], strengths=["Direct, relevant answer"])
    result = _evaluate("I reduced latency from 2s to 200ms by profiling hot paths and removing a slow query.", {"has_metrics": True, "metrics": [{"type": "latency"}], "has_structure": True, "has_reasoning": True, "has_tradeoffs": False, "has_alternatives": False, "confidence": {"metrics": 0.9, "structure": 0.9, "reasoning": 0.8, "tradeoffs": 0.4, "alternatives": 0.4}, "contradiction_flags": [], "anomaly_flags": [], "numeric_signals": ["2s", "200ms"], "topic_match": True, "impact_strength": "strong"}, payload)
    assert result["overall_decision"] == "pass"
    assert result["scores"]["relevance"] >= 8 and result["scores"]["specificity"] >= 7 and result["scores"]["structure"] >= 6
    assert result["validation_warning"]["trust_level"] in {"medium", "high"}


def test_best_answer_high_trust():
    payload = _payload(_scores(9, 9, 9, 9, 9), key_issues=["Alternative approaches were compared lightly"], improvements=["Mention one rejected alternative"], strengths=["Clear STAR structure", "Concise answer"])
    result = _evaluate("I led a three-month optimisation because latency was affecting users, compared two alternatives, and chose the lower-risk trade-off.", {"has_metrics": True, "metrics": [{"type": "latency"}], "has_structure": True, "has_reasoning": True, "has_tradeoffs": True, "has_alternatives": True, "reasoning_markers": ["because"], "tradeoff_markers": ["trade-off"], "alternative_markers": ["alternatives"], "confidence": {"metrics": 0.95, "structure": 0.95, "reasoning": 0.95, "tradeoffs": 0.95, "alternatives": 0.95}, "contradiction_flags": [], "anomaly_flags": [], "numeric_signals": ["90%"], "topic_match": True, "impact_strength": "strong"}, payload)
    view = result
    follow_up = view["follow_up"]
    assert result["overall_decision"] == "pass"
    assert all(result["scores"][key] >= 8 for key in ("relevance", "structure", "specificity", "communication", "problem_solving_approach"))
    assert result["validation_warning"]["reasoning_depth"] == "deep"
    assert result["validation_warning"]["trust_level"] == "high"
    assert len(view["feedback"]["improvements"]) <= 2
    assert QUESTION not in follow_up["question"]
    assert "decid" in follow_up["question"] or "decision" in follow_up["question"]


def test_misleading_metrics_reduce_trust():
    payload = _payload(_scores(7, 6, 6, 7, 4), key_issues=["Impact is unclear despite the number"], improvements=["Explain the real user or business impact"], labels={"relevance": "", "structure": "", "specificity": "Strong measurable results", "communication": "", "problem_solving_approach": ""}, summary="Numbers are present, but the impact is unclear.")
    result = _evaluate("I handled 100 requests and it was a huge improvement.", {"has_metrics": True, "metrics": [{"type": "volume"}], "has_structure": False, "has_reasoning": False, "has_tradeoffs": False, "has_alternatives": False, "confidence": {"metrics": 0.8, "structure": 0.3, "reasoning": 0.2, "tradeoffs": 0.2, "alternatives": 0.2}, "contradiction_flags": [], "anomaly_flags": ["misleading_metrics"], "numeric_signals": ["100"], "topic_match": True, "impact_strength": "moderate"}, payload)
    view = result
    assert "misleading_metrics" in result["validation_warning"]["anomaly_flags"]
    assert result["scores"]["specificity"] <= 6
    assert result["validation_warning"]["trust_level"] in {"low", "medium"}
    assert view["feedback"]["improvements"] == payload["feedback"]["improvements"]
    assert not result["memory_storage_allowed"]
