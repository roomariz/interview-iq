import { expect, test } from "@playwright/test";
import { answer } from "../tests/fixtures";

test("hosted personal-key mode requires a provider choice before submission", async ({ page }) => {
  await page.route("**/api/interview/providers", route => route.fulfill({ json: {
    mock_mode: false, api_key_required: true, allow_api_key: true,
    providers: [{ provider: "google", models: ["gemini-3.5-flash-lite"] }],
    default_provider: "google", default_model: "gemini-3.5-flash-lite",
  } }));
  await page.goto("/");
  await page.getByRole("button", { name: "Start Setup" }).click();
  const provider = page.getByRole("combobox", { name: "AI provider", exact: true });
  await expect(provider).toHaveAttribute("required", "");
  await expect(provider.getByRole("option", { name: "Choose a provider", includeHidden: true })).toBeAttached();
  await page.getByRole("button", { name: "Start Interview" }).click();
  await expect(page.getByRole("heading", { name: "Set up your interview" })).toBeVisible();
  await provider.selectOption("google");
  await expect(page.getByLabel("Your API key", { exact: true })).toHaveAttribute("required", "");
});

test("provider selection binds models, carries a private session key and clears on restart", async ({ page }) => {
  const key = "synthetic-personal-provider-key";
  const submissions: { action: string; body: Record<string, unknown>; key: string | undefined }[] = [];
  page.on("request", request => {
    if (request.url().includes("/api/interview/") && !request.url().endsWith("/providers")) {
      submissions.push({ action: request.url().split("/").at(-1)!, body: request.postDataJSON(),
        key: request.headers()["x-interview-provider-key"] });
    }
  });
  await page.goto("/");
  await page.getByRole("button", { name: "Start Setup" }).click();
  await expect(page.getByRole("combobox", { name: "AI provider", exact: true }).getByRole("option", { name: "Google Gemini", includeHidden: true })).toBeAttached();
  await page.getByRole("combobox", { name: "AI provider", exact: true }).selectOption("google");
  await expect(page.getByRole("combobox", { name: "AI model", exact: true })).toHaveValue("gemini-3.5-flash-lite");
  await expect(page.getByRole("combobox", { name: "AI model", exact: true }).getByRole("option", { includeHidden: true })).toHaveCount(1);
  await page.getByLabel("Your API key", { exact: true }).fill(key);
  await expect(page.getByLabel("Your API key", { exact: true })).toHaveAttribute("type", "password");
  await page.getByRole("combobox", { name: "AI provider", exact: true }).selectOption("open-router");
  await expect(page.getByLabel("Your API key", { exact: true })).toHaveValue("");
  await page.getByRole("combobox", { name: "AI model", exact: true }).selectOption("google/gemma-3-12b-it:free");
  await page.getByLabel("Your API key", { exact: true }).fill(key);
  await page.getByRole("button", { name: "Start Interview" }).click();
  await expect(page.getByRole("heading", { name: /scenario 1/ })).toBeVisible();
  await page.getByLabel("Your answer", { exact: true }).fill(answer);
  await page.getByRole("button", { name: "Submit Answer" }).click();
  await expect(page.getByRole("heading", { name: "borderline pass", exact: true })).toBeVisible();
  for (const action of ["context", "question", "evaluate"]) {
    const request = submissions.find(item => item.action === action)!;
    expect(request.body.provider).toBe("open-router");
    expect(request.body.model).toBe("google/gemma-3-12b-it:free");
    expect(request.key).toBe(key);
    expect(JSON.stringify(request.body)).not.toContain(key);
  }
  expect(await page.evaluate(() => JSON.stringify({ local: { ...localStorage }, session: { ...sessionStorage } }))).not.toContain(key);
  await page.getByRole("button", { name: "End & View Summary" }).click();
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download Session JSON" }).click();
  const path = await (await download).path();
  const { readFile } = await import("node:fs/promises");
  expect(await readFile(path!, "utf8")).not.toContain(key);
  await page.getByRole("button", { name: "Restart", exact: true }).click();
  await expect(page.getByRole("combobox", { name: "AI provider", exact: true })).toHaveValue("");
  await page.getByRole("combobox", { name: "AI provider", exact: true }).selectOption("google");
  await expect(page.getByLabel("Your API key", { exact: true })).toHaveValue("");
  await page.getByLabel("Your API key", { exact: true }).fill(key);
  await page.reload();
  await page.getByRole("button", { name: "Start Setup" }).click();
  await page.getByRole("combobox", { name: "AI provider", exact: true }).selectOption("google");
  await expect(page.getByLabel("Your API key", { exact: true })).toHaveValue("");
});
