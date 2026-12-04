import assert from "node:assert/strict";
import test from "node:test";
import { backendConfig, mockBackend, ProxyError, proxyInterview } from "../lib/proxy";
import { applyFeedback, buildSummary, defaultSettings, initialSession, performanceBand } from "../lib/session";
import { issueVisitor } from "../lib/visitor";
import { context, evaluation, answer, question } from "./fixtures";

const env = { BACKEND_API_URL: "http://127.0.0.1:8000", BACKEND_API_SECRET: "local-test-auth-".repeat(3),
  BACKEND_VISITOR_SIGNING_KEY: "local-test-signing-".repeat(3) };
function request(body: unknown) {
  return new Request("http://localhost:3000/api/interview/evaluate", { method: "POST",
    headers: { origin: "http://localhost:3000", "content-type": "application/json" }, body: JSON.stringify(body) });
}
const submission = { question: question(1), answer };

test("protected Preview bypass and authentication exist only in server headers", async () => {
  for (const protectedPreview of [false, true]) {
    const config = protectedPreview ? { ...env, BACKEND_API_URL: mockBackend, BACKEND_PROTECTION_BYPASS_SECRET: "synthetic-bypass" } : env;
    const result = await proxyInterview(request(submission), "evaluate", "", config, (async (url, init) => {
      const headers = init!.headers as Record<string, string>;
      assert.equal(headers.Authorization, `Bearer ${env.BACKEND_API_SECRET}`);
      assert.equal(headers["x-vercel-protection-bypass"], protectedPreview ? "synthetic-bypass" : undefined);
      for (const secret of [env.BACKEND_API_SECRET, env.BACKEND_VISITOR_SIGNING_KEY, "synthetic-bypass"]) {
        assert.ok(!String(url).includes(secret)); assert.ok(!String(init!.body).includes(secret));
      }
      assert.equal(init!.redirect, "error");
      return Response.json(evaluation());
    }) as typeof fetch);
    for (const secret of [env.BACKEND_API_SECRET, env.BACKEND_VISITOR_SIGNING_KEY, "synthetic-bypass"])
      assert.ok(!JSON.stringify(result.data).includes(secret));
  }
  assert.throws(() => backendConfig({ ...env, BACKEND_API_SECRET: env.BACKEND_VISITOR_SIGNING_KEY }));
});

test("all missing, empty, partial, null and out-of-range evaluation scores fail closed", async () => {
  for (const scores of [undefined, {}, { relevance: 7 }, null, { ...evaluation().scores, relevance: 99 }]) {
    await assert.rejects(proxyInterview(request(submission), "evaluate", "", env,
      (async () => Response.json({ ...evaluation(), scores })) as typeof fetch), /no valid result/);
  }
  await assert.rejects(proxyInterview(request({ role: "Engineer" }), "context", "", env,
    (async () => Response.json({ tech_stack: [], competencies: [] })) as typeof fetch), /no valid result/);
  for (const body of [{ questions: [], meta: {} }, { questions: [{}], meta: {} }, null]) {
    await assert.rejects(proxyInterview(request(defaultSettings), "question", "", env,
      (async () => Response.json(body)) as typeof fetch), /no valid result/);
  }
  const good = await proxyInterview(request(submission), "evaluate", "", env,
    (async () => Response.json(evaluation())) as typeof fetch);
  assert.deepEqual("scores" in good.data && good.data.scores, evaluation().scores);
});

test("malformed and oversized success bodies and connection failures cannot expose upstream details", async () => {
  for (const [transport, expected] of [
    [async () => new Response("not-json"), 502], [async () => new Response("x".repeat(1048577)), 413],
    [async () => { throw new Error("private network details"); }, 502],
  ] as const) await assert.rejects(proxyInterview(request(submission), "evaluate", "", env, transport as typeof fetch),
    error => error instanceof ProxyError && error.status === expected && !error.message.includes("private"));
  for (const status of [301, 401, 413, 422, 429, 500, 502, 503, 504]) {
    await assert.rejects(proxyInterview(request(submission), "evaluate", "", env,
      (async () => new Response("private upstream body", { status })) as typeof fetch),
    error => error instanceof ProxyError && error.status === ([401, 413, 422, 429, 503, 504].includes(status) ? status : 502)
      && !error.message.includes("private"));
  }
});

test("visitor identity is stable across explicit retries and separate for new visitors", async () => {
  const token = issueVisitor(env.BACKEND_VISITOR_SIGNING_KEY);
  const transport = (async (_url, init) => {
    assert.equal((init!.headers as Record<string, string>)["X-Interview-Visitor"], token);
    assert.deepEqual(JSON.parse(String(init!.body)), { role: "Engineer", cv_context: "", jd_context: "", question_type: "auto" });
    return Response.json(context);
  }) as typeof fetch;
  for (let i = 0; i < 2; i++) assert.equal((await proxyInterview(request({ role: "Engineer" }), "context", token, env, transport)).visitor, token);
  assert.notEqual(issueVisitor(env.BACKEND_VISITOR_SIGNING_KEY), token);
});

test("summary trust and confidence branches preserve current ephemeral-session semantics", () => {
  for (const [trust, confidence, reduced] of [
    ["low", 0.9, true], ["medium", 0.9, true], ["high", 0.9, false],
    ["high", 0.49, true], ["high", 0.5, false], [undefined, undefined, false],
  ] as const) {
    const e = evaluation(); e.trust = { trust_level: trust }; e.evaluation_confidence = { overall: confidence };
    const report = buildSummary(applyFeedback(initialSession(), e), 0);
    assert.equal(report.evaluation_notice, reduced ? "1 question(s) evaluated with reduced confidence." : "");
    assert.equal(report.questions_completed, 1);
  }
  const e = evaluation(); e.scores = { relevance: 8, structure: 8, specificity: 7, communication: 8, problem_solving_approach: 4 };
  e.overall_decision = "fail";
  const distinct = buildSummary(applyFeedback(initialSession(), e), 0);
  assert.equal(distinct.overall_performance, "70% (Good)");
  assert.equal(distinct.answers[0].overall_decision, "fail");
  for (const [score, band] of [[0, "Needs Work"], [3.9, "Needs Work"], [4, "Needs Work"], [6.9, "Needs Work"],
    [7, "Good"], [8.9, "Good"], [9, "Excellent"], [10, "Excellent"]] as const) assert.equal(performanceBand(score), band);
});
