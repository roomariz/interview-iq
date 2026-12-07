import { normalise, type Heading } from "./types";
import { readSearchIndex, type PackedIndex } from "./search-index";
export type SearchEntry = { url: string; title: string; description: string; text: string; headings: Heading[] };
export { normalise } from "./types";
// Approved indexes are immutable; normalise once per decoded index, not per query.
const prepared = new WeakMap<SearchEntry[], { entry: SearchEntry; title: string; body: string;
  headings: { heading: Heading; title: string }[] }[]>();
export function searchDocs(data: SearchEntry[] | PackedIndex, query: string, context?: Map<string, string>) {
  const index = Array.isArray(data) ? data : readSearchIndex(data);
  const tokens = normalise(query.slice(0, 200)).split(" ").filter(Boolean);
  if (!tokens.length) return [];
  let records = prepared.get(index);
  if (!records) {
    records = index.map(entry => ({ entry, title: normalise(entry.title), body: normalise(entry.text),
      headings: entry.headings.map(heading => ({ heading, title: normalise(heading.title) })) }));
    prepared.set(index, records);
  }
  return records.flatMap(({ entry, title, body, headings }) => {
    const heading = headings.find(h => tokens.every(t => h.title.includes(t)))?.heading;
    const rank = tokens.every(t => title.includes(t)) ? 3 : heading ? 2 : tokens.every(t => body.includes(t)) ? 1 : 0;
    if (!rank) return [];
    const original = context?.get(entry.url), source = original ?? (context ? entry.description : entry.text);
    const start = Math.max(0, (source === entry.text ? body : normalise(source)).indexOf(tokens[0]) - 45);
    return [{ ...entry, rank, href: `${entry.url}${rank === 2 ? `#${heading!.id}` : ""}`, snippet: source.slice(start, start + 180) }];
  }).sort((a, b) => b.rank - a.rank || a.url.localeCompare(b.url));
}
