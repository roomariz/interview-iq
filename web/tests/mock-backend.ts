// Loopback-only fixture process. It never imports provider code or reads real credentials.
import { createServer } from "node:http";
import { context, evaluation, question } from "./fixtures";
import { validVisitor } from "../lib/visitor";
import { browserLifecycle } from "./browser-lifecycle";
const counts = new Map<string, number>();
const server = createServer(async (req, res) => {
  res.setHeader("Content-Type", "application/json");
  const send = (status: number, data: unknown) => { res.writeHead(status); res.end(JSON.stringify(data)); };
  if (req.url === "/health") return send(200, { status: "ok" });
  const token = String(req.headers["x-interview-visitor"] || "");
  if (req.headers.authorization !== `Bearer ${"local-test-auth-".repeat(3)}` || !validVisitor(token, "local-test-signing-".repeat(3)))
    return send(401, {});
  let raw = "";
  for await (const chunk of req) raw += chunk;
  const body = JSON.parse(raw);
  if (req.url === "/api/interview/providers") return send(200, { mock_mode: true, allow_api_key: true,
    default_provider: "mock", default_model: context.model,
    providers: [{ provider: "google", models: ["gemini-3.5-flash-lite"] },
      { provider: "open-router", models: ["google/gemma-4-31b-it:free", "google/gemma-3-12b-it:free"] },
      { provider: "ollama", models: ["gemma4:cloud"] }] });
  if (req.url === "/api/interview/context") return send(200, context);
  if (req.url === "/api/interview/question") {
    if (body.question_list_count !== context.question_list_count) return send(422, {});
    const key = token + body.question_index;
    const count = counts.get(key) || 0; counts.set(key, count + 1);
    // One deliberate failure tests that Retry keeps question 2 and the same identity.
    if (body.question_index === 2 && count === 0) return send(503, {});
    if (body.question_index > 1 && body.previous_questions.length !== Math.min(body.question_index - 1, 3)) return send(422, {});
    return send(200, { questions: Array.from({ length: context.question_list_count }, (_, i) => ({
      question: i === 0 ? question(body.question_index) : `Prepared alternative ${i}: ${question(body.question_index)}`,
      question_type: "technical" })), meta: {} });
  }
  if (req.url === "/api/interview/evaluate") return send(200, evaluation(body.question, body.answer));
  if (req.url === "/api/interview/example-answer") return send(200, { text: "I would establish a baseline, isolate the bottleneck and define rollback criteria before testing a change." });
  return send(404, {});
});
browserLifecycle(server);
server.listen(8001, "127.0.0.1");
