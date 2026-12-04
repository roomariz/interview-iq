"""Bounded hosted checks: catalogue only, plus isolated Redis control keys."""

import json
from pathlib import Path
import secrets
import sys
from urllib.parse import urlparse

import httpx

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from api.admission_scripts import ADMIT, RELEASE, RENEW  # noqa: E402
from shared.visitor_identity import issue, validate  # noqa: E402

KNOWN = {"unauthorised", "visitor_identity", "configuration", "rate_service", "rate_limit", "busy"}


class GateFailure(Exception):
    """Only fixed categories and numeric status codes may cross this boundary."""


def category(response):
    try:
        code = response.json().get("error", {}).get("code")
        return code if isinstance(code, str) and code in KNOWN else "unrecognised"
    except (ValueError, AttributeError, TypeError):
        return "unrecognised"


def require(condition, label):
    if not condition:
        raise GateFailure(label)


def check_http(response, status, label, expected_category=None):
    if response.status_code != status or (expected_category and category(response) != expected_category):
        raise GateFailure(f"{label}: HTTP {response.status_code}; category={category(response)}")


def run(origin, namespace, inputs, record, client):
    headers = {"x-vercel-protection-bypass": inputs["BACKEND_PROTECTION_BYPASS_SECRET"]}
    protected = client.get(origin + "/api/health")
    location = urlparse(protected.headers.get("location", ""))
    require(protected.status_code in (401, 403) or
            (protected.status_code == 302 and location.scheme == "https" and location.hostname == "vercel.com"),
            "deployment_protection")
    record("deployment_protection", {"passed": True, "status": protected.status_code})
    headers["Authorization"] = "Bearer " + inputs["BACKEND_API_SECRET"]
    invalid = client.post(origin + "/api/interview/providers", headers=headers, json={})
    check_http(invalid, 401, "missing_visitor", "visitor_identity")
    headers["X-Interview-Visitor"] = issue(secrets.token_hex(32))
    invalid = client.post(origin + "/api/interview/providers", headers=headers, json={})
    check_http(invalid, 401, "invalid_visitor", "visitor_identity")
    record("visitor_rejection", {"passed": True, "status": 401, "category": "visitor_identity"})

    def redis(*command):
        response = client.post(inputs["UPSTASH_REDIS_REST_URL"],
                               headers={"Authorization": "Bearer " + inputs["UPSTASH_REDIS_REST_TOKEN"]},
                               json=list(map(str, command)))
        require(response.status_code == 200, "redis_transport")
        data = response.json()
        require("error" not in data and "result" in data, "redis_command")
        return data["result"]

    require(redis("PING") == "PONG", "redis_ping")
    token = issue(inputs["BACKEND_VISITOR_SIGNING_KEY"])
    visitor = validate(token, inputs["BACKEND_VISITOR_SIGNING_KEY"])
    prefix = "{" + namespace + "}:v4:"
    visitor_keys = [prefix + visitor + ":minute", prefix + visitor + ":day"]
    require(all(redis("GET", key) is None for key in visitor_keys), "fresh_visitor_counters")
    headers["X-Interview-Visitor"] = token
    response = client.post(origin + "/api/interview/providers", headers=headers, json={})
    check_http(response, 200, "signed_catalogue")
    data = response.json()
    require(data.get("mock_mode") is False and data.get("allow_api_key") is True and
            data.get("api_key_required") is True and bool(data.get("providers")), "personal_key_mode")
    require(all(not value or value not in response.text for value in inputs.values()), "credential_privacy")
    require(all(str(redis("GET", key)) == "1" and redis("PTTL", key) > 0 for key in visitor_keys),
            "hosted_quota_accounting")
    require(redis("ZCARD", prefix + "leases") == 0, "hosted_lease_release")
    record("signed_catalogue_and_redis_accounting", {"passed": True, "status": 200,
           "personal_key_mode": True, "lease_count_after_response": 0})

    # Exercise the unchanged production Lua against new, expiring, isolated keys.
    probe = "{" + namespace + "-verification-" + secrets.token_hex(16) + "}:"
    keys = [probe + suffix for suffix in ("visitor:minute", "visitor:day", "global:minute", "global:day", "leases")]
    limits = [10, 100, 30, 1000]

    def admit(owner):
        return redis("EVAL", ADMIT, 5, *keys, *limits, 4, 330000, owner)

    try:
        for index, limit in enumerate(limits):
            redis("DEL", *keys)
            redis("SET", keys[index], limit, "PX", 60000)
            result = admit("quota-probe")
            require(result[0] == 1 and result[1] > 0, "isolated_quota_rejection")
            require(redis("ZCARD", keys[4]) == 0, "rejected_quota_has_no_lease")
        record("redis_quota_limits", {"passed": True, "checked_limits": limits})
        redis("DEL", *keys)
        for owner in ("one", "two", "three", "four"):
            require(admit(owner) == [0, 0], "isolated_lease_admission")
        require(admit("five")[0] == 2, "isolated_concurrency_rejection")
        require(redis("EVAL", RENEW, 1, keys[4], "one", 330000) == 1, "lease_renewal")
        require(redis("EVAL", RELEASE, 1, keys[4], "not-owner") == 0, "lease_ownership")
        require(redis("EVAL", RELEASE, 1, keys[4], "one") == 1, "lease_release")
        require(admit("five") == [0, 0], "released_capacity_reusable")
        for owner in ("two", "three", "four", "five"):
            require(redis("EVAL", RELEASE, 1, keys[4], owner) == 1, "lease_final_release")
        require(redis("ZCARD", keys[4]) == 0, "isolated_lease_cleanup")
        record("redis_owned_leases", {"passed": True, "concurrency_limit": 4, "remaining_leases": 0})
    finally:
        redis("DEL", *keys)


def main():
    evidence = {}
    path = Path(sys.argv[3])

    def record(name, result):
        evidence[name] = result
        temporary = path.with_suffix(".tmp")
        temporary.write_text(json.dumps(evidence, indent=2) + "\n", encoding="utf-8")
        temporary.replace(path)
        print(f"Backend control verified: {name}", flush=True)

    inputs = json.load(sys.stdin)
    try:
        with httpx.Client(timeout=30, follow_redirects=False, trust_env=False) as client:
            run(sys.argv[1], sys.argv[2], inputs, record, client)
        record("result", {"passed": True, "inference_requests": 0})
        return 0
    except Exception as error:
        safe = str(error) if isinstance(error, GateFailure) else "transport_or_protocol_failure"
        record("result", {"passed": False, "category": safe})
        print("[Blocked] Backend controls: " + safe, flush=True)
        return 1
    finally:
        inputs.clear()


if __name__ == "__main__":
    sys.exit(main())
