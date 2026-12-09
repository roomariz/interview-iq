import { test } from "node:test";
import assert from "node:assert/strict";
import { validateTraceability } from "../lib/docs/traceability";
import { manifest } from "../lib/docs/manifest";

test("published documentation references existing sources, symbols, tests and requirements", () => {
  validateTraceability(manifest);
  const page = manifest[0];
  for (const change of [
    { testRefs: [] }, { requirements: ["FR-99.9"] },
    { symbols: ["web/lib/session.ts#missingSymbol"] },
    { implementationRefs: ["../outside.ts"] },
    { testRefs: ["tests/missing.py"] },
  ]) assert.throws(() => validateTraceability([{ ...page, ...change }]));
});

test("Phase 4 includes every introductory, user and foundational developer route", () => {
  for (const group of ["introduction", "guides", "architecture", "development"]) {
    for (const entry of manifest.filter(e => e.group === group)) assert.equal(entry.publication, "approved", entry.slug);
  }
  for (const slug of ["ai", "security", "security/privacy-and-data-lifecycle", "engineering", "resources/revisions"]) {
    assert.equal(manifest.find(e => e.slug === slug)?.publication, "approved", slug);
  }
});

test("advanced technical and final portfolio route scope is complete", () => {
  for (const entry of manifest.filter(e => ["ai", "security", "api", "testing", "operations"].includes(e.group))) {
    assert.equal(entry.publication, "approved", entry.slug);
  }
  assert.equal(manifest.filter(e => e.publication !== "approved").length, 0);
  for (const entry of manifest.filter(e => ["engineering", "resources"].includes(e.group))) {
    assert.equal(entry.publication, "approved", entry.slug);
  }
});
