import { test, expect } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { build } from "esbuild";
import { loadCatalogue } from "../lib/docs/content";
import { manifest } from "../lib/docs/manifest";
import { docUrl } from "../lib/docs/types";
import { searchDocs } from "../lib/docs/search";
import { queries } from "../tests/docs-search-corpus";

const evidence = resolve(process.env.DOCS_EVIDENCE_ROOT || "../.verification-local/docs-performance");
const baseline = loadCatalogue(manifest).map(p => ({ url: docUrl(p.entry), title: p.entry.title,
  description: p.entry.description, text: p.text, headings: p.headings }));

test("docs compact search keeps original excerpts and full-page coverage through canonical HTML", async ({ page }) => {
  test.setTimeout(180000);
  mkdirSync(`${evidence}/screenshots/search`, { recursive: true });
  const html = [];
  for (const entry of baseline) {
    const response = await page.request.get(entry.url);
    expect(response.status()).toBe(200);
    html.push({ url: entry.url, html: await response.text(), expected: entry.text });
  }
  await page.goto("/docs");
  const bundled = await build({ entryPoints: ["lib/docs/search-index.ts"], bundle: true, format: "iife", globalName: "SearchQuality", write: false });
  await page.addScriptTag({ content: bundled.outputFiles[0].text });
  const comparisons = await page.evaluate(rows => {
    const lib = (window as unknown as { SearchQuality: { extractDocsText: (html: string) => string } }).SearchQuality;
    return rows.map(row => {
      const actual = lib.extractDocsText(row.html);
      return { url: row.url, equal: actual === row.expected,
        ...(actual === row.expected ? {} : { expected: row.expected, actual }) };
    });
  }, html);
  writeFileSync(`${evidence}/search-context-equivalence.json`, JSON.stringify(comparisons, null, 2));
  expect(comparisons.filter(result => !result.equal)).toEqual([]);
  const observations = [];
  for (const theme of ["light", "dark"]) for (const width of [1440, 375]) {
    await page.setViewportSize({ width, height: 900 });
    await page.getByLabel("Documentation theme").selectOption(theme);
    await page.getByRole("button", { name: /Search docs/ }).click();
    const dialog = page.getByRole("dialog", { name: "Search documentation" });
    for (const query of queries.filter(query => searchDocs(baseline, query).length).slice(0, 10)) {
      const expected = searchDocs(baseline, query)[0], start = Date.now();
      await page.getByLabel("Search reviewed pages").fill(query);
      const first = dialog.getByRole("link").first();
      await expect(first).toHaveAttribute("href", expected.href);
      await expect(first.locator("span")).toHaveText(expected.snippet);
      observations.push({ query, theme, width, contextReadyMs: Date.now() - start });
    }
    await page.screenshot({ path: `${evidence}/screenshots/search/${theme}-${width}.png`, fullPage: true });
    await page.keyboard.press("Escape");
  }
  writeFileSync(`${evidence}/search-quality.json`, JSON.stringify({ pages: baseline.length, queries, observations }, null, 2));
});
