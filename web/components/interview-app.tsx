"use client";
import { useInterview } from "../lib/use-interview";
import { safeInput } from "../lib/contracts";
import { demoNotice, text } from "../lib/session";
import { Setup } from "./setup";
import { Feedback } from "./feedback";
import { Summary } from "./summary";

export function InterviewApp() {
  const app = useInterview();
  const { session: s, busy, error } = app;
  const active = !["welcome", "setup"].includes(s.screen);
  const latest = s.answers.at(-1);
  const valid = s.answer.trim().length >= 50 && s.answer.trim().length <= 2000 && safeInput(s.answer);
  return <><header className="topbar"><button className="brand" onClick={() => app.reset()} aria-label="InterviewIQ home"><span className="brand-icon" aria-hidden="true">iq</span>Interview<span>IQ</span></button>
    <span className="topbar-note">A little practice. A lot more confidence.</span><a className="app-docs-link" href="/docs" target="_blank" rel="noopener" aria-label="Documentation (opens in a new tab)">Documentation ↗</a>{app.mockMode && <span className="badge">MOCK DEMONSTRATION</span>}</header>
    {app.mockMode && <div className="demo-banner" role="note">{demoNotice}</div>}
    <div className={`layout ${s.screen === "welcome" ? "welcome-layout" : ""}`}>
      {s.screen !== "welcome" && <aside className="sidebar no-print"><span className="eyebrow">YOUR INTERVIEW</span><h2>Practice with purpose.</h2>
        <dl>{[["Role", s.settings.role], ["Difficulty", s.settings.difficulty], ["Persona", s.settings.persona],
          ["Response style", s.settings.response_style], ["Job description", s.settings.jd_context ? "Added" : "—"],
          ["CV", s.settings.cv_context ? "Added" : "—"]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        {!!s.settings.tech_stack.length && <div className="sidebar-section"><h3>Tech stack</h3><p>{s.settings.tech_stack.join(", ")}</p></div>}
        {!!s.focusAreas.length && <div className="sidebar-section"><h3>Current focus</h3><p>{s.focusAreas.join(", ")}</p></div>}
        {active && <div className="sidebar-section"><span>Question {s.index} of {s.context?.session_question_limit}</span>
          <progress max={s.context?.session_question_limit || 1} value={s.answers.length} aria-label="Interview progress" />
          <small>{s.answers.length} evaluated</small></div>}
        <div className="sidebar-actions"><button onClick={() => app.reset("setup")}>Restart</button><button onClick={() => app.reset()}>Exit Session</button></div>
        <p className="privacy">Session only. No CV or answers are saved in browser storage.</p></aside>}
      <main id="main-content" aria-busy={!!busy}>
        {error && <div className="error" role="alert"><p>{error}</p><button onClick={app.retry}>Retry</button></div>}
        {busy && <div className="loading" role="status"><span className="spinner" /><h2>{busy}</h2><p>Your current answer and interview step are preserved.</p>
          <button onClick={() => app.navigate(s.screen)}>Cancel</button></div>}
        <fieldset className="screen-content" disabled={!!busy} hidden={!!busy}>
          {s.screen === "welcome" && <Welcome start={() => app.navigate("setup")} />}
          {s.screen === "setup" && <Setup settings={s.settings} update={app.settings} start={app.start} apiKey={app.apiKey} setApiKey={app.setApiKey}
            mockMode={app.mockMode} setMockMode={app.setMockMode} />}
          {s.screen === "question" && <div className="stack"><section className="card question-card"><div className="question-header"><span className="eyebrow">QUESTION {s.index} / {s.context?.session_question_limit}</span>
            <span className="pill">{text(s.questions[0]?.question_type).replaceAll("_", " ") || s.settings.question_type}</span></div>
            <h1>{s.questions[0]?.question}</h1><p className="muted">{s.context?.provider} · {s.context?.model}</p></section>
            <section className="card"><form onSubmit={e => { e.preventDefault(); if (valid) app.submit(); }}><label htmlFor="answer"><h2>Your answer</h2></label>
              <p className="muted">Explain your approach, decisions and trade-offs. Respond to what the question asks.</p>
              <textarea id="answer" value={s.answer} onChange={e => app.setAnswer(e.target.value)} maxLength={2000} rows={9}
                placeholder="Take a moment to think, then write your response…" aria-describedby="answer-help" />
              <div id="answer-help" className="counter">{s.answer.trim().length} / 2,000 characters · minimum 50</div>
              {!safeInput(s.answer) && <p role="alert">Please provide an interview response without system instructions.</p>}
              <div className="actions"><button className="primary" type="submit" disabled={!valid}>Submit Answer →</button>
                <button type="button" onClick={() => app.setAnswer("")}>Clear</button><button type="button" onClick={() => app.navigate("setup")}>Back to Setup</button>
                {s.answers.length > 0 && <button type="button" onClick={() => app.navigate("summary")}>End & View Summary</button>}</div></form></section>
            {s.questions.length > 1 && <details className="card"><summary>Prepared questions ({s.questions.length})</summary><ol>{s.questions.map((q, i) => <li key={i}>{q.question}</li>)}</ol></details>}</div>}
          {s.screen === "feedback" && latest && <Feedback evaluation={latest} next={app.next} example={app.example}
            summary={() => app.navigate("summary")} last={s.index >= (s.context?.session_question_limit || 1)} mockMode={app.mockMode} />}
          {s.screen === "example" && <div className="stack"><section className="card"><span className="eyebrow">LEARNING REFERENCE</span><h1>Stronger answer example</h1>
            <h2>Your question</h2><p>{latest?.question}</p><h2>Your submitted answer</h2><p className="preserve">{latest?.answer}</p>
            <h2>Example answer</h2><p className="preserve">{s.example}</p><p className="muted">A learning reference, not the only right answer.</p></section>
            <div className="actions"><button className="primary" onClick={app.next}>Next Question</button><button onClick={() => app.navigate("feedback")}>Back to Feedback</button></div></div>}
          {s.screen === "summary" && <Summary session={s} restart={() => app.reset("setup")} />}
        </fieldset>
      </main>
    </div><footer className="footer no-print">InterviewIQ · Practise, reflect, improve.</footer></>;
}
function Welcome({ start }: { start: () => void }) {
  return <div className="welcome"><section><span className="eyebrow">YOUR NEXT INTERVIEW STARTS HERE</span><h1>Build confidence.<br /><em>One answer at a time.</em></h1>
    <p className="intro">A space to sharpen your thinking, practise your answers and find your next step forward.</p>
    <button className="primary large" onClick={start}>Start Setup <span aria-hidden="true">→</span></button><p className="muted">Personalised practice · Clear feedback · Your own pace</p></section>
    <section className="welcome-preview"><div className="preview-top"><span className="pill">THE PRACTICE LOOP</span><span aria-hidden="true">↗</span></div>
      {[ ["01", "Make it relevant", "Choose your role, difficulty and interviewer style."],
        ["02", "Think it through", "Work through role-based and adaptive questions."],
        ["03", "Know what to work on", "Review five dimensions, coaching and a session recap."] ].map(([n, title, body]) =>
        <div className="preview-step" key={n}><span>{n}</span><div><h2>{title}</h2><p>{body}</p></div></div>)}
      <div className="preview-foot">Small steps. Stronger answers.</div></section></div>;
}
