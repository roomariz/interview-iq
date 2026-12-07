"use client";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { unpackMarkup } from "../../lib/docs/markup";
import { tags } from "../../lib/docs/markup-data";

// HTML is produced only by the approved build renderer; this accepts no user input.
export function Reading({ html }: { html: string }) {
  const markup = unpackMarkup(html, tags);
  const root = useRef<HTMLDivElement>(null), router = useRouter();
  useEffect(() => {
    const headings = [...root.current!.querySelectorAll<HTMLElement>(".docs-prose h2, .docs-prose h3")];
    const update = () => {
      const current = headings.filter(h => h.getBoundingClientRect().top < 160).at(-1);
      const end = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
      const id = (end ? headings.at(-1)?.id : current?.id) ?? headings[0]?.id;
      for (const link of root.current!.querySelectorAll("nav[aria-label='On this page'] a")) {
        if (link.getAttribute("href") === `#${id}`) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    };
    const frame = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", update); };
  }, [html]);
  return <div ref={root} className="docs-rendered" dangerouslySetInnerHTML={{ __html: markup }} onClick={async event => {
    const element = event.target as HTMLElement;
    const copy = element.closest<HTMLButtonElement>(".docs-code button");
    if (copy) {
      const figure = copy.closest("figure")!, status = figure.querySelector("[role=status]")!;
      try {
        await navigator.clipboard.writeText(figure.querySelector("pre code")!.textContent!.replace(/\n$/, ""));
        status.textContent = "Copied";
      } catch { status.textContent = "Select and copy the code manually"; }
      return;
    }
    const link = element.closest<HTMLAnchorElement>("a");
    if (link && !event.defaultPrevented && event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey &&
      !link.target && link.getAttribute("href")?.startsWith("/docs")) {
      event.preventDefault(); router.push(link.getAttribute("href")!);
    }
  }} />;
}
