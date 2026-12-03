"""Owned loopback FastAPI server: real services, synthetic provider and Redis I/O."""

import asyncio
import json
import os
from pathlib import Path
import socket
import sys
import time
from contextvars import ContextVar

os.environ.update(APP_ENV="test", BACKEND_RATE_BACKEND="redis", BACKEND_RATE_LIMIT="1000",
                  BACKEND_VISITOR_RATE_LIMIT="1000", BACKEND_VISITOR_DAILY_LIMIT="10000",
                  BACKEND_GLOBAL_DAILY_LIMIT="10000", BACKEND_INGRESS_RATE_LIMIT="10000",
                  UPSTASH_REDIS_REST_URL="https://synthetic.redis.example",
                  UPSTASH_REDIS_REST_TOKEN="synthetic-token", LLM_PROVIDER="ollama",
                  OLLAMA_API_KEY="mock-only-not-a-real-provider-key",
                  OLLAMA_FALLBACK_TO_OPENROUTER="false", IS_FREE_MODE="false",
                  OLLAMA_MODEL="synthetic-model", OLLAMA_HOST="https://ollama.com")
for key in ("OPENROUTER_API_KEY", "GOOGLE_API_KEY", "XAI_API_KEY", "VERCEL", "VERCEL_ENV"):
    os.environ.pop(key, None)

original_connect = socket.socket.connect


def connect(sock, address):
    if isinstance(address, tuple) and address[0] in {"127.0.0.1", "::1"}:
        return original_connect(sock, address)
    raise RuntimeError("External networking forbidden in browser integration")


socket.socket.connect = connect
socket.socket.connect_ex = connect

from deployment import mock_preview  # noqa: E402

mock_preview.install()
from api.index import app  # noqa: E402
from api import admission  # noqa: E402
from api.admission_scripts import ADMIT  # noqa: E402
from api.rate_limit import RateLimiter  # noqa: E402
from shared.visitor_identity import validate  # noqa: E402
import requests  # noqa: E402
import uvicorn  # noqa: E402


async def ingress(self, config, secret):
    return 0


async def command(config, script, keys, args):
    # Redis transport is doubled, not claimed as real Redis verification.
    return [0, 0] if script == ADMIT else 1


RateLimiter.retry_after = ingress
admission.command = command
failure = ContextVar("synthetic_request_failure", default=False)
delayed = ContextVar("synthetic_request_delay", default=False)
original_post = requests.post


def provider_post(url, **kwargs):
    if delayed.get():
        delayed.set(False)
        with trace.open("a", encoding="utf-8") as output:
            output.write(json.dumps({"phase": "provider_wait"}) + "\n")
        time.sleep(2)
    if failure.get():
        response = requests.Response()
        response.status_code = 503
        response._content = b'{"error":"Synthetic outage"}'
        return response
    return original_post(url, **kwargs)


requests.post = provider_post
attempts = {}
trace = Path(os.environ["BROWSER_API_TRACE"])
trace.parent.mkdir(parents=True, exist_ok=True)
trace.write_text("", encoding="utf-8")


@app.middleware("http")
async def observe(request, call_next):
    body = await request.body()
    data = json.loads(body) if body else {}
    identity = request.headers.get("x-interview-visitor", "")
    valid = False
    try:
        validate(identity, os.environ["BACKEND_VISITOR_SIGNING_KEY"])
        valid = True
    except ValueError:
        pass
    key = (identity, data.get("question_index"))
    attempts[key] = attempts.get(key, 0) + 1
    fail = (request.url.path.endswith("/question") and data.get("question_index") == 2
            and "RETRY" in data.get("cv_context", "") and attempts[key] == 1)
    token = failure.set(fail)
    delay_token = delayed.set("CANCEL" in data.get("cv_context", ""))
    try:
        response = await call_next(request)
        with trace.open("a", encoding="utf-8") as output:
            output.write(json.dumps({"path": request.url.path, "body": data, "status": response.status_code,
                                     "visitor": identity, "signed": valid,
                                     "authenticated": request.headers.get("authorization") ==
                                     "Bearer " + os.environ["BACKEND_API_SECRET"]}) + "\n")
        return response
    finally:
        failure.reset(token)
        delayed.reset(delay_token)


async def main():
    server = uvicorn.Server(uvicorn.Config(app, host="127.0.0.1", port=8002, log_level="warning"))
    serving = asyncio.create_task(server.serve())
    while not server.started:
        if serving.done():
            await serving
            raise RuntimeError("FastAPI stopped before readiness")
        await asyncio.sleep(.05)
    print("ready", flush=True)
    await asyncio.to_thread(sys.stdin.readline)
    server.should_exit = True
    await serving


if __name__ == "__main__":
    asyncio.run(main())
