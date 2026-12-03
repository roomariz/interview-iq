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
  const remote = { ...env, BACKEND_API_URL: mockBackend, VERCEL_AUTOMATION_BYPASS_SECRET: "synthetic-bypass" };
  assert.equal(backendConfig(remote).url, mockBackend);
  for (const [configuration, supplied] of [[remote, key], [env, "has spaces"], [env, "x".repeat(513)]] as const) {
    await assert.rejects(proxyInterview(request(supplied), "evaluate", "", configuration, transport),
      error => error instanceof ProxyError && error.status === 422);
  }
  assert.equal(called, false);
});
