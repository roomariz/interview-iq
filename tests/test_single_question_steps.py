"""Keep the interview length separate from each adaptive generation request."""

from fastapi.testclient import TestClient

from api.index import app
from tests.mock_question_support import configure_questions


def test_five_question_session_generates_one_question_per_step(monkeypatch):
    monkeypatch.setenv("APP_ENV", "test")
    monkeypatch.setenv("BACKEND_RATE_BACKEND", "memory")
    monkeypatch.setenv("BACKEND_VISITOR_SIGNING_KEY", "")
    monkeypatch.setenv("BACKEND_API_SECRET", "single-step-test")
    monkeypatch.setenv("BACKEND_RATE_LIMIT", "1000")
    requests, _ = configure_questions(monkeypatch, count=5)
    app.middleware_stack = None
    headers = {"Authorization": "Bearer single-step-test"}
    previous = []
    with TestClient(app) as client:
        context = client.post("/api/interview/context", headers=headers,
                              json={"role": "Backend Engineer"}).json()
        assert context["session_question_limit"] == 5
        assert context["question_list_count"] == 1
        for index in range(1, 6):
            response = client.post("/api/interview/question", headers=headers, json={
                "role": "Backend Engineer", "question_index": index,
                "question_list_count": context["question_list_count"],
                "previous_questions": previous[-3:],
            })
            assert response.status_code == 200, response.text
            result = response.json()
            assert len(result["questions"]) == result["meta"]["total_questions"] == 1
            previous.append(result["questions"][0]["question"])
    assert len(set(previous)) == 5
    assert [request["question_list_count"] for request in requests] == [1] * 5
    assert requests[-1]["previous_questions"] == previous[1:4]
