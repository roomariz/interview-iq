import { test, expect } from "@playwright/test";
import { resolve } from "node:path";
const evidence = resolve(process.env.DOCS_EVIDENCE_ROOT || "../.verification-local/docs-advanced", "screenshots/regression");

test("docs published routes, metadata, anchors, neighbours and isolation", async ({ page, context }) => {
  const actions: string[] = [], errors: string[] = [];
  page.on("request", r => { if (r.url().includes("/api/interview/")) actions.push(r.url()); });
  page.on("pageerror", e => errors.push(e.message));
  const response = await page.goto("/docs");
  expect(response?.status()).toBe(200); expect(response?.headers()["set-cookie"]).toBeUndefined();
  await expect(page).toHaveTitle("Documentation | InterviewIQ Docs");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("InterviewIQ documentation");
  await expect(page.locator(".category-grid > *")).toHaveCount(12);
  await page.getByRole("link", { name: "Explore the architecture" }).click();
  await expect(page.locator(".docs-sidebar a[aria-current=page]")).toHaveText("System architecture");
  await expect(page.getByRole("img").first()).toBeVisible();
  await expect(page.getByRole("table")).toBeVisible();
  await page.reload(); await expect(page.getByRole("heading", { level: 1 })).toHaveText("System architecture");
  await page.goto("/docs/architecture/request-lifecycle");
  await page.locator(".docs-toc a").filter({ hasText: "Deadlines and cancellation" }).click();
  await expect(page).toHaveURL(/#deadlines-and-cancellation$/);
  await expect(page.locator(".docs-toc a[aria-current=location]")).toContainText("Deadlines");
  await expect(page.getByRole("navigation", { name: "Adjacent pages" }).getByRole("link")).toHaveCount(2);
  for (const path of ["/docs/engineering/not-approved", "/docs/private-canary", "/docs/api/health.md", "/docs/%252e%252e/.env"]) {
    const missing = await page.goto(path); expect(missing?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "Documentation page not found" })).toBeVisible();
  }
  expect(actions).toEqual([]); expect(await context.cookies()).toEqual([]); expect(errors).toEqual([]);
});
test("docs search keyboard, full text, error retry, safe text and focus return", async ({ page }) => {
  await page.goto("/docs");
  await page.keyboard.press("Control+k");
  const dialog = page.getByRole("dialog", { name: "Search documentation" });
  await expect(dialog).toBeVisible();
  await page.getByLabel("Search reviewed pages").fill("synchronous transport potentially");
  await expect(dialog.getByRole("status")).toHaveText("1 results");
  await page.keyboard.press("ArrowDown"); await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/request-lifecycle/);
  await page.getByRole("button", { name: /Search docs/ }).click();
  await page.getByLabel("Search reviewed pages").fill("<script>alert(1)</script>");
  await expect(dialog).toContainText("No results");
  await page.keyboard.press("Escape"); await expect(page.getByRole("button", { name: /Search docs/ })).toBeFocused();
  await page.reload();
  await page.route("**/docs-generated/search.json", route => route.fulfill({ status: 500, body: "unavailable" }));
  await page.getByRole("button", { name: /Search docs/ }).click(); await expect(dialog).toContainText("Search is unavailable");
  await page.unroute("**/docs-generated/search.json"); await dialog.getByRole("button", { name: "Retry" }).click();
  await page.getByLabel("Search reviewed pages").fill("health"); await expect(dialog.getByRole("link").first()).toBeVisible();
});
test("docs clipboard success and failure, theme persistence and genuine desktop evidence", async ({ page, context }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/docs"); await page.screenshot({ path: `${evidence}/desktop-home.png`, fullPage: true });
  await page.goto("/docs/architecture"); await page.screenshot({ path: `${evidence}/desktop-technical.png`, fullPage: true });
  await page.goto("/docs/api/health");
  await expect(page.getByRole("note", { name: "Warning" })).toContainText("Warning:");
  await expect(page.getByRole("note", { name: "Warning" })).not.toContainText("[!WARNING]");
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.getByRole("button", { name: "Copy code" }).click();
  await expect(page.getByRole("status")).toHaveText("Copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('{"status":"ok"}');
  await page.screenshot({ path: `${evidence}/code-table.png`, fullPage: true });
  await page.evaluate(() => { Object.defineProperty(navigator, "clipboard", { value: { writeText: () => Promise.reject(new Error("denied")) }, configurable: true }); });
  await page.getByRole("button", { name: "Copy code" }).click(); await expect(page.getByRole("status")).toHaveText("Select and copy the code manually");
  await page.getByLabel("Documentation theme").selectOption("dark");
  await expect(page.locator(".docs-root")).toHaveAttribute("data-theme", "dark");
  await page.screenshot({ path: `${evidence}/dark-technical.png`, fullPage: true });
  await page.reload(); await expect(page.locator(".docs-root")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("link", { name: "Launch InterviewIQ" }).click();
  await expect(page.getByRole("heading", { name: /Build confidence/ })).toBeVisible();
  await expect(page.locator(".docs-root")).toHaveCount(0);
});
test("docs mobile drawer, keyboard modal and reflow at approved widths", async ({ page }) => {
  for (const width of [320, 375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 }); await page.goto("/docs/architecture");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  await page.setViewportSize({ width: 375, height: 812 }); await page.goto("/docs");
  await page.screenshot({ path: `${evidence}/mobile-home.png`, fullPage: true });
  const menu = page.getByRole("button", { name: "Menu", exact: true }); await menu.click();
  const drawer = page.getByRole("dialog", { name: "Documentation", exact: true }); await expect(drawer).toBeVisible();
  await expect(drawer.getByRole("button", { name: "Close" })).toBeFocused();
  await page.screenshot({ path: `${evidence}/mobile-drawer.png` });
  await page.keyboard.press("Shift+Tab"); await expect(drawer.getByRole("link", { name: "Launch InterviewIQ" })).toBeFocused();
  await page.keyboard.press("Escape"); await expect(menu).toBeFocused();
  await menu.click(); await drawer.locator("summary").filter({ hasText: "API reference" }).click();
  await drawer.getByRole("link", { name: "Health", exact: true }).click();
  await expect(drawer).not.toBeVisible(); await expect(page.getByRole("heading", { level: 1 })).toHaveText("Health");
  await menu.click(); await page.setViewportSize({ width: 1440, height: 900 }); await expect(drawer).not.toBeVisible();
});
test("docs new-tab link preserves configured application state", async ({ page, context }) => {
  await page.goto("/"); await page.getByRole("button", { name: "Start Setup" }).click();
  await page.getByLabel("CV content").fill("Synthetic preserved configuration");
  const popup = context.waitForEvent("page"); await page.getByRole("link", { name: "Documentation (opens in a new tab)" }).click();
  const docs = await popup; await docs.waitForLoadState(); await expect(docs).toHaveURL(/\/docs$/);
  await expect(page.getByLabel("CV content")).toHaveValue("Synthetic preserved configuration");
  expect(await docs.evaluate(() => window.opener)).toBeNull(); await docs.close();
});
test("docs no-JS reading, anchors and navigation remain available", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 375, height: 812 } });
  const page = await context.newPage(); await page.goto("http://127.0.0.1:3001/docs/api/health");
  await expect(page.getByRole("heading", { name: "Health", exact: true })).toBeVisible();
  await expect(page.getByRole("table")).toBeVisible();
  await expect(page.getByRole("navigation", { name: "All published documentation" })).toBeVisible();
  await page.getByRole("navigation", { name: "All published documentation" }).getByRole("link", { name: "System architecture" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("System architecture"); await context.close();
});
test("docs denied storage, system theme, modal focus and 400 percent reflow", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", { get() { throw new Error("denied"); } });
  });
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  await page.setViewportSize({ width: 320, height: 900 }); await page.goto("/docs/api/health");
  await expect(page.locator(".docs-root")).toHaveCSS("background-color", "rgb(16, 24, 32)");
  await page.getByLabel("Documentation theme").selectOption("light");
  await expect(page.locator(".docs-root")).toHaveCSS("background-color", "rgb(255, 255, 255)");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByRole("button", { name: /Search docs/ }).click();
  const modal = page.getByRole("dialog", { name: "Search documentation" });
  await modal.getByRole("button", { name: "Close" }).focus();
  await page.keyboard.press("Shift+Tab"); await expect(modal.getByRole("link", { name: "Practice quickstart" })).toBeFocused();
  await page.keyboard.press("Tab"); await expect(modal.getByRole("button", { name: "Close" })).toBeFocused();
  await page.keyboard.press("Escape"); await expect(page.getByRole("button", { name: /Search docs/ })).toBeFocused();
});
