import { test, expect } from "@playwright/test";
import { evaluation, answer } from "../tests/fixtures";

const cases = [
  { name: "out_of_scope", verdict: "fail", confidence: "low", assessment: "Off-topic answer",
    summary: "Off-topic answer: not relevant to the question.", reasoning: "No relevant evidence to assess.",
    followup: "Can you give an example relevant to the question?", required: ["off-topic", "relevant to the question"],
    forbidden: ["caching", "latency", "trade-off", "metrics", "technical"] },
  { name: "weak", verdict: "borderline pass", confidence: "medium", assessment: "Limited evidence",
    summary: "Missing metrics and weak structure limit the evidence.", reasoning: "Explain the sequence of actions.",
    followup: "Which metric would demonstrate the result?", required: ["missing metrics", "weak structure"],
    forbidden: ["caching", "120ms", "400ms", "strong metrics"] },
  { name: "good", verdict: "pass", confidence: "medium", assessment: "Limited evidence",
    summary: "The latency improvement has supporting reasoning.", reasoning: "Latency reasoning identifies the observed bottleneck in ms.",
    followup: "How did you verify the improvement?", required: ["latency", "reasoning"],
    forbidden: ["off-topic", "fail", "caching"] },
  { name: "best", verdict: "pass", confidence: "high", assessment: "Strong evidence",
    summary: "Before/after latency is recorded as 120ms and 400ms; explain the trade-off.",
    reasoning: "Latency reasoning compares 120ms and 400ms and explains the trade-off.",
    followup: "What trade-off did you accept?", required: ["120ms", "400ms", "trade-off"],
    forbidden: ["borderline", "fail", "caching"] },
] as const;

for (const journey of [false, true]) for (const scenario of cases) {
  test(`migrated ${journey ? "journey" : "evaluation"} scenario ${scenario.name}`, async ({ page }) => {
    let result = evaluation();
    await page.route("**/api/interview/evaluate", async route => {
      const submitted = route.request().postDataJSON();
      result = evaluation(submitted.question, submitted.answer);
      result.overall_decision = scenario.verdict;
      result.trust = { trust_level: scenario.confidence, decision_confidence: scenario.confidence, score_confidence: .6 };
      result.overall_decision_detail = { interpretation: scenario.assessment };
      result.feedback = { summary: scenario.summary, strengths: [], improvements: [] };
      result.reasoning = { evidence: scenario.reasoning };
      result.follow_up = { question: scenario.followup };
      await route.fulfill({ json: result });
    });
    await page.goto("/");
    await page.getByRole("button", { name: "Start Setup" }).click();
    await page.getByRole("button", { name: "Start Interview" }).click();
    await page.getByLabel("Your answer", { exact: true }).fill(answer);
    await page.getByRole("button", { name: "Submit Answer" }).click();
    await expect(page.locator("h1")).toHaveText(scenario.verdict);
    await expect(page.getByText(`Assessment reliability: ${scenario.confidence}`, { exact: true })).toBeVisible();
    await expect(page.getByText(scenario.assessment, { exact: true })).toBeVisible();
    await expect(page.getByText(scenario.summary, { exact: true })).toBeVisible();
    await expect(page.getByText(scenario.followup, { exact: true })).toBeVisible();
    const coaching = [await page.getByText(scenario.summary, { exact: true }).innerText(), await page.locator(".follow-up").innerText(),
      await page.locator("p").filter({ hasText: scenario.reasoning }).innerText()].join("\n").toLowerCase();
    for (const token of scenario.required) expect(coaching).toContain(token);
    for (const token of scenario.forbidden) expect(coaching).not.toContain(token);
    if (journey) {
      await page.getByRole("button", { name: "End & View Summary", exact: true }).click();
      const downloading = page.waitForEvent("download");
      await page.getByRole("button", { name: "Download Session JSON" }).click();
      const stream = await (await downloading).createReadStream();
      let raw = ""; for await (const chunk of stream!) raw += chunk;
      const report = JSON.parse(raw);
      expect(report.questions_completed).toBe(1);
      expect(report.answers).toEqual([result]);
      expect(report.latest_question_recap.summary).toBe(scenario.summary);
    }
  });
}
