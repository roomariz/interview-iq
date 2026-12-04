import assert from "node:assert/strict";
import test from "node:test";
import { contextResponse } from "../lib/contracts";
import { applyFeedback, buildSummary, initialSession } from "../lib/session";
import { mockBackend, proxyInterview } from "../lib/proxy";
import { context, evaluation } from "./fixtures";

test("real session reports omit mock disclaimers; mock sessions keep them", () => {
  const session = applyFeedback({ ...initialSession(), context: { ...context, mock_mode: false } }, evaluation());
  assert.equal(buildSummary(session).demonstration_notice, undefined);
  assert.match(buildSummary({ ...session, context }).demonstration_notice!, /mocked/);
  const legacy = Object.fromEntries(Object.entries(context).filter(([key]) => key !== "mock_mode"));
  assert.equal(contextResponse.parse(legacy).mock_mode, false);
});

test("the existing protected mocked destination cannot claim live mode", async () => {
  const env = { BACKEND_API_URL: mockBackend, BACKEND_API_SECRET: "synthetic-auth-".repeat(3),
    BACKEND_VISITOR_SIGNING_KEY: "synthetic-signing-".repeat(3), BACKEND_PROTECTION_BYPASS_SECRET: "synthetic" };
  const request = new Request("http://localhost:3000/api/interview/context", { method: "POST",
    headers: { origin: "http://localhost:3000", "content-type": "application/json" }, body: JSON.stringify({ role: "Engineer" }) });
  const result = await proxyInterview(request, "context", "", env,
    (async () => Response.json({ ...context, mock_mode: false })) as typeof fetch);
  assert.equal("mock_mode" in result.data && result.data.mock_mode, true);
});
