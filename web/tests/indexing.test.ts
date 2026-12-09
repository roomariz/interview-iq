import test from "node:test";
import assert from "node:assert/strict";
import { indexingMetadata, publicPaths, productionOrigin, isProduction } from "../lib/indexing";
import sitemap from "../app/sitemap";
import robots from "../app/robots";

test("indexing allows only root and all 75 approvals on the fixed Production origin", () => {
  assert.equal(publicPaths().length, 76);
  assert.equal(new Set(publicPaths()).size, 76);
  for (const path of publicPaths()) {
    assert.equal(indexingMetadata(path, "production").robots, undefined);
    assert.deepEqual(indexingMetadata(path, "production").alternates, { canonical: productionOrigin + path });
    assert.deepEqual(indexingMetadata(path, "preview").robots, { index: false, follow: false });
  }
  for (const path of ["/api/health", "/docs/private-canary", "/docs/missing", "/docs/../secret", "/docs?key=private"]) {
    assert.deepEqual(indexingMetadata(path, "production"), { robots: { index: false, follow: false }, alternates: { canonical: null } });
  }
});

test("unknown, development and Preview builds fail closed for indexing and sitemap", () => {
  const prior = process.env.VERCEL_ENV;
  try {
    for (const value of ["", "development", "preview", "Production", "production.evil", "production"]) {
      process.env.VERCEL_ENV = value;
      const enabled = value === "production";
      assert.equal(isProduction(), enabled);
      assert.equal(sitemap().length, enabled ? 76 : 0);
      assert.deepEqual(robots(), enabled ? { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: productionOrigin + "/sitemap.xml" } : { rules: { userAgent: "*", disallow: "/" } });
    }
    delete process.env.VERCEL_ENV;
    assert.equal(isProduction(), false);
  } finally { if (prior === undefined) delete process.env.VERCEL_ENV; else process.env.VERCEL_ENV = prior; }
});
