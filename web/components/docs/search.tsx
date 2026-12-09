"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { searchDocs, type SearchEntry } from "../../lib/docs/search";
import { trapModalFocus } from "./modal";
import { extractDocsText, readSearchIndex } from "../../lib/docs/search-index";
export function Search() {
  const modal = useRef<HTMLDialogElement>(null), trigger = useRef<HTMLButtonElement>(null);
  const [index, setIndex] = useState<SearchEntry[] | null>(null), [query, setQuery] = useState("");
  const [state, setState] = useState("idle");
  const [context, setContext] = useState(new Map<string, string>());
  const cachedContext = useRef(context);
  const results = searchDocs(index ?? [], query, context);
  const targets = results.slice(0, 20).map(result => result.url).join("\n");
  useEffect(() => {
    if (!targets) return;
    const abort = new AbortController(), urls: string[] = [], queued = new Set<string>();
    let active = 0;
    const worker = async () => {
      active++;
      while (urls.length && !abort.signal.aborted) {
        const url = urls.shift()!;
        try {
          const response = await fetch(url, { credentials: "omit", signal: abort.signal });
          if (!response.ok) continue;
          const text = extractDocsText(await response.text());
          if (!abort.signal.aborted) {
            cachedContext.current = new Map(cachedContext.current).set(url, text);
            setContext(cachedContext.current);
          }
        } catch { /* The description remains useful if contextual text is unavailable. */ }
      }
      active--;
    };
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const url = (entry.target as HTMLElement).dataset.docUrl!;
        if (entry.isIntersecting && !queued.has(url) && !cachedContext.current.has(url)) { queued.add(url); urls.push(url); }
      }
      while (active < 3 && urls.length) void worker();
    });
    modal.current!.querySelectorAll(".search-results [data-doc-url]").forEach(element => observer.observe(element));
    return () => { abort.abort(); observer.disconnect(); };
  }, [targets]);
  const load = async () => {
    setState("loading");
    try {
      const response = await fetch("/docs-generated/search.json", { credentials: "omit" });
      if (!response.ok) throw new Error();
      const data: unknown = await response.json();
      setIndex(readSearchIndex(data)); setState("ready");
    } catch { setState("error"); }
  };
  const open = () => { if (!modal.current?.open) modal.current?.showModal(); if (!index && state !== "loading") void load(); };
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k" &&
        !(event.target as HTMLElement).closest("input, textarea, select, [contenteditable=true]")) {
        event.preventDefault(); trigger.current?.click();
      }
    };
    window.addEventListener("keydown", handler); return () => window.removeEventListener("keydown", handler);
  }, []);
  return <><button ref={trigger} className="search-trigger" onClick={open}>Search docs <kbd>Ctrl K</kbd></button>
    <dialog ref={modal} className="docs-search" aria-labelledby="search-title" onClose={() => trigger.current?.focus()} onKeyDown={event => {
      trapModalFocus(event);
      if (!["ArrowDown", "ArrowUp"].includes(event.key)) return;
      const links = Array.from(modal.current!.querySelectorAll<HTMLAnchorElement>(".search-results a"));
      if (!links.length) return;
      event.preventDefault(); const current = links.indexOf(document.activeElement as HTMLAnchorElement);
      links[(current + (event.key === "ArrowDown" ? 1 : -1) + links.length) % links.length].focus();
    }}>
      <div className="dialog-heading"><h2 id="search-title">Search documentation</h2><button onClick={() => modal.current?.close()}>Close</button></div>
      <label htmlFor="docs-query">Search reviewed pages</label><input id="docs-query" autoFocus value={query} maxLength={200} onChange={e => setQuery(e.target.value)} placeholder="Try architecture, privacy or health…" />
      <p role="status">{state === "loading" ? "Loading documentation search" : state === "error" ? "Search is unavailable. Use the navigation or retry." : query.trim() ? `${results.length} results` : "Start with a topic or task."}</p>
      {state === "error" && <button onClick={() => void load()}>Retry</button>}
      <div className="search-results">{!query.trim() ? <Link href="/docs/introduction/quickstart" onClick={() => modal.current?.close()}>Practice quickstart →</Link> : results.slice(0, 20).map(result =>
        <Link key={result.url} data-doc-url={result.url} href={result.href} onClick={() => modal.current?.close()}><strong>{result.title}</strong><span>{result.snippet}</span></Link>)}
        {query.trim() && state === "ready" && !results.length && <p>No results for “{query}”. Try fewer words or browse the sidebar.</p>}</div>
    </dialog></>;
}
