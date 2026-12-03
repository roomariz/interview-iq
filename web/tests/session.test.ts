import assert from "node:assert/strict";
import test from "node:test";
import { applyFeedback, buildSummary, initialSession, performanceBand, questionPayload } from "../lib/session";
import { context, evaluation, question } from "./fixtures";
test("adaptation, previous questions and summaries preserve the completed workflow", () => {
  let session = initialSession();
  session = { ...session, context, started: 1000 };
  session = applyFeedback(session, evaluation());
  assert.deepEqual(session.focusAreas, ["Structure"]);
  assert.equal(session.settings.question_type, "auto");
  session = applyFeedback(session, evaluation(question(2)));
  assert.equal(session.settings.question_type, "technical");
  assert.equal(session.adaptation.at(-1)?.streak, 2);
  assert.deepEqual(questionPayload(session, 3).previous_questions, [question(1), question(2)]);
  const report = buildSummary(session, 121000);
  assert.equal(report.questions_completed, 2); assert.equal(report.average_scores.structure, 4);
  assert.equal(report.session_duration, "2 minutes");
  assert.equal(report.evaluation_notice, "2 question(s) evaluated with reduced confidence.");
  assert.equal(report.latest_question_recap?.summary, "Your diagnosis is grounded in evidence.");
  assert.ok(report.demonstration_notice?.includes("mocked"));
});
test("confidence does not replace the performance verdict, and sessions are isolated", () => {
  const first = applyFeedback(initialSession(), evaluation());
  const second = initialSession();
  assert.equal(first.answers[0].overall_decision, "borderline pass");
  assert.equal(second.answers.length, 0); assert.equal(second.settings.competencies.length, 0);
  assert.equal(performanceBand(6.9), "Needs Work"); assert.equal(performanceBand(7), "Good");
  assert.equal(performanceBand(8.9), "Good"); assert.equal(performanceBand(9), "Excellent");
});
