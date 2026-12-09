"use client";
import { useEffect, useState } from "react";
import type { Heading } from "../../lib/docs/types";
export function Contents({ headings }: { headings: Heading[] }) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const update = () => {
      const current = headings.filter(h => (document.getElementById(h.id)?.getBoundingClientRect().top ?? Infinity) < 160).at(-1);
      const end = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
      setActive((end ? headings.at(-1)?.id : current?.id) ?? headings[0]?.id ?? "");
    };
    const frame = requestAnimationFrame(update); window.addEventListener("scroll", update, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", update); };
  }, [headings]);
  return <nav aria-label="On this page"><p className="rail-label">On this page</p><ul>{headings.map(h =>
    <li key={h.id} className={h.depth === 3 ? "toc-nested" : ""}><a href={`#${h.id}`} aria-current={active === h.id ? "location" : undefined}>{h.title}</a></li>)}</ul></nav>;
}
