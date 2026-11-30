import { dimensions } from "../lib/contracts";
import { buildSummary, downloadJSON, performanceBand, summaryText, type Session } from "../lib/session";
import { Notes } from "./feedback";
export function Summary({ session, restart }: { session: Session; restart: () => void }) {
  const report = buildSummary(session);
  return <div className="stack"><section className="card"><span className="eyebrow">YOUR SESSION RECAP</span><h1>Interview session complete</h1>
    <div className="stats"><div><strong>{report.overall_performance}</strong><span>Overall performance</span></div>
      <div><strong>{report.questions_completed}</strong><span>Questions completed</span></div>
      <div><strong>{report.session_duration}</strong><span>Session duration</span></div></div>
    {report.evaluation_notice && <p className="notice">{report.evaluation_notice}</p>}
    <h2>Performance breakdown</h2><div className="scores">{Object.entries(dimensions).map(([key, label]) => {
      const value = report.average_scores[key];
      return <div className="score-row" key={key}><span>{label}</span><meter min={0} max={10} value={value} aria-label={label} />
        <strong>{value}/10</strong><small>{performanceBand(value)}</small></div>;
    })}</div></section><div className="form-grid"><Notes title="Key strengths" values={report.strengths} />
      <Notes title="Areas for improvement" values={report.improvement_areas} /></div>
    <Notes title="Focus areas" values={report.focus_areas} />
    {report.latest_question_recap && <section className="card"><h2>Latest question recap</h2><p>{report.latest_question_recap.question}</p><p>{report.latest_question_recap.summary}</p></section>}
    <section className="card"><h2>Question-by-question review</h2>{session.answers.map((a, i) => <details key={i}>
      <summary>Question {i + 1}: {a.question}</summary><p className="preserve">{a.answer}</p><p>{summaryText(a)}</p>
      <p>Outcome: {a.overall_decision}</p></details>)}</section>
    <div className="actions no-print"><button className="primary" onClick={restart}>Start New Session</button>
      <button onClick={() => downloadJSON("interview-session-report.json", report)}>Download Session JSON</button>
      <button onClick={() => window.print()}>Print / Save as PDF</button></div></div>;
}
