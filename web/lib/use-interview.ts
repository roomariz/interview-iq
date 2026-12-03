"use client";
import { useEffect, useRef, useState } from "react";
import { contracts, questionResponse, exampleResponse, type Action, type Settings, type Context, type Evaluation } from "./contracts";
import { applyFeedback, initialSession, questionPayload, type Session, type Screen } from "./session";

async function call(action: Action, payload: unknown, signal: AbortSignal, apiKey = "") {
  const response = await fetch(`/api/interview/${action}`, { method: "POST", credentials: "same-origin",
    headers: { "Content-Type": "application/json", ...(apiKey ? { "X-Interview-Provider-Key": apiKey } : {}) }, body: JSON.stringify(payload), signal });
  if (!response.ok) {
    const data = await response.json().catch(() => null);
    throw new Error(typeof data?.error?.message === "string" ? data.error.message : "The interview service is unavailable.");
  }
  return contracts[action][1].parse(await response.json());
}
export function useInterview() {
  const [session, setSession] = useState(initialSession);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [mockMode, setMockMode] = useState(false);
  const active = useRef<AbortController | null>(null);
  const retry = useRef<null | (() => void)>(null);
  useEffect(() => () => active.current?.abort(), []);
  function cancel() { active.current?.abort(); active.current = null; setBusy(""); setError(""); retry.current = null; }
  function navigate(screen: Screen) { cancel(); setSession(s => ({ ...s, screen })); }
  function reset(screen: Screen = "welcome") { cancel(); setApiKey(""); setSession({ ...initialSession(), screen }); }
  async function run(label: string, operation: (signal: AbortSignal) => Promise<Session>, again: () => void) {
    if (active.current) return;
    const controller = new AbortController(); active.current = controller; setBusy(label); setError("");
    try {
      const result = await operation(controller.signal);
      if (!controller.signal.aborted) setSession(result);
    } catch (e) {
      if (!controller.signal.aborted) { setError(e instanceof Error ? e.message : "Please try again."); retry.current = again; }
    } finally { if (active.current === controller) { active.current = null; setBusy(""); } }
  }
  async function generate(source: Session, index: number, signal: AbortSignal): Promise<Session> {
    const result = questionResponse.parse(await call("question", questionPayload(source, index), signal, apiKey));
    const question = result.questions[0].question;
    const topic = [...new Set(question.toLowerCase().replace(/[?,/]/g, " ").split(/\s+/).filter(v => v.length > 3))].slice(0, 3).join(" ");
    return { ...source, screen: "question", index, answer: "", example: "", questions: result.questions,
      topics: [...new Set([...source.topics, topic])].slice(-8) };
  }
  function start() {
    let retryStart = () => start();
    void run("Preparing your interview…", async signal => {
      const settings = session.settings;
      const context = await call("context", { role: settings.role, cv_context: settings.cv_context,
        jd_context: settings.jd_context, question_type: settings.question_type,
        provider: settings.provider, model: settings.model }, signal, apiKey) as Context;
      if (!signal.aborted) setMockMode(context.mock_mode);
      const source: Session = { ...initialSession(), settings: { ...settings,
        tech_stack: settings.tech_stack.length ? settings.tech_stack : context.tech_stack,
        competencies: context.competencies, question_type: context.question_type,
        gap_analysis: context.gap_analysis, question_list_count: context.question_list_count }, context, started: Date.now() };
      // Keep validated context so a question retry does not repeat setup or advance the step.
      setSession({ ...source, screen: "setup" });
      retryStart = () => { void run("Preparing your question…", s => generate(source, 1, s), () => retryStart()); };
      try { return await generate(source, 1, signal); }
      catch (error) { if (!signal.aborted) setSession({ ...source, screen: "setup" }); throw error; }
    }, () => retryStart());
  }
  function next() {
    if (session.index >= (session.context?.session_question_limit || 1)) { navigate("summary"); return; }
    void run("Preparing your next question…", signal => generate(session, session.index + 1, signal), () => next());
  }
  function submit() {
    const question = session.questions[0]?.question;
    if (!question) return;
    void run("Evaluating your answer…", async signal => {
      const result = await call("evaluate", { question, answer: session.answer.trim(),
        provider: session.settings.provider, model: session.settings.model }, signal, apiKey) as Evaluation;
      if (result.question !== question || result.answer.trim() !== session.answer.trim()) throw new Error("The evaluation did not match your submission.");
      return applyFeedback(session, result);
    }, () => submit());
  }
  function example() {
    if (session.context?.free_mode) { setSession(s => ({ ...s, screen: "example", example: "Example answers are unavailable in free mode." })); return; }
    if (session.example) { navigate("example"); return; }
    void run("Preparing an example answer…", async signal => {
      const result = exampleResponse.parse(await call("example-answer", { answer: session.answers.at(-1)?.answer || session.answer,
        provider: session.settings.provider, model: session.settings.model }, signal, apiKey));
      return { ...session, screen: "example", example: result.text };
    }, () => example());
  }
  function settings(patch: Partial<Settings>) {
    if (patch.provider !== undefined && patch.provider !== session.settings.provider) setApiKey("");
    setError(""); retry.current = null;
    setSession(s => ({ ...s, settings: { ...s.settings, ...patch }, context: null }));
  }
  return { session, busy, error, apiKey, setApiKey, mockMode, setMockMode, settings, start, next, submit, example, navigate, reset,
    retry: () => retry.current?.(), setAnswer: (answer: string) => {
      setError(""); retry.current = null; setSession(s => ({ ...s, answer }));
    } };
}
