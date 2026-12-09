import { test, expect } from "@playwright/test";
import { isProduction, productionOrigin } from "../lib/indexing";

test("indexing routes, root, API and invalid paths enforce environment boundaries", async ({ request }) => {
  const root = await request.get("/");
  expect(root.status()).toBe(200);
  const html = await root.text();
  expect(html.includes('name="robots" content="noindex')).toBe(!isProduction());
  if (isProduction()) expect(html).toContain(`rel="canonical" href="${productionOrigin}/"`);
  else expect(root.headers()["x-robots-tag"]).toBe("noindex, nofollow");
  const sitemap = await request.get("/sitemap.xml"), xml = await sitemap.text();
  expect(sitemap.status()).toBe(200);
  expect([...xml.matchAll(/<loc>/g)]).toHaveLength(isProduction() ? 76 : 0);
  expect(xml).not.toMatch(/private-canary|\.env/);
  for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    expect(new URL(match[1]).pathname.startsWith("/api/")).toBe(false);
  }
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain(isProduction() ? `Sitemap: ${productionOrigin}/sitemap.xml` : "Disallow: /");
  for (const path of ["/docs/private-canary", "/docs/not-approved", "/doc/audit/2026-12-04/repository-audit-report.md"]) {
    const response = await request.get(path), missing = await response.text();
    expect(response.status()).toBe(404);
    expect(missing).toContain('name="robots" content="noindex');
    expect(missing).not.toContain('rel="canonical"');
    expect(missing).not.toContain("PRIVATE_PUBLICATION_CANARY");
  }
  const api = await request.get("/api/interview/providers");
  expect(api.status()).toBe(405);
  expect(api.headers()["x-robots-tag"]).toBe("noindex, nofollow");
});
