import { test, expect } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const evidence = resolve(process.env.DOCS_EVIDENCE_ROOT || "../.verification-local/docs-advanced");
const routes = ["ai/relevance", "ai/evaluation-and-scoring", "api", "api/question",
  "security/authentication-and-identities", "security/redis-and-concurrency", "operations", "testing"];

test("advanced docs render safely with diagrams, examples, themes and responsive accessibility", async ({ page, context }) => {
  test.setTimeout(240000);
  mkdirSync(`${evidence}/screenshots/advanced`, { recursive: true });
  const reports = [];
  const calls: string[] = [], errors: string[] = [];
  page.on("request", request => { if (request.url().includes("/api/interview/")) calls.push(request.url()); });
  page.on("pageerror", error => errors.push(error.message));
  for (const route of routes) for (const theme of ["light", "dark"]) {
    await page.setViewportSize({ width: 1440, height: 1000 });
    expect((await page.goto(`/docs/${route}`))?.status()).toBe(200);
    await page.getByLabel("Documentation theme").selectOption(theme);
    await expect(page.locator(".revision")).toContainText("advanced-1-working-tree");
    await page.addScriptTag({ path: resolve("node_modules/axe-core/axe.min.js") });
    const scan = await page.evaluate(async () => {
      const axe = (window as unknown as { axe: { run: (options: unknown) => Promise<{ violations: unknown[]; incomplete: unknown[] }> } }).axe;
      return axe.run({ runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"] } });
    });
    reports.push({ route, theme, ...scan });
    writeFileSync(`${evidence}/advanced-accessibility.json`, JSON.stringify(reports, null, 2));
    expect(scan.violations).toEqual([]);
    for (const img of await page.getByRole("img").all()) {
      await expect(img).toBeVisible();
      expect(await img.evaluate(element => (element as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    }
    await page.screenshot({ path: `${evidence}/screenshots/advanced/${route.replaceAll("/", "-")}-${theme}.png`, fullPage: true });
    for (const width of [320, 375, 768]) {
      await page.setViewportSize({ width, height: 900 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
    await page.setViewportSize({ width: 375, height: 812 });
    await page.screenshot({ path: `${evidence}/screenshots/advanced/${route.replaceAll("/", "-")}-${theme}-mobile.png`, fullPage: true });
  }
  await page.goto("/docs/api/question");
  await expect(page.getByRole("region", { name: "json code example" })).toHaveCount(2);
  await page.getByRole("button", { name: "Copy code" }).first().click();
  await expect(page.getByRole("status").first()).toHaveText(/Copied|Select and copy/);
  expect(calls).toEqual([]);
  expect(await context.cookies()).toEqual([]);
  expect(errors).toEqual([]);
});
