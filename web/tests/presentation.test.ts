import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import test from "node:test";
import { Feedback } from "../components/feedback";
import { Summary } from "../components/summary";
import { applyFeedback, assessmentBand, buildSummary, initialSession, notes, questionPayload } from "../lib/session";
import { evaluation } from "./fixtures";

function render(e = evaluation()) {
  return renderToStaticMarkup(createElement(Feedback, { evaluation: e, next() {}, example() {}, summary() {}, last: false }));
}

test("feedback preserves the verdict, low trust, zero score confidence and high decision confidence independently", () => {
  const e = evaluation();
  e.overall_decision = "fail";
  e.trust = { trust_level: "low", decision_confidence: "high", score_confidence: 0 };
  e.overall_decision_detail = { decision_confidence: "high" };
  const html = render(e);
  assert.match(html, /<h1>fail<\/h1>/);
  assert.match(html, /Assessment reliability: low/);
  assert.match(html, /Decision confidence: high/);
  assert.match(html, /Score confidence: 0%/);
});

test("empty coaching never invents strengths, weaknesses or a follow-up", () => {
  const e = evaluation(); e.feedback = {}; e.follow_up = {}; e.trust = {};
  const html = render(e);
  assert.match(html, /No summary was provided/);
  assert.match(html, /No specific observations recorded/);
  assert.match(html, /Assessment reliability: Not reported/);
  assert.doesNotMatch(html, /FOLLOW-UP PROBE|How would you decide/);
  assert.deepEqual(notes(e, "strengths"), []);
});

test("provider coaching and recap are escaped, and supported coaching is retained", () => {
  const e = evaluation();
  const hostile = '<img src=x onerror="alert(1)">';
  e.feedback = { summary: hostile, strengths: ["Supported caching decision"], improvements: [] };
  const html = render(e);
  assert.match(html, /Supported caching decision/);
  assert.ok(html.includes("&lt;img")); assert.ok(!html.includes("<img"));
  const session = applyFeedback(initialSession(), e);
  const summary = renderToStaticMarkup(createElement(Summary, { session, restart() {} }));
  assert.ok(summary.includes("&lt;img")); assert.ok(!summary.includes("<img"));
});

test("summary handles empty and partial sessions, falls back to key issues and deduplicates notes", () => {
  const empty = buildSummary(initialSession(), 0);
  assert.equal(empty.questions_completed, 0); assert.equal(empty.latest_question_recap, null);
  assert.ok(Object.values(empty.average_scores).every(value => value === 0));
  const e = evaluation(); e.feedback = { summary: "Recorded recap", strengths: ["One strength", "One strength"],
    improvements: [], key_issues: ["Recorded issue"] };
  const session = applyFeedback(initialSession(), e);
  const before = structuredClone(session);
  const report = buildSummary(session, 0);
  assert.equal(report.questions_completed, 1);
  assert.equal(report.latest_question_recap?.summary, "Recorded recap");
  assert.deepEqual(report.strengths, ["One strength"]);
  assert.deepEqual(report.improvement_areas, ["Recorded issue"]);
  assert.deepEqual(session, before);
});

test("adaptation and request history remain bounded without retaining CV or changing scores", () => {
  let session = initialSession(); const e = evaluation(); const scores = structuredClone(e.scores);
  for (let i = 0; i < 12; i++) session = applyFeedback(session, e);
  assert.equal(session.adaptation.length, 6);
  assert.equal(questionPayload(session, 5).previous_questions.length, 3);
  assert.ok(session.settings.competencies.length <= 8);
  assert.deepEqual(e.scores, scores);
  assert.equal("cv_context" in session.answers[0], false);
});

test("all assessment score boundaries retain their distinct bands", () => {
  for (const [score, expected] of [[0, "Weak"], [3.9, "Weak"], [4, "Needs improvement"],
    [6.9, "Needs improvement"], [7, "Strong"], [8.9, "Strong"], [9, "Excellent"], [10, "Excellent"]] as const)
    assert.equal(assessmentBand(score), expected);
});


test("trust labels remain nonempty and the reduced-confidence summary notice appears once", () => {
  for (const level of ["high", "low"]) {
    const e = evaluation(); e.trust = { trust_level: level, decision_confidence: level, score_confidence: 0.4 };
    e.overall_decision_detail = { decision_confidence: level };
    const html = render(e);
    assert.ok(html.includes(`Assessment reliability: ${level}`));
    assert.ok(html.includes(`Decision confidence: ${level}`));
  }
  const e = evaluation(); e.trust = { trust_level: "low" };
  const html = renderToStaticMarkup(createElement(Summary, { session: applyFeedback(initialSession(), e), restart() {} }));
  assert.equal((html.match(/1 question\(s\) evaluated with reduced confidence\./g) || []).length, 1);
});

test("canonical trust takes precedence over stale aliases and optional invalid values stay non-authoritative", () => {
  const e = evaluation();
  e.overall_decision = "fail";
  e.evaluation_summary = { confidence_label: "High", decision: "pass" };
  e.trust = { trust_level: "low", decision_confidence: "low", score_confidence: 0 };
  e.overall_decision_detail = { decision_confidence: "high" };
  let html = render(e);
  assert.match(html, /<h1>fail<\/h1>/);
  assert.match(html, /Assessment reliability: low/);
  assert.match(html, /Decision confidence: high/);
  assert.match(html, /Score confidence: 0%/);
  assert.doesNotMatch(html, /Assessment reliability: High/);
  e.trust = { trust_level: null, decision_confidence: 42, score_confidence: "invalid" };
  e.overall_decision_detail = {};
  e.evaluation_confidence = { overall: "invalid" };
  html = render(e);
  assert.match(html, /Assessment reliability: Not reported/);
  assert.match(html, /Decision confidence: Not reported/);
  assert.doesNotMatch(html, /Score confidence:|Evaluation confidence:/);
  assert.match(html, /<h1>fail<\/h1>/);
});
