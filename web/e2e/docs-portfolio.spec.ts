import { test, expect } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { manifest } from "../lib/docs/manifest";

const evidence = resolve(process.env.DOCS_EVIDENCE_ROOT || "../.verification-local/docs-portfolio");
const routes = ["engineering/history-and-skills", "engineering/evaluation-integrity", "engineering/distributed-admission",
  "engineering/deployment-recovery", "resources/roadmap"];

test("portfolio tables, cases and timeline are accessible across themes and viewports", async ({ page }) => {
  test.setTimeout(180000);
  mkdirSync(`${evidence}/screenshots/portfolio`, { recursive: true });
  const scans = [];
  for (const route of routes) for (const theme of ["light", "dark"]) {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto(`/docs/${route}`);
    await page.getByLabel("Documentation theme").selectOption(theme);
    await page.addScriptTag({ path: resolve("node_modules/axe-core/axe.min.js") });
    const result = await page.evaluate(async () => {
      const axe = (window as unknown as { axe: { run: (options: unknown) => Promise<{ violations: unknown[]; incomplete: unknown[] }> } }).axe;
      return axe.run({ runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"] } });
    });
    scans.push({ route, theme, ...result });
    writeFileSync(`${evidence}/portfolio-accessibility.json`, JSON.stringify(scans, null, 2));
    expect(result.violations).toEqual([]);
    for (const width of [1440, 768, 375, 320]) {
      await page.setViewportSize({ width, height: 1000 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      if (width !== 320) await page.screenshot({ path: `${evidence}/screenshots/portfolio/${route.replaceAll("/", "-")}-${theme}-${width}.png`, fullPage: true });
    }
  }
});

test("final route discovery, case headings, source references and search stay local", async ({ page, context }) => {
  const calls: string[] = [];
  page.on("request", request => { if (request.url().includes("/api/interview/")) calls.push(request.url()); });
  await page.goto("/docs");
  await page.getByRole("link", { name: /Technical contributions/ }).click();
  await expect(page.locator("h1")).toHaveText("Contributions");
  await page.goto("/docs/engineering");
  await expect(page.getByRole("region", { name: "Reviewed section directory" }).getByRole("link")).toHaveCount(7);
  await page.getByRole("region", { name: "Reviewed section directory" }).getByRole("link", { name: "History and skills" }).click();
  await expect(page.locator("#technical-skillset-matrix")).toBeVisible();
  await expect(page.locator("#technical-skillset-matrix + p")).toContainText("19 discipline");
  for (const entry of manifest.filter(e => e.contentRevision === "portfolio-1-working-tree")) {
    expect((await page.goto(`/docs/${entry.slug}`))?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveText(entry.title);
    await page.getByText("Source and review information", { exact: true }).click();
    await expect(page.locator(".docs-article-footer")).toContainText(entry.symbols![0]);
  }
  await page.getByRole("button", { name: /Search docs/ }).click();
  await page.getByLabel("Search reviewed pages").fill("measured performance remediation");
  await expect(page.getByRole("dialog").getByRole("link").first()).toHaveAttribute("href", /deployment-recovery#companion-case-study-measured-performance-remediation/);
  expect(calls).toEqual([]);
  expect(await context.cookies()).toEqual([]);
});
