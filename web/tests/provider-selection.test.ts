import assert from "node:assert/strict";
import test from "node:test";
import { backendConfig, mockBackend, ProxyError, proxyInterview } from "../lib/proxy";
import { applyFeedback, buildSummary, initialSession } from "../lib/session";
import { evaluation } from "./fixtures";

const env = { BACKEND_API_URL: "http://127.0.0.1:8000", BACKEND_API_SECRET: "synthetic-auth-".repeat(3),
  BACKEND_VISITOR_SIGNING_KEY: "synthetic-signing-".repeat(3) };
const key = "synthetic-personal-key";
function request(key: string) {
  return new Request("http://localhost:3000/api/interview/evaluate", { method: "POST",
    headers: { origin: "http://localhost:3000", "content-type": "application/json", "X-Interview-Provider-Key": key },
    body: JSON.stringify({ question: evaluation().question, answer: evaluation().answer,
      provider: "google", model: "gemini-3.5-flash-lite" }) });
}

test("personal key is forwarded only in headers with existing server authentication", async () => {
  const result = await proxyInterview(request(key), "evaluate", "", env, (async (url, init) => {
    const headers = init!.headers as Record<string, string>;
    assert.equal(headers["X-Interview-Provider-Key"], key);
    assert.equal(headers.Authorization, `Bearer ${env.BACKEND_API_SECRET}`);
    assert.ok(!String(url).includes(key)); assert.ok(!String(init!.body).includes(key));
    assert.equal(JSON.parse(String(init!.body)).provider, "google");
    assert.equal(JSON.parse(String(init!.body)).model, "gemini-3.5-flash-lite");
    return Response.json(evaluation());
  }) as typeof fetch);
  assert.ok(!JSON.stringify(result.data).includes(key));
  const session = applyFeedback(initialSession(), evaluation());
  assert.ok(!("api_key" in session.settings));
  assert.ok(!JSON.stringify(buildSummary(session)).includes(key));
});

test("personal keys cannot be sent to the protected remote mock or with invalid characters", async () => {
  let called = false;
  const transport = (async () => { called = true; return Response.json(evaluation()); }) as typeof fetch;
  const remote = { ...env, BACKEND_API_URL: mockBackend, BACKEND_PROTECTION_BYPASS_SECRET: "synthetic-bypass" };
  assert.equal(backendConfig(remote).url, mockBackend);
  for (const [configuration, supplied] of [[remote, key], [env, "has spaces"], [env, "x".repeat(513)]] as const) {
    await assert.rejects(proxyInterview(request(supplied), "evaluate", "", configuration, transport),
      error => error instanceof ProxyError && error.status === 422);
  }
  assert.equal(called, false);
});

test("remote personal keys need opt-in and retain private headers, auth and signed identity", async () => {
  const remote = { ...env, BACKEND_API_URL: "https://backend.vercel.app",
    BACKEND_TRUSTED_ORIGIN: "https://backend.vercel.app", VERCEL: "1",
    BACKEND_PROTECTION_BYPASS_SECRET: "synthetic-bypass", BACKEND_ALLOW_SESSION_API_KEYS: "true" };
  let calls = 0;
  const transport = (async (url, init) => {
    calls++;
    assert.equal(url, remote.BACKEND_API_URL + "/api/interview/evaluate");
    const headers = init!.headers as Record<string, string>;
    assert.equal(headers["X-Interview-Provider-Key"], key);
    assert.equal(headers.Authorization, `Bearer ${remote.BACKEND_API_SECRET}`);
    assert.ok(headers["X-Interview-Visitor"]);
    assert.equal(headers["x-vercel-protection-bypass"], remote.BACKEND_PROTECTION_BYPASS_SECRET);
    assert.equal(init!.redirect, "error"); assert.equal(init!.cache, "no-store");
    assert.ok(!String(init!.body).includes(key));
    return Response.json(evaluation());
  }) as typeof fetch;
  for (const flag of [undefined, "false", "TRUE"]) {
    await assert.rejects(proxyInterview(request(key), "evaluate", "", { ...remote, BACKEND_ALLOW_SESSION_API_KEYS: flag }, transport),
      error => error instanceof ProxyError && error.status === 422);
  }
  assert.equal(calls, 0);
  const result = await proxyInterview(request(key), "evaluate", "", remote, transport);
  assert.equal(calls, 1); assert.ok(!JSON.stringify(result).includes(key));
  await assert.rejects(proxyInterview(request(key), "evaluate", "", { ...remote,
    BACKEND_API_URL: mockBackend, BACKEND_TRUSTED_ORIGIN: mockBackend }, transport), /unavailable or invalid/);
  assert.equal(calls, 1);
});

test("cross-project bypass ignores frontend system and browser credentials", async () => {
  const remote = { ...env, BACKEND_API_URL: "https://backend.vercel.app",
    BACKEND_TRUSTED_ORIGIN: "https://backend.vercel.app", VERCEL: "1",
    BACKEND_ALLOW_SESSION_API_KEYS: "true", BACKEND_PROTECTION_BYPASS_SECRET: "backend-only-canary",
    VERCEL_AUTOMATION_BYPASS_SECRET: "frontend-only-canary" };
  const browserRequest = request(key);
  browserRequest.headers.set("x-vercel-protection-bypass", "browser-canary");
  const result = await proxyInterview(browserRequest, "evaluate", "", remote, (async (url, init) => {
    const headers = init!.headers as Record<string, string>;
    assert.equal(headers["x-vercel-protection-bypass"], remote.BACKEND_PROTECTION_BYPASS_SECRET);
    for (const secret of [remote.BACKEND_PROTECTION_BYPASS_SECRET, remote.VERCEL_AUTOMATION_BYPASS_SECRET]) {
      assert.ok(!String(url).includes(secret)); assert.ok(!String(init!.body).includes(secret));
    }
    assert.ok(!JSON.stringify(headers).includes(remote.VERCEL_AUTOMATION_BYPASS_SECRET));
    return Response.json(evaluation());
  }) as typeof fetch);
  assert.ok(!JSON.stringify(result).includes(remote.BACKEND_PROTECTION_BYPASS_SECRET));
  for (const value of ["", "contains spaces", "bad\nheader", "x".repeat(513)]) {
    assert.throws(() => backendConfig({ ...remote, BACKEND_PROTECTION_BYPASS_SECRET: value }));
  }
  assert.throws(() => backendConfig({ ...remote, BACKEND_PROTECTION_BYPASS_SECRET: undefined,
    NEXT_PUBLIC_BACKEND_PROTECTION_BYPASS_SECRET: "public-canary" }));
});
