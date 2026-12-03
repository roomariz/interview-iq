import { test, expect } from "@playwright/test";
import { answer } from "../tests/fixtures";
test("complete five-question interview through the server proxy, with retry and exports", async ({ page, context }) => {
  const errors: string[] = [];
  const requests: { action: string; body: Record<string, unknown> }[] = [];
  page.on("request", request => {
    if (request.method() === "POST" && request.url().includes("/api/interview/"))
      requests.push({ action: request.url().split("/").at(-1)!, body: request.postDataJSON() });
  });
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Build confidence/ })).toBeVisible();
  await page.getByRole("button", { name: "Start Setup" }).click();
  await page.getByLabel("CV content").fill("Synthetic Python API experience");
  await page.getByLabel("Job description").fill("Synthetic Python and SQL role");
  await page.getByRole("button", { name: "Start Interview" }).click();
  for (let index = 1; index <= 5; index++) {
    if (index === 2) {
      await expect(page.getByRole("alert").filter({ hasText: "The interview service is busy" })).toBeVisible();
      await page.getByRole("button", { name: "Retry", exact: true }).click();
    }
    await expect(page.getByRole("heading", { name: new RegExp(`scenario ${index}`) })).toBeVisible();
    await expect(page.getByText(/Prepared questions/)).toHaveCount(0);
    await page.getByLabel("Your answer", { exact: true }).fill("Short");
    await expect(page.getByRole("button", { name: "Submit Answer" })).toBeDisabled();
    await page.getByLabel("Your answer", { exact: true }).fill(index === 1 ? `  ${answer}  ` : answer);
    await page.getByRole("button", { name: "Submit Answer" }).click();
    await expect(page.getByRole("heading", { name: "borderline pass", exact: true })).toBeVisible();
    await expect(page.getByRole("note")).toContainText("mocked");
    await expect(page.getByText("How would you decide when to roll back?", { exact: true })).toBeVisible();
    if (index === 1) {
      const download = page.waitForEvent("download");
      await page.getByRole("button", { name: "Download Evaluation JSON" }).click();
      expect((await download).suggestedFilename()).toBe("evaluation-report.json");
      await page.getByRole("button", { name: "Show Example Answer" }).click();
      await expect(page.getByRole("heading", { name: "Stronger answer example" })).toBeVisible();
      await page.getByRole("button", { name: "Back to Feedback" }).click();
      await page.getByRole("button", { name: "Show Example Answer" }).click();
      await expect(page.getByRole("heading", { name: "Stronger answer example" })).toBeVisible();
      await page.getByRole("button", { name: "Back to Feedback" }).click();
      expect(requests.filter(request => request.action === "example-answer")).toHaveLength(1);
    }
    await page.getByRole("button", { name: index === 5 ? "View Session Summary" : "Next Question", exact: index === 5 }).click();
  }
  await expect(page.getByRole("heading", { name: "Interview session complete" })).toBeVisible();
  await expect(page.getByText("5 question(s) evaluated with reduced confidence.", { exact: true })).toBeVisible();
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download Session JSON" }).click();
  const report = await download;
  const stream = await report.createReadStream();
  let body = ""; for await (const chunk of stream!) body += chunk;
  const data = JSON.parse(body);
  expect(data.questions_completed).toBe(5); expect(data.demonstration_notice).toContain("mocked");
  expect(data.latest_question_recap.question).toContain("scenario 5");
  expect(data.average_scores.structure).toBe(4);
  expect(data.answers[0].answer).toBe(answer);
  expect(JSON.stringify(data)).not.toMatch(/local-test-auth-|local-test-signing-/);
  const questionRequests = requests.filter(request => request.action === "question");
  expect(questionRequests).toHaveLength(6);
  expect(questionRequests[0].body.asked_topics).toEqual([]);
  const retried = questionRequests.filter(request => request.body.question_index === 2);
  expect(retried).toHaveLength(2); expect(retried[0].body).toEqual(retried[1].body);
  expect((retried[0].body.asked_topics as string[]).length).toBeGreaterThan(0);
  expect(retried[0].body.cv_context).toBe("Synthetic Python API experience");
  expect(retried[0].body.jd_context).toBe("Synthetic Python and SQL role");
  const cookies = await context.cookies();
  const visitor = cookies.find(c => c.name === "interviewiq_visitor");
  expect(visitor?.httpOnly).toBe(true); expect(visitor?.sameSite).toBe("Strict");
  expect(await page.evaluate(() => document.cookie)).not.toContain("interviewiq_visitor");
  expect(await page.evaluate(() => [localStorage.length, sessionStorage.length])).toEqual([0, 0]);
  expect(errors).toEqual([]);
  await page.getByRole("button", { name: "Exit Session", exact: true }).click();
  await expect(page.getByRole("button", { name: "Start Setup" })).toBeVisible();
});
test("mobile layout, tab isolation, refresh clearing and escaped provider content", async ({ page, browser }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Start Setup" }).click();
  await page.screenshot({ path: "test-results/setup-mobile.png", fullPage: true });
  await page.getByRole("button", { name: "Start Interview" }).click();
  await page.getByLabel("Your answer", { exact: true }).fill(answer);
  const isolated = await browser.newPage(); await isolated.goto("http://127.0.0.1:3001");
  await expect(isolated.getByRole("button", { name: "Start Setup" })).toBeVisible(); await isolated.close();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.route("**/api/interview/evaluate", async route => {
    const { evaluation } = await import("../tests/fixtures");
    const data = evaluation(); data.feedback.summary = '<img src=x onerror="alert(1)">';
    await route.fulfill({ json: data });
  });
  await page.getByRole("button", { name: "Submit Answer" }).click();
  await expect(page.getByText('<img src=x onerror="alert(1)">', { exact: true })).toBeVisible();
  await expect(page.locator("img")).toHaveCount(0);
  await page.reload(); await expect(page.getByRole("button", { name: "Start Setup" })).toBeVisible();
});

