import { pages } from "./navigation-data";
import { headingBase, type Heading } from "./types";
import type { SearchEntry } from "./search";

export type PackedIndex = { version: 2; terms: [string, number[]][]; headings: [string, number][][] };
const decoded = new WeakMap<object, SearchEntry[]>();
export function readSearchIndex(value: unknown): SearchEntry[] {
  if (!value || typeof value !== "object") throw new Error("Invalid search index");
  if (decoded.has(value)) return decoded.get(value)!;
  const data = value as PackedIndex;
  if (data.version !== 2 || !Array.isArray(data.terms) || !Array.isArray(data.headings) || data.headings.length !== pages.length) throw new Error("Search membership differs");
  const text: string[][] = pages.map(() => []);
  let previous: string | undefined;
  for (const row of data.terms) {
    if (!Array.isArray(row) || row.length !== 2 || typeof row[0] !== "string" || row[0].includes(" ") ||
      (previous !== undefined && row[0] <= previous) || !Array.isArray(row[1]) || !row[1].length) throw new Error("Invalid search term");
    let last = -1;
    for (const id of row[1]) {
      if (!Number.isInteger(id) || id <= last || id >= pages.length) throw new Error("Invalid search membership");
      text[id].push(row[0]); last = id;
    }
    previous = row[0];
  }
  const entries = data.headings.map((row, i) => {
    if (!Array.isArray(row)) throw new Error("Invalid search row");
    const seen = new Map<string, number>();
    const headings: Heading[] = row.map(item => {
      if (!Array.isArray(item) || item.length !== 2 || typeof item[0] !== "string" || ![2, 3].includes(item[1])) throw new Error("Invalid search heading");
      const base = headingBase(item[0]), count = seen.get(base) ?? 0; seen.set(base, count + 1);
      return { id: `${base}${count ? `-${count}` : ""}`, title: item[0], depth: item[1] };
    });
    return { ...pages[i], text: text[i].join(" "), headings };
  });
  decoded.set(value, entries);
  return entries;
}

export function extractDocsText(html: string): string {
  const doc = new DOMParser().parseFromString(html, "text/html"), article = doc.querySelector("article.docs-prose");
  if (!article) throw new Error("Missing approved article");
  article.querySelectorAll(".heading-anchor, figcaption, caption, img").forEach(element => element.remove());
  for (const link of article.querySelectorAll("a[href^='https:']")) {
    const last = link.lastChild;
    if (last?.nodeType === 3) last.textContent = last.textContent!.replace(/ ↗$/, "");
  }
  const text = (node: Node): string => node.nodeType === 3 ? node.textContent! : node.nodeName === "PRE" ? node.textContent! : [...node.childNodes].map(text).join(" ");
  return text(article).replace(/\s+/g, " ").trim();
}
