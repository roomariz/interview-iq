"use client";
import { useEffect, useRef } from "react";
export function Theme() {
  const select = useRef<HTMLSelectElement>(null);
  useEffect(() => {
    try {
      const stored = localStorage.getItem("interviewiq-docs-theme");
      if (stored && ["light", "dark", "system"].includes(stored)) {
        select.current!.value = stored; document.querySelector<HTMLElement>(".docs-root")!.dataset.theme = stored;
      }
    } catch { /* Storage is optional. */ }
  }, []);
  return <label className="theme-control">Theme<select ref={select} aria-label="Documentation theme" defaultValue="system" onChange={event => {
    const value = event.target.value;
    document.querySelector<HTMLElement>(".docs-root")!.dataset.theme = value;
    try { localStorage.setItem("interviewiq-docs-theme", value); } catch { /* Keep the in-memory preference. */ }
  }}><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select></label>;
}
