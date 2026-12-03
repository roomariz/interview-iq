"""Full authenticated FastAPI workflow with mocked provider services."""

import pytest
from fastapi.testclient import TestClient
from api import interview
from api.index import app
from interview_app_backend.services.relevance_gate import build_relevance_gate_evaluation


@pytest.mark.parametrize("count", [3, 5])
def test_complete_interview_over_http(monkeypatch, count):
    monkeypatch.setenv("APP_ENV", "test")
    monkeypatch.setenv("BACKEND_API_SECRET", "workflow-secret")
    monkeypatch.setenv("BACKEND_RATE_LIMIT", "1000")
    monkeypatch.setattr(interview.settings, "MODEL_NAME", "synthetic-model")
    app.middleware_stack = None
    calls = []

    def question(**kwargs):
        calls.append(kwargs)
        return {"questions": [{"question": f'A service has slow requests in scenario {kwargs["question_index"]}. How would you diagnose the bottleneck?'}], "meta": {}}

    monkeypatch.setattr(interview.question_service, "get_next_question_for_session", question)
    monkeypatch.setattr(interview.evaluation_service, "evaluate_submission", build_relevance_gate_evaluation)
    monkeypatch.setattr(interview.evaluation_service, "generate_example_answer", lambda answer: "Synthetic example.")
    headers = {"Authorization": "Bearer workflow-secret"}
    previous = []
    with TestClient(app) as client:
        context = client.post("/api/interview/context", headers=headers, json={
            "role": "Backend Engineer", "cv_context": "Python API development", "jd_context": "Python SQL engineer"})
        assert context.status_code == 200
        assert context.json()["gap_analysis"]["has_gaps"]
        for index in range(1, count + 1):
            response = client.post("/api/interview/question", headers=headers, json={
                "role": "Backend Engineer", "question_index": index, "question_list_count": 1,
                "previous_questions": previous[-3:], "cv_context": "Python API development",
                "gap_analysis": context.json()["gap_analysis"]})
            assert response.status_code == 200
            assert response.json()["meta"]["total_questions"] == 1
            question_text = response.json()["questions"][0]["question"]
            answer = "I would measure the slow request, inspect the query plan and compare the result after the change."
            evaluated = client.post("/api/interview/evaluate", headers=headers,
                                    json={"question": question_text, "answer": answer})
            assert evaluated.status_code == 200
            feedback = evaluated.json()
            assert feedback["question"] == question_text and feedback["answer"] == answer
            assert feedback["follow_up"]["question"]
            assert not feedback["memory_storage_allowed"]
            assert "cv_context" not in feedback
            assert evaluated.headers["cache-control"] == "no-store"
            previous.append(question_text)
        example = client.post("/api/interview/example-answer", headers=headers, json={"answer": answer})
        assert example.status_code == 200 and example.json()["text"] == "Synthetic example."
    assert len(calls) == count
    assert calls[1]["previous_questions"] == [previous[0]]
    assert calls[0]["cv_context"] == "Python API development"
    assert calls[0]["gap_analysis"]["has_gaps"]
