import { dimensions, type Evaluation } from "../lib/contracts";
import { assessmentBand, average, demoNotice, downloadJSON, list, notes, object, summaryText, text } from "../lib/session";
export function Feedback({ evaluation: e, next, example, summary, last, mockMode = false }: {
  evaluation: Evaluation; next: () => void; example: () => void; summary: () => void; last: boolean; mockMode?: boolean;
}) {
  const trust = object(e.trust);
  const detail = object(e.overall_decision_detail);
  const reasoning = object(e.reasoning || e.reasoning_feedback || e.reasoning_assessment);
  const confidence = object(e.evaluation_confidence);
  return <div className="stack"><section className="card"><span className="eyebrow">YOUR FEEDBACK</span>
    <div className="outcome"><div><h1>{e.overall_decision.replaceAll("_", " ")}</h1><p>{summaryText(e) || "No summary was provided."}</p></div>
      <div className="big-score">{average(e.scores).toFixed(1)}<small>/ 10</small></div></div>
    <div className="notice"><strong>Assessment reliability: {text(trust.trust_level) || "Not reported"}</strong>
      <p>{text(detail.interpretation) || text(trust.interpretation) || text(e.evaluation_summary)}</p>
      <p>Decision confidence: {text(detail.decision_confidence) || text(trust.decision_confidence) || "Not reported"}
        {typeof trust.score_confidence === "number" ? ` · Score confidence: ${Math.round(trust.score_confidence * 100)}%` : ""}
        {typeof confidence.overall === "number" ? ` · Evaluation confidence: ${Math.round(confidence.overall * 100)}%` : ""}</p>
      {list(detail.review_reasons).map((v, i) => <p key={i}>{v}</p>)}</div>
    <h2>Score breakdown</h2><div className="scores">{Object.entries(dimensions).map(([key, label]) => {
      const value = e.scores[key as keyof typeof dimensions];
      return <div className="score-row" key={key}><span>{label}</span><meter min={0} max={10} value={value} aria-label={label} />
        <strong>{value}/10</strong><small>{assessmentBand(value)}</small></div>;
    })}</div>
  </section><div className="form-grid"><Notes title="Strengths" values={notes(e, "strengths")} />
    <Notes title="Areas for improvement" values={notes(e, "improvements").length ? notes(e, "improvements") : notes(e, "key_issues")} /></div>
    <Notes title="What the interviewer is evaluating" values={list(e.criteria)} />
    <section className="card"><h2>Problem-solving assessment</h2>{Object.entries(reasoning).map(([key, value]) =>
      typeof value === "string" && value ? <p key={key}><strong>{key.replaceAll("_", " ")}: </strong>{value}</p> : null)}
      {text(e.follow_up.question) && <div className="follow-up"><span className="eyebrow">FOLLOW-UP PROBE</span><p>{text(e.follow_up.question)}</p>
        {text(e.follow_up.reasoning_action) && <p>{text(e.follow_up.reasoning_action)}</p>}</div>}</section>
    <div className="actions"><button className="primary" onClick={next}>{last ? "View Session Summary" : "Next Question →"}</button>
      <button onClick={example}>Show Example Answer</button><button onClick={summary}>End & View Summary</button>
      <button onClick={() => downloadJSON("evaluation-report.json", { ...e, ...(mockMode ? { demonstration_notice: demoNotice } : {}) })}>Download Evaluation JSON</button></div>
    <details className="card"><summary>Technical evaluation (JSON)</summary><pre>{JSON.stringify(e, null, 2)}</pre></details>
  </div>;
}
export function Notes({ title, values }: { title: string; values: string[] }) {
  return <section className="card"><h2>{title}</h2>{values.length ? <ul>{values.map((v, i) => <li key={i}>{v}</li>)}</ul> : <p className="muted">No specific observations recorded.</p>}</section>;
}
