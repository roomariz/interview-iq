"""Targeted deployment recovery regressions, with no external requests."""

import importlib.util
import json
from pathlib import Path
import subprocess
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import httpx
import pytest

ROOT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location("backend_controls", ROOT / "scripts/vercel/verify_backend_controls.py")
controls = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(controls)


@pytest.mark.parametrize("status,code", [(401, "visitor_identity"), (503, "rate_service"), (429, "rate_limit")])
def test_safe_gate_errors(status, code):
    response = httpx.Response(status, json={"error": {"code": code, "message": "private-canary"}})
    with pytest.raises(controls.GateFailure) as error:
        controls.check_http(response, 200, "signed_catalogue")
    assert str(error.value) == f"signed_catalogue: HTTP {status}; category={code}"
    response = httpx.Response(status, json={"error": {"code": "private-canary"}})
    assert controls.category(response) == "unrecognised"


def test_protection_failure_stops_before_any_authenticated_or_redis_request():
    calls = []

    def handler(request):
        calls.append(request)
        return httpx.Response(200, json={"status": "ok"})

    with httpx.Client(transport=httpx.MockTransport(handler)) as client:
        with pytest.raises(controls.GateFailure, match="deployment_protection"):
            controls.run("https://backend.vercel.app", "synthetic", {"BACKEND_PROTECTION_BYPASS_SECRET": "canary"},
                         lambda *_: None, client)
    assert len(calls) == 1 and "authorization" not in calls[0].headers


def test_powershell_reports_redirect_without_following_or_disclosing_location():
    calls = []

    class Handler(BaseHTTPRequestHandler):
        def do_GET(self):
            calls.append(self.path)
            self.send_response(302)
            self.send_header("Location", "/private-canary")
            self.end_headers()

        def log_message(self, *_):
            pass

    server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    try:
        script = f". './scripts/vercel/verify.ps1'; $r=Invoke-PrivateCheck 'http://127.0.0.1:{server.server_port}' '/' GET @{{}}; $r.StatusCode"
        result = subprocess.run(["pwsh", "-NoProfile", "-Command", script], cwd=ROOT,
                                capture_output=True, text=True, timeout=30)
        assert result.returncode == 0
        assert result.stdout.strip() == "302"
        assert "private-canary" not in result.stdout + result.stderr
        assert calls == ["/"]
    finally:
        server.shutdown()
        server.server_close()


def test_complete_backend_controls_use_catalogue_only_and_isolated_redis_keys():
    from shared.visitor_identity import validate
    from api.admission_scripts import ADMIT, RELEASE, RENEW

    inputs = {"BACKEND_PROTECTION_BYPASS_SECRET": "bypass-canary", "BACKEND_API_SECRET": "a" * 64,
              "BACKEND_VISITOR_SIGNING_KEY": "b" * 64, "UPSTASH_REDIS_REST_URL": "https://synthetic.upstash.io",
              "UPSTASH_REDIS_REST_TOKEN": "redis-canary"}
    values, leases, evidence, calls = {}, set(), {}, []

    def handler(request):
        calls.append(request)
        if request.url.host == "backend.vercel.app":
            if request.method == "GET":
                return httpx.Response(302, headers={"Location": "https://vercel.com/sso-api"})
            assert request.url.path == "/api/interview/providers"
            try:
                visitor = validate(request.headers.get("X-Interview-Visitor", ""), inputs["BACKEND_VISITOR_SIGNING_KEY"])
            except ValueError:
                return httpx.Response(401, json={"error": {"code": "visitor_identity"}})
            for suffix in ("minute", "day"):
                values["{synthetic}:v4:" + visitor + ":" + suffix] = "1"
            return httpx.Response(200, json={"mock_mode": False, "allow_api_key": True,
                                            "api_key_required": True, "providers": [{}]})
        command = json.loads(request.content)
        name, *args = command
        result = None
        if name == "PING":
            result = "PONG"
        elif name == "GET":
            result = values.get(args[0])
        elif name == "PTTL":
            result = 59000
        elif name == "SET":
            values[args[0]] = args[1]
            result = "OK"
        elif name == "DEL":
            assert all(key.startswith("{synthetic-verification-") for key in args)
            for key in args:
                values.pop(key, None)
            leases.clear()
            result = 1
        elif name == "ZCARD":
            result = len(leases)
        elif name == "EVAL":
            script, count = args[:2]
            keys, arguments = args[2:2 + int(count)], args[2 + int(count):]
            if script == ADMIT:
                if any(int(values.get(key, 0)) >= int(limit) for key, limit in zip(keys, arguments[:4])):
                    result = [1, 59000]
                elif len(leases) >= 4:
                    result = [2, 330000]
                else:
                    for key in keys[:4]:
                        values[key] = str(int(values.get(key, 0)) + 1)
                    leases.add(arguments[-1])
                    result = [0, 0]
            elif script == RENEW:
                result = int(arguments[0] in leases)
            elif script == RELEASE:
                result = int(arguments[0] in leases)
                leases.discard(arguments[0])
            else:
                pytest.fail("Unexpected Redis script")
        else:
            pytest.fail("Unexpected Redis command")
        return httpx.Response(200, json={"result": result})

    with httpx.Client(transport=httpx.MockTransport(handler)) as client:
        controls.run("https://backend.vercel.app", "synthetic", inputs, evidence.__setitem__, client)
    assert len(evidence) == 5
    assert evidence["redis_owned_leases"]["remaining_leases"] == 0
    assert all(value not in json.dumps(evidence) for value in inputs.values())
    assert not leases
