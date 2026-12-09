import { test, expect } from "@playwright/test";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { gzipSync } from "node:zlib";
import { manifest } from "../lib/docs/manifest";
import { answer } from "../tests/fixtures";
import { build } from "esbuild";

const evidence = resolve(process.env.DOCS_EVIDENCE_ROOT || "../.verification-local/docs-advanced");
test("capture synthetic application walkthrough for documentation", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await page.getByRole("button", { name: "Start Setup" }).click();
  await page.getByLabel("CV content").fill("Synthetic Python API experience");
  await page.getByLabel("Job description").fill("Synthetic Python and SQL role");
  await expect(page.getByRole("note")).toContainText("mocked");
  await page.screenshot({ path: `${evidence}/walkthrough/setup.png`, fullPage: true });
  await page.getByRole("button", { name: "Start Interview" }).click();
  await expect(page.getByRole("heading", { name: /scenario 1/ })).toBeVisible();
  await page.getByLabel("Your answer", { exact: true }).fill(answer);
  await page.screenshot({ path: `${evidence}/walkthrough/question.png`, fullPage: true });
  await page.getByRole("button", { name: "Submit Answer" }).click();
  await expect(page.getByRole("heading", { name: "borderline pass", exact: true })).toBeVisible();
  await page.screenshot({ path: `${evidence}/walkthrough/feedback.png`, fullPage: true });
  await page.getByRole("button", { name: "End & View Summary" }).click();
  await expect(page.getByRole("heading", { name: "Interview session complete" })).toBeVisible();
  await page.screenshot({ path: `${evidence}/walkthrough/summary.png`, fullPage: true });
});
test("documentation performance laboratory measurements", async ({ browser }) => {
  test.setTimeout(180000);
  mkdirSync(evidence, { recursive: true });
  const measurements = [];
  for (const width of [1440, 375]) for (const route of ["/docs", "/docs/architecture", "/docs/introduction/quickstart"]) {
    for (let run = 0; run < 3; run++) {
      const context = await browser.newContext({ viewport: { width, height: 900 } });
      const page = await context.newPage();
      await page.addInitScript(() => {
        const metrics = { cls: 0, lcp: 0 };
        Object.assign(window, { labMetrics: metrics });
        new PerformanceObserver(list => { for (const entry of list.getEntries()) {
          const shift = entry as PerformanceEntry & { hadRecentInput: boolean; value: number };
          if (!shift.hadRecentInput) metrics.cls += shift.value;
        } }).observe({ type: "layout-shift", buffered: true });
        new PerformanceObserver(list => { metrics.lcp = list.getEntries().at(-1)?.startTime ?? 0; }).observe({ type: "largest-contentful-paint", buffered: true });
      });
      await page.goto(route); await expect(page.locator("h1")).toBeVisible();
      await page.getByRole("button", { name: /Search docs/ }).click();
      const started = Date.now();
      await page.getByLabel("Search reviewed pages").fill("architecture");
      await expect(page.getByRole("dialog").getByRole("link").first()).toBeVisible();
      const searchMs = Date.now() - started;
      const metrics = await page.evaluate(() => {
        const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming;
        const scripts = performance.getEntriesByType("resource").filter(e => new URL(e.name).pathname.endsWith(".js")) as PerformanceResourceTiming[];
        return { loadMs: navigation.loadEventEnd, domMs: navigation.domContentLoadedEventEnd,
          scriptBytes: scripts.reduce((sum, e) => sum + e.decodedBodySize, 0),
          ...(window as unknown as { labMetrics: { cls: number; lcp: number } }).labMetrics };
      });
      await page.keyboard.press("Escape");
      const navigationStarted = Date.now();
      await page.getByRole("navigation", { name: "Adjacent pages" }).getByRole("link").last().click();
      await expect(page.locator("h1")).toBeVisible();
      const navigationMs = Date.now() - navigationStarted;
      measurements.push({ route, width, run, searchMs, navigationMs, ...metrics });
      await context.close();
    }
  }
  const stage = process.env.DOCS_LAB_STAGE || "final";
  const indexGzip = gzipSync(readFileSync("public/docs-generated/search.json")).length;
  writeFileSync(`${evidence}/performance-${stage}.json`, JSON.stringify({ browser: browser.version(),
    node: process.version, platform: process.platform, throttling: "none; loopback; cold browser contexts", indexGzip, measurements }, null, 2));
  expect(indexGzip).toBeLessThan(50000);
  if (stage !== "baseline") for (const metrics of measurements) {
    expect(metrics.cls).toBeLessThanOrEqual(0.1);
    expect(metrics.scriptBytes).toBeLessThan(800000);
    expect(metrics.searchMs).toBeLessThan(2000);
    expect(metrics.loadMs).toBeLessThan(3000);
    expect(metrics.navigationMs).toBeLessThan(2000);
  }
});

