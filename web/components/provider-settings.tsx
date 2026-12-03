"use client";
import { useEffect, useState } from "react";
import { providerOptions, type ProviderOptions, type Settings } from "../lib/contracts";

const labels = { google: "Google Gemini", "open-router": "OpenRouter", ollama: "Ollama Cloud", grok: "xAI Grok" };
export function ProviderSettings({ settings, update, apiKey, setApiKey, setMockMode }: {
  settings: Settings; update: (patch: Partial<Settings>) => void; apiKey: string; setApiKey: (value: string) => void;
  setMockMode: (value: boolean) => void;
}) {
  const [options, setOptions] = useState<ProviderOptions | null>(null);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    void fetch("/api/interview/providers", { method: "POST", headers: { "Content-Type": "application/json" },
      body: "{}", signal: controller.signal }).then(async response => {
      if (!response.ok) throw new Error("Provider options are unavailable.");
      const data = providerOptions.parse(await response.json());
      if (!controller.signal.aborted) { setOptions(data); setMockMode(data.mock_mode); setError(""); }
    }).catch(() => { if (!controller.signal.aborted) setError("Provider options are unavailable. Reload to check the available providers."); });
    return () => controller.abort();
  }, [retry, setMockMode]);
  const models = options?.providers.find(option => option.provider === settings.provider)?.models || [];
  return <fieldset className="provider-settings"><legend>Provider and model</legend>
    <div className="form-grid">
      <label>AI provider<select value={settings.provider} required={options?.api_key_required} onChange={event => {
        const provider = event.target.value as Settings["provider"];
        update({ provider, model: options?.providers.find(option => option.provider === provider)?.models[0] || "" });
      }}>
        <option value="">{options?.api_key_required ? "Choose a provider" : `Configured service${options ? ` (${options.default_provider})` : ""}`}</option>
        {options?.providers.map(option => <option key={option.provider} value={option.provider}>{labels[option.provider]}</option>)}
      </select></label>
      <label>AI model<select value={settings.model} disabled={!settings.provider} onChange={event => update({ model: event.target.value })}>
        {!settings.provider && <option value="">{options?.default_model || "Configured model"}</option>}
        {models.map(model => <option key={model} value={model}>{model}</option>)}
      </select></label>
      {settings.provider && options?.allow_api_key && <label>Your API key<input type="password" autoComplete="off"
        value={apiKey} onChange={event => setApiKey(event.target.value)} required minLength={1} maxLength={512}
        pattern="[!-~]+" spellCheck={false} aria-describedby="provider-key-help" /></label>}
    </div>
    {settings.provider && <p id="provider-key-help" className="muted">Use your own key for this provider. It stays in this tab’s memory and is excluded from reports. Provider usage is billed to your account.</p>}
    {options && !options.allow_api_key && <p className="muted">This service uses its configured provider; personal API keys are unavailable.</p>}
    {error && <p role="status">{error} <button type="button" onClick={() => setRetry(value => value + 1)}>Reload provider options</button></p>}
  </fieldset>;
}
