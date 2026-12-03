import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { answer, context, evaluation, question } from "../tests/fixtures";

for (const mocked of [false, true]) test(`demo labels follow server mode: mocked=${mocked}`, async ({ page }) => {
  await page.route("**/api/interview/*", async route => {
    const action = route.request().url().split("/").at(-1);
    const body = route.request().postDataJSON();
    const data = action === "providers" ? { providers: [], allow_api_key: false,
      default_provider: "google", default_model: "gemini-3.5-flash-lite", mock_mode: mocked }
      : action === "context" ? { ...context, mock_mode: mocked }
      : action === "question" ? { questions: [{ question: question(1) }], meta: {} }
      : evaluation(body.question, body.answer);
    await route.fulfill({ json: data });
  });
  await page.goto("/");
  await page.getByRole("button", { name: "Start Setup" }).click();
  await expect(page.getByRole("combobox", { name: "AI model", exact: true })).toContainText("gemini-3.5-flash-lite");
  const badge = page.getByText("MOCK DEMONSTRATION", { exact: true });
  const notice = page.getByText(/Demonstration only — model responses are mocked/);
  await expect(badge).toHaveCount(mocked ? 1 : 0);
  await expect(notice).toHaveCount(mocked ? 1 : 0);
  await page.getByRole("button", { name: "Start Interview" }).click();
  await page.getByLabel("Your answer", { exact: true }).fill(answer);
  await page.getByRole("button", { name: "Submit Answer" }).click();
  await expect(page.getByRole("heading", { name: "borderline pass", exact: true })).toBeVisible();
  await expect(badge).toHaveCount(mocked ? 1 : 0);
  await expect(notice).toHaveCount(mocked ? 1 : 0);
  async function report(button: string) {
    const pending = page.waitForEvent("download");
    await page.getByRole("button", { name: button }).click();
    const path = await (await pending).path();
    return JSON.parse(await readFile(path!, "utf8"));
  }
  const individual = await report("Download Evaluation JSON");
  expect(typeof individual.demonstration_notice === "string").toBe(mocked);
  await page.getByRole("button", { name: "End & View Summary" }).click();
  const summary = await report("Download Session JSON");
  expect(typeof summary.demonstration_notice === "string").toBe(mocked);
});