test("documentation accessibility and genuine responsive evidence", async ({ page }) => {
  test.setTimeout(180000);
  const reports = [];
  const routes = ["", "/architecture", "/guides/evaluation-and-feedback", "/development/installation"];
  for (const route of routes) for (const theme of ["light", "dark"]) {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto(`/docs${route}`);
    await page.getByLabel("Documentation theme").selectOption(theme);
    await page.addScriptTag({ path: resolve("node_modules/axe-core/axe.min.js") });
    const result = await page.evaluate(async () => {
      const axe = (window as unknown as { axe: { run: (options: unknown) => Promise<{ violations: unknown[]; incomplete: unknown[] }> } }).axe;
      return axe.run({ runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"] } });
    });
    const contrast = await page.evaluate(() => {
      const luminance = (colour: string) => {
        const rgb = colour.match(/\d+/g)!.slice(0, 3).map(Number).map(v => v / 255).map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
        return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
      };
      const root = getComputedStyle(document.querySelector(".docs-root")!);
      const control = getComputedStyle(document.querySelector(".theme-control select")!);
      const ratio = (a: string, b: string) => { const x = luminance(a), y = luminance(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
      return { text: ratio(root.color, root.backgroundColor), control: ratio(control.borderTopColor, control.backgroundColor) };
    });
    reports.push({ route, theme, contrast, ...result });
    writeFileSync(`${evidence}/accessibility.json`, JSON.stringify(reports, null, 2));
    expect(result.violations).toEqual([]);
    expect(contrast.text).toBeGreaterThanOrEqual(4.5);
    expect(contrast.control).toBeGreaterThanOrEqual(3);
    await page.screenshot({ path: `${evidence}/screenshots/${route.replaceAll("/", "-") || "home"}-${theme}.png`, fullPage: true });
    for (const width of [320, 375, 768]) {
      await page.setViewportSize({ width, height: 900 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
    await page.setViewportSize({ width: 375, height: 812 });
    await page.screenshot({ path: `${evidence}/screenshots/${route.replaceAll("/", "-") || "home"}-${theme}-mobile.png`, fullPage: true });
  }
  for (const entry of manifest.filter(e => e.publication === "approved")) {
    expect((await page.goto(`/docs${entry.slug ? `/${entry.slug}` : ""}`))?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveText(entry.title);
    await expect(page.locator(".revision")).toContainText(entry.contentRevision!);
  }
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/docs/architecture");
  const diagram = page.getByRole("region", { name: "Scrollable architecture or workflow diagram" }).first();
  await diagram.focus(); await page.keyboard.press("ArrowRight");
  await expect.poll(() => diagram.evaluate(element => element.scrollLeft)).toBeGreaterThan(0);
});

test("documentation throttled search and warm navigation budgets", async ({ page, context }) => {
  test.setTimeout(90000);
  await page.goto("/docs");
  const index = await (await page.request.get("/docs-generated/search.json")).json();
  const bundled = await build({ entryPoints: ["lib/docs/search.ts"], bundle: true, format: "iife", globalName: "DocsLab", write: false });
  await page.addScriptTag({ content: bundled.outputFiles[0].text });
  const cdp = await context.newCDPSession(page);
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  const search = await page.evaluate(index => {
    const lab = (window as unknown as { DocsLab: { searchDocs: (data: unknown, query: string) => unknown } }).DocsLab;
    const queries = ["lease", "score confidence", "behavioural", "privacy", "question", "api", "architecture", "retry", "nonexistent-query", "provider"];
    const timings = Array.from({ length: 100 }, (_, i) => {
      const start = performance.now(); lab.searchDocs(index, queries[i % queries.length]); return performance.now() - start;
    }).sort((a, b) => a - b);
    return { queries: 100, cpuRate: 4, p95Ms: timings[94], maxMs: timings[99] };
  }, index);
  expect(search.p95Ms).toBeLessThanOrEqual(100);
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 });
  await page.goto("/docs/architecture");
  const navigation = [];
  for (let i = 0; i < 20; i++) {
    const target = i % 2 ? "/docs/architecture" : "/docs";
    const start = Date.now();
    await page.getByRole("link", { name: i % 2 ? "Explore the architecture" : "Docs", exact: !(i % 2) }).first().click();
    await expect(page).toHaveURL(new RegExp(`${target}$`));
    await expect(page.locator("h1")).toBeVisible();
    navigation.push(Date.now() - start);
  }
  navigation.sort((a, b) => a - b);
  const medianNavigationMs = (navigation[9] + navigation[10]) / 2;
  expect(medianNavigationMs).toBeLessThanOrEqual(500);
  writeFileSync(`${evidence}/throttled-search-navigation.json`, JSON.stringify({ search, transitions: 20, medianNavigationMs, navigation }, null, 2));
});

test("documentation remains readable during mobile slow index loading", async ({ page, context }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/docs/architecture");
  const cdp = await context.newCDPSession(page);
  await cdp.send("Network.enable");
  await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: 64000, uploadThroughput: 32000 });
  const loaded = page.waitForResponse("**/docs-generated/search.json");
  await page.getByRole("button", { name: /Search docs/ }).click();
  await expect(page.getByRole("dialog")).toContainText("Loading documentation search");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("System architecture");
  await (await loaded).finished();
  await page.getByRole("button", { name: /Search docs/ }).click();
  await page.getByLabel("Search reviewed pages").fill("privacy");
  await expect(page.getByRole("dialog").getByRole("link").first()).toBeVisible();
});
