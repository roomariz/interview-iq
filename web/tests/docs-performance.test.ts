import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { loadCatalogue } from "../lib/docs/content";
import { manifest } from "../lib/docs/manifest";
import { docUrl, normalise } from "../lib/docs/types";
import { readSearchIndex } from "../lib/docs/search-index";
import { searchDocs } from "../lib/docs/search";
import { packMarkup, unpackMarkup } from "../lib/docs/markup";
import { renderArticle } from "../lib/docs/render";
import { queries } from "./docs-search-corpus";

const pages = loadCatalogue(manifest);
const baseline = pages.map(p => ({ url: docUrl(p.entry), title: p.entry.title,
  description: p.entry.description, text: p.text, headings: p.headings }));
const packed = JSON.parse(readFileSync("public/docs-generated/search.json", "utf8"));

test("compact search preserves every searchable token, metadata and heading on all 75 pages", () => {
  const index = readSearchIndex(packed);
  assert.equal(index.length, 75);
  for (const [i, entry] of index.entries()) {
    assert.equal(entry.url, baseline[i].url);
    assert.equal(entry.title, baseline[i].title);
    assert.equal(entry.description, baseline[i].description);
    assert.deepEqual(entry.headings, baseline[i].headings);
    assert.deepEqual(entry.text.split(" "), [...new Set(normalise(baseline[i].text).split(" "))].sort());
  }
  for (const value of [{}, { version: 1, pages: [] }, { version: 2, terms: [], headings: [] },
    { ...packed, terms: [["term", [-1]]] }, { ...packed, terms: [["term", [0, 0]]] },
    { ...packed, terms: [["z", [0]], ["a", [1]]] }]) assert.throws(() => readSearchIndex(value));
});

test("representative and exact-heading search results retain ranking, deep links and original excerpts", () => {
  const context = new Map(baseline.map(entry => [entry.url, entry.text]));
  const compare = (results: ReturnType<typeof searchDocs>) => results.map(({ url, rank, href, snippet }) => ({ url, rank, href, snippet }));
  for (const query of [...queries, ...baseline.flatMap(p => p.headings.map(h => h.title))]) {
    assert.deepEqual(compare(searchDocs(packed, query, context)), compare(searchDocs(baseline, query)), query);
  }
});

test("compiled markup round-trips escaping and the complete generated corpus", () => {
  const tags = ["<p>", "</p>", ...Array.from({ length: 510 }, (_, i) => `<span data-token="${i}">`)];
  const source = '<p>Literal ~! ~~ ~< and Unicode Ā, plus &lt;script&gt;</p><span data-token="509">';
  assert.equal(unpackMarkup(packMarkup(source, tags), tags), source);
  assert.throws(() => unpackMarkup("~!Z", []));
});

test("build renderer rejects raw executable content even if handed a forged page object", async () => {
  await assert.rejects(() => renderArticle([{ ...pages[0], body: "<script>alert(1)</script>" }], ""));
});
