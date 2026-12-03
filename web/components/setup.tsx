import type { Settings } from "../lib/contracts";
import { ProviderSettings } from "./provider-settings";
const stacks = ["Java / Spring Boot", "Python / FastAPI", "React / Angular", "Node.js / TypeScript",
  "SQL / PostgreSQL", "AWS / Docker", "Kubernetes / CI/CD"];
export function Setup({ settings: s, update, start, apiKey, setApiKey, mockMode, setMockMode }: { settings: Settings; update: (s: Partial<Settings>) => void;
  start: () => void; apiKey: string; setApiKey: (value: string) => void; mockMode: boolean; setMockMode: (value: boolean) => void }) {
  return <section className="card"><div className="section-heading"><span className="eyebrow">MAKE IT YOURS</span>
    <h1>Set up your interview</h1><p>Choose your role and personalise your practice.</p></div>
    <form onSubmit={e => { e.preventDefault(); start(); }}>
      <ProviderSettings settings={s} update={update} apiKey={apiKey} setApiKey={setApiKey} setMockMode={setMockMode} />
      <div className="form-grid">
        <label>Role <span aria-hidden="true">*</span><select value={s.role} onChange={e => update({ role: e.target.value })} required>
          {["Backend Engineer", "Frontend Engineer", "Full Stack Engineer", "Data Engineer"].map(v => <option key={v}>{v}</option>)}</select></label>
        <label>Difficulty<select value={s.difficulty} onChange={e => update({ difficulty: e.target.value as Settings["difficulty"] })}>
          {["Easy", "Medium", "Hard"].map(v => <option key={v}>{v}</option>)}</select></label>
        <label>Interviewer persona<select value={s.persona} onChange={e => update({ persona: e.target.value as Settings["persona"] })}>
          {["Friendly", "Neutral", "Strict"].map(v => <option key={v}>{v}</option>)}</select></label>
        <label>Response style<select value={s.response_style} onChange={e => update({ response_style: e.target.value as Settings["response_style"] })}>
          {["Concise", "Detailed"].map(v => <option key={v}>{v}</option>)}</select></label>
        <label>CV content <small>Optional{mockMode ? " · synthetic data only" : ""}</small><textarea value={s.cv_context} maxLength={20000}
          placeholder="Paste your experience, skills and projects…" onChange={e => update({ cv_context: e.target.value })} rows={7} /></label>
        <label>Job description <small>Optional</small><textarea value={s.jd_context} maxLength={20000}
          placeholder="Paste the role requirements…" onChange={e => update({ jd_context: e.target.value })} rows={7} /></label>
      </div>
      <details><summary>Advanced configuration</summary><div className="advanced">
        <label>Model temperature: {s.temperature}<input type="range" min="0" max="1" step="0.1" value={s.temperature}
          onChange={e => update({ temperature: Number(e.target.value) })} /></label>
        <fieldset><legend>Override detected tech stack</legend><div className="checks">{stacks.map(v => <label key={v}>
          <input type="checkbox" checked={s.tech_stack.includes(v)} onChange={e => update({ tech_stack: e.target.checked ? [...s.tech_stack, v] : s.tech_stack.filter(x => x !== v) })} />{v}</label>)}</div></fieldset>
      </div></details>
      <div className="card-footer"><p className="muted">CV and interview data stay in this tab’s memory.<br />Refreshing or exiting clears your session.</p>
        <button className="primary" type="submit">Start Interview <span aria-hidden="true">→</span></button></div>
    </form>
  </section>;
}
