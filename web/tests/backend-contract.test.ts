import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createInterface } from "node:readline";
import test from "node:test";
import { proxyInterview } from "../lib/proxy";
import { defaultSettings } from "../lib/session";

test("Next.js proxy contracts accept actual authenticated FastAPI responses", async () => {
  const child = spawn(process.env.PYTHON || "python", ["-m", "tests.api_contract_bridge"], {
    cwd: "..", env: { ...process.env, APP_ENV: "test" }, stdio: ["pipe", "pipe", "pipe"],
  });
  const lines = createInterface({ input: child.stdout });
  let diagnostics = "";
  child.stderr.on("data", chunk => { diagnostics += chunk; });
  const replies = lines[Symbol.asyncIterator]();
  const transport = (async (_url, init) => {
    child.stdin.write(JSON.stringify({ action: String(_url).split("/").at(-1),
      headers: init!.headers, body: JSON.parse(String(init!.body)) }) + "\n");
    const line = await replies.next();
    assert.equal(line.done, false, diagnostics);
    const response = JSON.parse(line.value!);
    return Response.json(response.data, { status: response.status });
  }) as typeof fetch;
  const env = { BACKEND_API_URL: "http://127.0.0.1:8000", BACKEND_API_SECRET: "local-test-auth-".repeat(3),
    BACKEND_VISITOR_SIGNING_KEY: "local-test-signing-".repeat(3) };
  let token = "";
  async function call(action: string, body: unknown) {
    const request = new Request(`http://localhost:3000/api/interview/${action}`, { method: "POST",
      headers: { "content-type": "application/json", origin: "http://localhost:3000" }, body: JSON.stringify(body) });
    const result = await proxyInterview(request, action, token, env, transport);
    if (token) assert.equal(result.visitor, token);
    token = result.visitor;
    return result.data;
  }
  try {
    const context = await call("context", { role: "Backend Engineer", cv_context: "Python", jd_context: "Python SQL" });
    assert.ok("session_question_limit" in context);
    const result = await call("question", defaultSettings);
    assert.ok("questions" in result);
    const answer = "I would measure latency, inspect the slow query and verify the result with representative traffic.";
    const feedback = await call("evaluate", { question: "How would you diagnose a slow backend request?", answer });
    assert.ok("scores" in feedback);
    assert.equal("answer" in feedback && feedback.answer, answer);
    assert.equal("overall_decision" in feedback && feedback.overall_decision, "fail");
    const example = await call("example-answer", { answer });
    assert.equal("text" in example && example.text, "Synthetic example answer.");
  } finally { child.stdin.end(); child.kill(); lines.close(); }
});
