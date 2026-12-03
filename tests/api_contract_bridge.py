"""JSON-line bridge to the real ASGI app; all provider services are synthetic."""

import contextlib
import json
import os
import socket
import sys

os.environ.update(APP_ENV="test", BACKEND_API_SECRET="local-test-auth-" * 3,
                  BACKEND_VISITOR_SIGNING_KEY="local-test-signing-" * 3,
                  BACKEND_RATE_BACKEND="redis", BACKEND_RATE_LIMIT="1000",
                  UPSTASH_REDIS_REST_URL="https://synthetic.redis.example",
                  UPSTASH_REDIS_REST_TOKEN="synthetic-token")
for key in ("OPENROUTER_API_KEY", "GOOGLE_API_KEY", "XAI_API_KEY", "OLLAMA_API_KEY"):
    os.environ[key] = ""


def denied(*args, **kwargs):
    raise RuntimeError("External networking is forbidden in the contract bridge")


# TestClient needs a loopback socket pair on Windows, never external sockets.
original_connect = socket.socket.connect


def connect(sock, address):
    if isinstance(address, tuple) and address[0] in {"127.0.0.1", "::1"}:
        return original_connect(sock, address)
    return denied()


socket.socket.connect = connect
socket.socket.connect_ex = denied

with contextlib.redirect_stdout(sys.stderr):
    from fastapi.testclient import TestClient
    from api.index import app
    from api import interview
    from interview_app_backend.services.relevance_gate import build_relevance_gate_evaluation

    from api import admission
    from api.admission_scripts import ADMIT
    from api.rate_limit import RateLimiter

    async def ingress(self, config, secret):
        return 0

    async def command(config, script, keys, args):
        return [0, 0] if script == ADMIT else 1

    # Only Redis I/O is doubled; the real signature/admission middleware still runs.
    RateLimiter.retry_after = ingress
    admission.command = command
    interview.settings.MODEL_NAME = "synthetic-model"
    interview.question_service.get_next_question_for_session = lambda **kwargs: {
        "questions": [{"question": "How would you diagnose a slow backend request?"}], "meta": {}}
    interview.evaluation_service.evaluate_submission = build_relevance_gate_evaluation
    interview.evaluation_service.generate_example_answer = lambda answer: "Synthetic example answer."
    with TestClient(app) as client:
        for line in sys.stdin:
            data = json.loads(line)
            response = client.post("/api/interview/" + data["action"],
                                   headers=data["headers"], json=data["body"])
            print(json.dumps({"status": response.status_code, "data": response.json()}),
                  file=sys.__stdout__, flush=True)
