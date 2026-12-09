import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { approvedPublicInputs, hashInputs, seal, verifyCandidate, writeContext } from "../scripts/release-inputs";
import { assets } from "../lib/docs/assets";

test("release evidence detects changed bytes, missing files and extra inputs", () => {
  const root = mkdtempSync(join(tmpdir(), "iq-release-"));
  try {
    writeFileSync(join(root, "page.ts"), "approved\r\n");
    const original = hashInputs(root, ["page.ts"]), saved = seal(original);
    verifyCandidate(saved, hashInputs(root, ["page.ts"]));
    writeFileSync(join(root, "page.ts"), "approved\n");
    assert.throws(() => verifyCandidate(saved, hashInputs(root, ["page.ts"])), /differ/);
    writeFileSync(join(root, "page.ts"), "approved\r\n");
    writeFileSync(join(root, "extra.ts"), "unreviewed");
    assert.throws(() => verifyCandidate(saved, hashInputs(root, ["page.ts", "extra.ts"])), /differ/);
    rmSync(join(root, "page.ts"));
    assert.throws(() => hashInputs(root, ["page.ts"]));
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test("declared build context preserves raw bytes and excludes private and unapproved source", () => {
  const root = mkdtempSync(join(tmpdir(), "iq-release-context-"));
  try {
    writeFileSync(join(root, "approved.md"), "approved\r\n");
    writeFileSync(join(root, ".env.local"), "synthetic private fixture");
    writeFileSync(join(root, "draft.md"), "not approved");
    const inputs = { version: 1, identity: "test", routes: [], frontend: hashInputs(root, ["approved.md"]),
      buildReferences: [], verification: [], backendCompatibility: [] };
    const target = join(root, "context");
    writeContext(target, inputs, root);
    assert.deepEqual(readFileSync(join(target, "approved.md")), readFileSync(join(root, "approved.md")));
    assert.equal(existsSync(join(target, ".env.local")), false);
    assert.equal(existsSync(join(target, "draft.md")), false);
    verifyCandidate(JSON.parse(readFileSync(join(target, "candidate.json"), "utf8")), inputs);
    assert.throws(() => writeContext(target, inputs, root), /already exists/);
    writeFileSync(join(root, "approved.md"), "changed after review");
    assert.throws(() => writeContext(join(root, "drifted"), inputs, root), /bytes differ/);
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test("release inputs reject private paths and traversal without reading them", () => {
  const root = mkdtempSync(join(tmpdir(), "iq-release-boundary-"));
  try {
    for (const path of ["../outside", ".env.local", ".git/config", "a/../outside", ".verification-local/receipt.json", "a\\b"]) {
      assert.throws(() => hashInputs(root, [path]), /Unsafe/);
    }
    assert.throws(() => verifyCandidate({ candidateId: "forged", inputs: [] }, []), /differ/);
    for (const asset of assets) {
      const file = join(root, `web/public${asset.url}`);
      mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, "synthetic asset");
    }
    assert.equal(approvedPublicInputs(root).length, assets.length);
    writeFileSync(join(root, "web/public/unreviewed.json"), "private fixture");
    assert.throws(() => approvedPublicInputs(root), /Unexpected public/);
  } finally { rmSync(root, { recursive: true, force: true }); }
});
