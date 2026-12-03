import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { answer } from "../tests/fixtures";

test.use({ baseURL: "http://127.0.0.1:3002" });
test("real FastAPI rejects absent authentication and unsigned visitor identity", async ({ request }) => {
  const url = "http://127.0.0.1:8002/api/interview/context";
  expect((await request.post(url, { data: { role: "Backend Engineer" } })).status()).toBe(401);
  expect((await request.post(url, { data: { role: "Backend Engineer" }, headers: {
    Authorization: `Bearer ${"local-test-auth-".repeat(3)}`, "X-Interview-Visitor": "invalid",
  } })).status()).toBe(401);
});
for (const [count, retry] of [[1, false], [5, false], [5, true]] as const) {
  test(`real FastAPI workflow: ${count} answers, retry=${retry}`, async ({ page, context }) => {
    test.setTimeout(120000);
    const evaluations: Record<string, unknown>[] = [];
    const questions: string[] = [];
    page.on("response", async response => {
      if (response.url().endsWith("/evaluate") && response.ok()) evaluations.push(await response.json());
    });
    await page.goto("/");
    await page.getByRole("button", { name: "Start Setup" }).click();
    const cv = `Synthetic Python API experience ${retry ? "RETRY" : "NORMAL"}`;
    await page.getByLabel("CV content").fill(cv);
    await page.getByLabel("Job description").fill("Python SQL backend engineer");
    await page.getByRole("button", { name: "Start Interview" }).click();
    for (let index = 1; index <= count; index++) {
      if (retry && index === 2) {
        await expect(page.getByRole("alert").filter({ hasText: /service/ })).toBeVisible();
        await expect(page.getByText("1 evaluated", { exact: true })).toBeVisible();
        await page.getByRole("button", { name: "Retry", exact: true }).click();
      }
      await expect(page.getByLabel("Your answer", { exact: true })).toBeVisible();
      questions.push(await page.locator("h1").innerText());
      await page.getByLabel("Your answer", { exact: true }).fill(answer);
      await page.getByRole("button", { name: "Submit Answer" }).dblclick();
      await expect(page.getByText(/Assessment reliability:/)).toBeVisible();
      await expect(page.locator(".follow-up")).toContainText("?");
      const evaluation = evaluations.at(-1)!;
      expect(evaluation.question).toBe(questions.at(-1));
      expect(evaluation.answer).toBe(answer);
      expect(evaluation.follow_up).toBeTruthy();
      await expect(page.locator("h1")).toHaveText(String(evaluation.overall_decision).replaceAll("_", " "));
      if (index < count) await page.getByRole("button", { name: /Next Question/ }).click();
    }
    await page.getByRole("button", { name: count === 5 ? "View Session Summary" : "End & View Summary", exact: true }).click();
    await expect(page.getByRole("heading", { name: "Interview session complete" })).toBeVisible();
    const downloading = page.waitForEvent("download");
    await page.getByRole("button", { name: "Download Session JSON" }).click();
    const stream = await (await downloading).createReadStream();
    let raw = ""; for await (const chunk of stream!) raw += chunk;
    const summary = JSON.parse(raw);
    expect(summary.questions_completed).toBe(count);
    expect(summary.answers).toEqual(evaluations);
    expect(summary.latest_question_recap.question).toBe(questions.at(-1));
    for (const key of Object.keys(summary.average_scores)) {
      const total = evaluations.reduce((sum, e) => sum + Number((e.scores as Record<string, number>)[key]), 0);
      expect(summary.average_scores[key]).toBe(Math.round(total / count * 10) / 10);
    }
    expect(new Set(questions).size).toBe(count);
    const visitor = (await context.cookies()).find(c => c.name === "interviewiq_visitor")!;
    expect(visitor.httpOnly).toBe(true); expect(visitor.sameSite).toBe("Strict");
    const trace = readFileSync(resolve("../.verification-local/cleanup/acceptance/fastapi-browser.jsonl"), "utf8")
      .trim().split("\n").map(line => JSON.parse(line)).filter(row => row.visitor === visitor.value);
    expect(trace.length).toBeGreaterThanOrEqual(1 + count * 2);
    expect(trace.every(row => row.authenticated && row.signed)).toBe(true);
    expect(trace.filter(row => row.path.endsWith("/context"))).toHaveLength(1);
    expect(trace.find(row => row.path.endsWith("/context")).body.cv_context).toBe(cv);
    expect(trace.filter(row => row.path.endsWith("/evaluate"))).toHaveLength(count);
    const generated = trace.filter(row => row.path.endsWith("/question"));
    expect(generated).toHaveLength(count + Number(retry));
    expect(generated.every(row => row.body.cv_context === cv)).toBe(true);
    expect(generated.map(row => row.body.question_index)).toEqual(
      retry ? [1, 2, 2, 3, 4, 5] : Array.from({ length: count }, (_, i) => i + 1));
    if (retry) {
      const second = generated.filter(row => row.body.question_index === 2);
      expect(second).toHaveLength(2); expect(second[0].body).toEqual(second[1].body);
      expect(second[0].status).toBeGreaterThanOrEqual(500); expect(second[1].status).toBe(200);
    }
  });
}

test("restart discards an actual FastAPI provider-boundary response already in flight", async ({ page }) => {
  const traceFile = resolve("../.verification-local/cleanup/acceptance/fastapi-browser.jsonl");
  const before = readFileSync(traceFile, "utf8").split("\n").filter(line => line.includes("provider_wait")).length;
  await page.goto("/");
  await page.getByRole("button", { name: "Start Setup" }).click();
  await page.getByLabel("CV content").fill("Synthetic Python API CANCEL");
  await page.getByRole("button", { name: "Start Interview" }).click();
  await expect.poll(() => readFileSync(traceFile, "utf8").split("\n").filter(line => line.includes("provider_wait")).length).toBe(before + 1);
  await page.getByRole("button", { name: "Restart", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Set up your interview" })).toBeVisible();
  await expect.poll(() => readFileSync(traceFile, "utf8").trim().split("\n").map(line => JSON.parse(line))
    .some(row => row.path?.endsWith("/question") && row.body.cv_context === "Synthetic Python API CANCEL"),
  { timeout: 10000 }).toBe(true);
  await expect(page.getByLabel("Your answer", { exact: true })).toHaveCount(0);
  await expect(page.getByLabel("CV content")).toHaveValue("");
  await expect(page.getByRole("button", { name: "Start Interview" })).toBeEnabled();
  const rows = readFileSync(traceFile, "utf8").trim().split("\n").map(line => JSON.parse(line));
  const cancelled = rows.find(row => row.path?.endsWith("/question") && row.body.cv_context === "Synthetic Python API CANCEL");
  expect(rows.filter(row => row.visitor === cancelled.visitor && row.path?.endsWith("/evaluate"))).toHaveLength(0);
});
