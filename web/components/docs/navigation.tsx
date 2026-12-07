"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { trapModalFocus } from "./modal";
import { pages, groups } from "../../lib/docs/navigation-data";
const subscribe = () => () => {};
function Nav() {
  const pathname = usePathname();
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const [loaded, setLoaded] = useState<string[]>([]);
  return <nav aria-label="All published documentation"><Link href="/docs" aria-current={pathname === "/docs" ? "page" : undefined}>Overview</Link>
    {groups.filter(g => pages.some(p => p.group === g.id && p.url !== "/docs")).map(group =>
      <details key={`${group.id}-${pathname}`} open={!ready || pathname.startsWith(`/docs/${group.id}`)}><summary onClick={() => setLoaded(previous => previous.includes(group.id) ? previous : [...previous, group.id])}>{group.title}</summary>
        {pages.filter(p => p.group === group.id && p.url !== "/docs" && (pathname.startsWith(`/docs/${group.id}`) || loaded.includes(group.id) || p.url === `/docs/${group.id}`)).map(p => <Link key={p.url} href={p.url}
          className={p.url.split("/").length > 3 ? "nav-nested" : ""} aria-current={pathname === p.url ? "page" : undefined}>{p.title}</Link>)}
      </details>)}</nav>;
}
export function Navigation() {
  const dialog = useRef<HTMLDialogElement>(null), button = useRef<HTMLButtonElement>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  useEffect(() => { if (drawerOpen) dialog.current?.showModal(); }, [drawerOpen]);
  const pathname = usePathname();
  const previous = useRef(pathname);
  useEffect(() => {
    dialog.current?.close();
    if (previous.current !== pathname) document.getElementById("docs-title")?.focus({ preventScroll: true });
    previous.current = pathname;
  }, [pathname]);
  useEffect(() => {
    const media = matchMedia("(min-width: 900px)"), close = () => { if (media.matches) dialog.current?.close(); };
    media.addEventListener("change", close); return () => media.removeEventListener("change", close);
  }, []);
  return <><aside id="docs-navigation" className="docs-sidebar"><p className="rail-label">Documentation</p>{!drawerOpen && <Nav />}
    <p className="rail-note">{pages.length} reviewed pages.<br />Release verification is separate.</p></aside>
    <button ref={button} className="menu-trigger" onClick={() => setDrawerOpen(true)}>Menu</button>
    <dialog ref={dialog} className="docs-drawer" aria-labelledby="drawer-title" onKeyDown={trapModalFocus} onClose={() => { setDrawerOpen(false); button.current?.focus(); }}>
      <div className="dialog-heading"><h2 id="drawer-title">Documentation</h2><button autoFocus onClick={() => dialog.current?.close()}>Close</button></div>
      <div onClick={event => { if ((event.target as HTMLElement).closest("a")) dialog.current?.close(); }}>{drawerOpen && <Nav />}</div>
      <a href="https://github.com/roomariz/interview-iq" target="_blank" rel="noopener noreferrer">Source repository ↗</a>
      <Link href="/">Launch InterviewIQ →</Link></dialog></>;
}