test("restart cancels a pending question and cannot apply its stale result", async ({ page }) => {
  let release!: () => void;
  let arrived!: () => void;
  const gate = new Promise<void>(resolve => { release = resolve; });
  const pending = new Promise<void>(resolve => { arrived = resolve; });
  let completed!: () => void;
  const done = new Promise<void>(resolve => { completed = resolve; });
  await page.route("**/api/interview/question", async route => {
    arrived(); await gate;
    await route.fulfill({ json: { questions: [{ question: "Stale question must never be shown?" }], meta: {} } }).catch(() => {});
    completed();
  });
  await page.goto("/");
  await page.getByRole("button", { name: "Start Setup" }).click();
  await page.getByRole("button", { name: "Start Interview" }).click();
  await pending;
  await page.getByRole("button", { name: "Restart", exact: true }).click();
  release(); await done;
  await expect(page.getByRole("heading", { name: "Set up your interview" })).toBeVisible();
  await expect(page.getByText("Stale question must never be shown?")).toHaveCount(0);
  await expect(page.getByLabel("Your answer", { exact: true })).toHaveCount(0);
});

test("mismatched evaluation preserves the answer and does not enter session history", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Start Setup" }).click();
  await page.getByRole("button", { name: "Start Interview" }).click();
  await page.getByLabel("Your answer", { exact: true }).fill(answer);
  await page.route("**/api/interview/evaluate", async route => {
    const { evaluation } = await import("../tests/fixtures");
    const data = evaluation(); data.question = "An unrelated question?";
    await route.fulfill({ json: data });
  });
  await page.getByRole("button", { name: "Submit Answer" }).click();
  await expect(page.getByRole("alert").filter({ hasText: "The evaluation did not match your submission." })).toContainText("The evaluation did not match your submission.");
  await expect(page.getByLabel("Your answer", { exact: true })).toHaveValue(answer);
  await expect(page.getByRole("button", { name: "End & View Summary" })).toHaveCount(0);
  await expect(page.getByText("0 evaluated", { exact: true })).toBeVisible();
});


test("returning to setup preserves selected settings and draft context", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Start Setup" }).click();
  await page.getByLabel("Difficulty").selectOption("Medium");
  await page.getByLabel("CV content").fill("Synthetic retained Python experience");
  await page.getByLabel("Job description").fill("Synthetic retained SQL requirement");
  await page.getByRole("button", { name: "Start Interview" }).click();
  await expect(page.getByLabel("Your answer", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Submit Answer" })).toBeDisabled();
  await page.getByRole("button", { name: "Back to Setup" }).click();
  await expect(page.getByLabel("Difficulty")).toHaveValue("Medium");
  await expect(page.getByLabel("CV content")).toHaveValue("Synthetic retained Python experience");
  await expect(page.getByLabel("Job description")).toHaveValue("Synthetic retained SQL requirement");
  await page.getByRole("button", { name: "Restart", exact: true }).click();
  await expect(page.getByLabel("CV content")).toHaveValue("");
  await expect(page.getByLabel("Difficulty")).toHaveValue("Easy");
});
