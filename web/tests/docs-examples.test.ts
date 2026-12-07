import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { contracts, contextRequest, providerOptions, questionRequest, type Action } from "../lib/contracts";

test("advanced API examples are accepted by browser request and response contracts", () => {
  for (const action of Object.keys(contracts) as Action[]) {
    const body = readFileSync(`content/docs/api/${action}.md`, "utf8");
    const fixtures = [...body.matchAll(/```json\r?\n([\s\S]*?)\r?\n```/g)].map(match => JSON.parse(match[1]));
    assert.equal(fixtures.length, 2, action);
    assert.ok(contracts[action][0].safeParse(fixtures[0]).success, `${action} request`);
    assert.ok(contracts[action][1].safeParse(fixtures[1]).success, `${action} response`);
  }
});

test("documented contract differences are explicit rather than assumed equivalence", () => {
  assert.equal(questionRequest.safeParse({ role: "Engineer" }).success, false);
  assert.equal(contracts.providers[0].safeParse({ provider: "google", model: "synthetic-model" }).success, false);
  assert.equal(providerOptions.safeParse({ providers: [{ provider: "google", models: [] }],
    allow_api_key: false, default_provider: "google", default_model: "synthetic-model" }).success, false);
  assert.equal(contextRequest.safeParse({ role: "Engineer", cv_context: null }).success, false);
});
