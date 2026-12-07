import { test, expect } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { manifest } from "../lib/docs/manifest";

const evidence = resolve(process.env.DOCS_EVIDENCE_ROOT || "../.verification-local/release-candidate/browser", "accessibility-trees");
test("all 75 browser accessibility trees expose article headings, landmarks and named controls", async ({ page, context }) => {
  test.setTimeout(180000);
  mkdirSync(evidence, { recursive: true });
  const cdp = await context.newCDPSession(page);
  await cdp.send("Accessibility.enable");
  const rows = [];
  for (const entry of manifest) {
    await page.goto(`/docs${entry.slug ? `/${entry.slug}` : ""}`);
    await expect(page.locator("h1")).toHaveText(entry.title);
    const tree = await cdp.send("Accessibility.getFullAXTree");
    const nodes = tree.nodes.filter(node => !node.ignored);
    expect(nodes.filter(node => node.role?.value === "main")).toHaveLength(1);
    expect(nodes.some(node => node.role?.value === "heading" && node.name?.value === entry.title &&
      node.properties?.some(property => property.name === "level" && property.value.value === 1))).toBe(true);
    expect(nodes.some(node => node.role?.value === "navigation" && node.name?.value === "All published documentation")).toBe(true);
    for (const node of nodes.filter(node => ["button", "combobox", "link", "image"].includes(node.role?.value))) {
      expect(node.name?.value?.trim(), `${entry.slug}: unnamed ${node.role?.value}`).toBeTruthy();
    }
    const levels = await page.locator("main h1, main h2, main h3").evaluateAll(headings => headings.map(h => Number(h.tagName.slice(1))));
    for (let i = 1; i < levels.length; i++) expect(levels[i]).toBeLessThanOrEqual(levels[i - 1] + 1);
    for (const table of await page.getByRole("table").all()) {
      await expect(table.locator("caption")).toHaveText("Technical reference");
      expect(await table.locator('th[scope="col"]').count()).toBeGreaterThan(0);
    }
    rows.push({ slug: entry.slug, nodes: nodes.length, headingLevels: levels });
    writeFileSync(`${evidence}/${entry.slug.replaceAll("/", "-") || "home"}.json`, JSON.stringify(tree));
  }
  writeFileSync(`${evidence}/summary.json`, JSON.stringify({ browser: context.browser()!.version(), platform: process.platform, rows }, null, 2));
});

test("keyboard interactions expose expanded states, dialog roles, input values and restored focus", async ({ page, context }) => {
  mkdirSync(evidence, { recursive: true });
  const cdp = await context.newCDPSession(page);
  await cdp.send("Accessibility.enable");
  const capture = async (name: string) => {
    const tree = await cdp.send("Accessibility.getFullAXTree");
    writeFileSync(`${evidence}/${name}.json`, JSON.stringify(tree));
    return tree.nodes.filter(node => !node.ignored);
  };
  await page.goto("/docs");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  const summary = page.locator(".docs-sidebar summary").filter({ hasText: "Architecture" });
  await summary.focus(); await page.keyboard.press("Enter");
  let nodes = await capture("sidebar-expanded");
  expect(nodes.some(node => node.name?.value === "System architecture" && node.properties?.some(p => p.name === "expanded" && p.value.value === true))).toBe(true);
  await page.keyboard.press("Enter");
  nodes = await capture("sidebar-collapsed");
  expect(nodes.some(node => node.name?.value === "System architecture" && node.properties?.some(p => p.name === "expanded" && p.value.value === false))).toBe(true);
  await page.keyboard.press("Control+k");
  await expect(page.getByLabel("Search reviewed pages")).toBeFocused();
  await page.keyboard.type("Redis");
  await expect(page.getByRole("dialog").getByRole("link").first()).toBeVisible();
  nodes = await capture("search-results");
  expect(nodes.some(node => node.role?.value === "dialog" && node.name?.value === "Search documentation")).toBe(true);
  expect(nodes.some(node => node.role?.value === "textbox" && node.name?.value === "Search reviewed pages" && node.value?.value === "Redis")).toBe(true);
  await page.keyboard.press("ArrowDown"); await page.keyboard.press("Enter");
  await expect(page.locator("#docs-title")).toBeFocused();
  await page.keyboard.press("Control+k"); await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: /Search docs/ })).toBeFocused();
  await page.setViewportSize({ width: 375, height: 812 });
  await page.getByRole("button", { name: "Menu", exact: true }).focus();
  await page.keyboard.press("Enter");
  nodes = await capture("mobile-drawer");
  expect(nodes.some(node => node.role?.value === "dialog" && node.name?.value === "Documentation" && node.properties?.some(p => p.name === "modal" && p.value.value === true))).toBe(true);
  await page.keyboard.press("Escape");
  // Native focus restoration precedes the close handler, which also restores Menu focus.
  await expect(page.locator(".docs-drawer nav")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Menu", exact: true })).toBeFocused();
  await page.getByLabel("Documentation theme").focus();
  await expect(page.getByLabel("Documentation theme")).toBeFocused();
  await page.keyboard.press("Home"); await page.keyboard.press("ArrowDown");
  await expect(page.getByLabel("Documentation theme")).toHaveValue("light");
  await capture("theme-light");
});
