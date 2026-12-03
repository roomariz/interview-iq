import { dimensions, type Context, type Evaluation, type Question, type Scores, type Settings } from "./contracts";
export const demoNotice = "Demonstration only — model responses are mocked. Questions, scores, feedback, confidence, follow-ups, sample answers and summaries are illustrative, not a verified live AI assessment. Use synthetic interview data.";
export type Screen = "welcome" | "setup" | "question" | "feedback" | "example" | "summary";
export type Session = {
  screen: Screen; settings: Settings; context: Context | null; index: number; questions: Question[];
  answer: string; answers: Evaluation[]; example: string; started: number; topics: string[];
  focusAreas: string[]; adaptation: { focus: string; streak: number }[];
};
export const defaultSettings: Settings = {
  provider: "", model: "",
  role: "Backend Engineer", difficulty: "Easy", persona: "Friendly", response_style: "Concise",
  temperature: 0.7, cv_context: "", jd_context: "", question_type: "auto", focus: "",
  question_index: 1, question_list_count: 1, asked_topics: [], tech_stack: [],
  competencies: [], previous_questions: [], gap_analysis: {},
};
export function initialSession(): Session {
  return { screen: "welcome", settings: { ...defaultSettings }, context: null, index: 1,
    questions: [], answer: "", answers: [], example: "", started: 0, topics: [], focusAreas: [], adaptation: [] };
}
export function list(value: unknown): string[] {
  if (typeof value === "string") return value.trim() ? [value] : [];
  return Array.isArray(value) ? value.filter((v): v is string => typeof v === "string" && !!v.trim()) : [];
}
export function object(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : {};
}
export function text(value: unknown) { return typeof value === "string" ? value : ""; }
export function notes(e: Evaluation, key: string) { return list(e.feedback[key] ?? e[key]); }
export function summaryText(e: Evaluation) { return text(e.feedback.summary) || text(e.summary); }
export function average(scores: Record<string, number>) {
  return Object.values(scores).reduce((a, b) => a + b, 0) / Object.values(scores).length;
}
export function performanceBand(value: number) { return value >= 9 ? "Excellent" : value >= 7 ? "Good" : "Needs Work"; }
export function assessmentBand(value: number) { return value >= 9 ? "Excellent" : value >= 7 ? "Strong" : value >= 4 ? "Needs improvement" : "Weak"; }
const focusLabels = ["Question relevance", "Structure", "Measurable outcomes", "Communication", "Trade-offs and reasoning"];
const focusTypes: Record<string, string> = { "Question relevance": "technical", Structure: "technical",
  "Measurable outcomes": "technical", Communication: "behavioural", "Trade-offs and reasoning": "system_design" };
export function applyFeedback(session: Session, feedback: Evaluation): Session {
  const focusAreas = Object.keys(dimensions).flatMap((key, i) => feedback.scores[key as keyof Scores] <= 4 ? [focusLabels[i]] : []);
  const focus = focusAreas[0] || "";
  const previous = session.adaptation.at(-1);
  const streak = previous?.focus === focus ? previous.streak + 1 : 1;
  return { ...session, screen: "feedback", answers: [...session.answers, feedback], focusAreas: focusAreas.slice(0, 4),
    adaptation: focus ? [...session.adaptation, { focus, streak }].slice(-6) : session.adaptation,
    settings: { ...session.settings,
      competencies: [...new Set([...focusAreas, ...session.settings.competencies])].slice(0, 8),
      question_type: streak >= 2 && focus ? focusTypes[focus] : session.settings.question_type } };
}
export function questionPayload(session: Session, index: number) {
  return { ...session.settings, question_index: index, asked_topics: session.topics,
    previous_questions: session.answers.map(a => a.question).slice(-3) };
}
export function buildSummary(session: Session, now = Date.now()) {
  const averages = Object.fromEntries(Object.keys(dimensions).map(key => [key,
    session.answers.length ? Math.round(session.answers.reduce((sum, a) => sum + a.scores[key as keyof Scores], 0) / session.answers.length * 10) / 10 : 0]));
  const overall = Math.round(average(averages) * 10) / 10;
  const uniqueNotes = (key: string) => [...new Set(session.answers.flatMap(a => notes(a, key)))];
  const reduced = session.answers.filter(a => ["low", "medium"].includes(text(object(a.trust).trust_level)) ||
    (typeof object(a.evaluation_confidence).overall === "number" && Number(object(a.evaluation_confidence).overall) < 0.5)).length;
  return { title: "Interview Session Complete!", ...(session.context?.mock_mode ? { demonstration_notice: demoNotice } : {}),
    overall_performance: `${Math.round(overall * 10)}% (${overall < 7 ? "Needs Improvement" : "Good"})`,
    questions_completed: session.answers.length, session_duration: `${Math.max(0, Math.floor((now - session.started) / 60000))} minutes`,
    average_scores: averages, strengths: uniqueNotes("strengths").slice(0, 3),
    improvement_areas: session.answers.flatMap(a => notes(a, "improvements").length ? notes(a, "improvements") : notes(a, "key_issues")).filter((v, i, all) => all.indexOf(v) === i).slice(0, 4),
    focus_areas: session.focusAreas, evaluation_notice: reduced ? `${reduced} question(s) evaluated with reduced confidence.` : "",
    latest_question_recap: session.answers.at(-1) ? { question: session.answers.at(-1)!.question, summary: summaryText(session.answers.at(-1)!) } : null,
    answers: session.answers };
}
export function downloadJSON(filename: string, data: unknown) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
  const link = document.createElement("a"); link.href = url; link.download = filename; link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
