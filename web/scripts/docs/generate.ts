import "./check";
import { mkdirSync, writeFileSync, readdirSync } from "node:fs";
import { loadCatalogue } from "../../lib/docs/content";
import { manifest, groups } from "../../lib/docs/manifest";
import { docUrl, normalise } from "../../lib/docs/types";
import { renderArticle } from "../../lib/docs/render";
import { packMarkup, unpackMarkup } from "../../lib/docs/markup";
const index = loadCatalogue(manifest).map(({ entry, text, headings }) => ({
  url: docUrl(entry), title: entry.title, description: entry.description, text, headings,
}));
mkdirSync("public/docs-generated", { recursive: true });
if (readdirSync("public/docs-generated").some(name => name !== "search.json")) throw new Error("Unexpected public projection; preserve and review before generation");
const terms = new Map<string, number[]>();
index.forEach((page, i) => {
  for (const word of new Set(normalise(page.text).split(" "))) terms.set(word, [...(terms.get(word) ?? []), i]);
});
writeFileSync("public/docs-generated/search.json", JSON.stringify({ version: 2,
  terms: [...terms].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0),
  headings: index.map(page => page.headings.map(h => [h.title, h.depth])),
}) + "\n");
writeFileSync("lib/docs/navigation-data.ts", `// Generated from approved entries by docs:generate.\nexport const pages = ${JSON.stringify(loadCatalogue(manifest).map(({ entry }) => ({ url: docUrl(entry), title: entry.title, description: entry.description, group: entry.group })))};\nexport const groups = ${JSON.stringify(groups)};\n`);
console.log(`Generated approved full-text index: ${index.length} pages.`);
mkdirSync(".docs-generated", { recursive: true });
const pages = loadCatalogue(manifest);
const articles = Promise.all(pages.map(async (page): Promise<[string, { hash: string | undefined; html: string }]> => [page.entry.slug, {
  hash: page.entry.reviewedHash, html: await renderArticle(pages, page.entry.slug),
} ]));
articles.then(rows => {
  const counts = new Map<string, number>();
  for (const [, value] of rows) for (const tag of value.html.match(/<[^>]*>|[^<]+/g) ?? []) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  const tags = [...counts].filter(([, count]) => count > 1).sort((a, b) => (b[0].length - 2) * b[1] - (a[0].length - 2) * a[1]).slice(0, 1024).map(([tag]) => tag);
  writeFileSync("lib/docs/markup-data.ts", `// Generated approved markup tokens.\nexport const tags = ${JSON.stringify(tags)};\n`);
  for (const [, value] of rows) {
    const packed = packMarkup(value.html, tags);
    if (unpackMarkup(packed, tags) !== value.html) throw new Error("Markup projection differs");
    value.html = packed;
  }
  writeFileSync(".docs-generated/articles.json", JSON.stringify(Object.fromEntries(rows)) + "\n");
})
  .catch(error => { console.error(error); process.exitCode = 1; });
