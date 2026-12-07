import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, rmSync, symlinkSync, mkdirSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { hashContent, loadCatalogue, safeFile, validateBody, validateUrl, validateAssets } from "../lib/docs/content";
import { manifest, groups } from "../lib/docs/manifest";
import { parseMarkdown } from "../lib/docs/markdown";
import { docUrl, type DocEntry } from "../lib/docs/types";
import { searchDocs } from "../lib/docs/search";

test("docs approved catalogue is exact, ordered and hash-bound", () => {
  const pages = loadCatalogue(manifest);
  assert.equal(manifest.length, 75); assert.equal(pages.length, 75);
  assert.equal(new Set(manifest.map(e => e.id)).size, 75);
  for (const entry of manifest) assert.ok(groups.some(g => g.id === entry.group));
  assert.deepEqual(pages.map(p => p.entry.order), [...pages.map(p => p.entry.order)].sort((a, b) => a - b));
  assert.throws(() => loadCatalogue([...manifest, manifest[0]]), /Duplicate/);
  assert.throws(() => loadCatalogue(manifest.map(e => e.id === "home" ? { ...e, reviewedHash: "wrong" } : e)), /Stale/);
  assert.throws(() => loadCatalogue(manifest.map(e => e.id === "home" ? { ...e, reviewer: undefined } : e)), /metadata/);
  assert.throws(() => loadCatalogue(manifest.map(e => e.id === "home" ? { ...e, title: String.fromCharCode(78, 73, 87) } : e)), /Excluded/);
  validateAssets();
});
test("docs drafts and planned paths are never read, rendered or indexed", () => {
  const hidden = { ...manifest[0], id: "canary", slug: "private-canary", sourcePath: "../../.env.local" };
  for (const publication of ["draft", "planned"] as const) {
    const pages = loadCatalogue([...manifest, { ...hidden, publication }]);
    assert.ok(!JSON.stringify(pages).includes("private-canary"));
  }
});
test("docs AST rejects executable HTML, unreviewed images, links and invalid headings", () => {
  assert.throws(() => validateBody(`## ${String.fromCharCode(78, 73, 87)}`), /Excluded/);
  for (const body of ["<script>alert(1)</script>", "<iframe src='x' />", "<Widget />", "# second title", "### skipped level",
    "![secret](/.env)", "[bad](javascript:alert)", "[bad](//evil.test/x)", "[bad](https://github.com/x?token=private)", "[ref][x]\n\n[x]: https://github.com"]) {
    assert.throws(() => validateBody(body), body);
  }
  assert.doesNotThrow(() => validateBody("## Safe\n\n```json\n{\"escaped\":\"<script>\"}\n```"));
  for (const url of ["file:///etc/passwd", "data:text/html,test", "/docs/%2e%2e", "/docs/%252e", "https://user:pass@github.com/x", "https://evil.test"]) assert.throws(() => validateUrl(url));
});
test("docs fixed paths reject traversal, symlinks and stale approvals", () => {
  const root = mkdtempSync(join(tmpdir(), "iq-docs-"));
  try {
    writeFileSync(join(root, "index.md"), "## Reviewed\n\nSafe.");
    for (const path of ["../index.md", "/index.md", "index.md/../../.env", "a\\index.md"]) assert.throws(() => safeFile(root, path));
    mkdirSync(join(root, "outside"));
    symlinkSync(join(root, "outside"), join(root, "linked"), process.platform === "win32" ? "junction" : "dir");
    writeFileSync(join(root, "outside", "index.md"), "## Outside");
    assert.throws(() => safeFile(root, "linked/index.md"), /links/);
    const fixture: DocEntry = { ...manifest[0], sourcePath: "index.md", reviewedHash: hashContent("## Reviewed\n\nSafe.") };
    assert.equal(loadCatalogue([fixture], root).length, 1);
    writeFileSync(join(root, "index.md"), "## Modified");
    assert.throws(() => loadCatalogue([fixture], root), /Stale/);
  } finally { rmSync(root, { recursive: true, force: true }); }
});
test("docs internal links and fragments fail closed", () => {
  const root = mkdtempSync(join(tmpdir(), "iq-links-"));
  try {
    for (const link of ["/docs/ai", "/docs#missing"]) {
      const body = `## Page\n\n[Link](${link})`; writeFileSync(join(root, "index.md"), body);
      assert.throws(() => loadCatalogue([{ ...manifest[0], sourcePath: "index.md", reviewedHash: hashContent(body) }], root), /Unpublished/);
    }
  } finally { rmSync(root, { recursive: true, force: true }); }
});
test("docs heading IDs handle inline markup, duplicates and nested sections", () => {
  const { headings } = parseMarkdown("## Same **title**\n\n### Child\n\n## Same title\n\n## Café");
  assert.deepEqual(headings.map(h => h.id), ["same-title", "child", "same-title-1", "café"]);
  assert.deepEqual(headings.map(h => h.depth), [2, 3, 2, 2]);
});
test("docs search indexes full bodies, ranks deterministically and handles hostile queries literally", () => {
  const index = [
    { url: "/docs/a", title: "Lease", description: "", text: "body", headings: [] },
    { url: "/docs/b", title: "Other", description: "", text: "lease behavioural endcanary", headings: [] },
    { url: "/docs/c", title: "Else", description: "", text: "lease", headings: [{ id: "lease", title: "Lease", depth: 2 }] },
  ];
  assert.deepEqual(searchDocs(index, "LEASE").map(e => e.url), ["/docs/a", "/docs/c", "/docs/b"]);
  assert.equal(searchDocs(index, "lease")[1].href, "/docs/c#lease");
  assert.equal(searchDocs(index, "behavioural endcanary")[0].url, "/docs/b");
  assert.equal(searchDocs(index, "<script>.*").length, 0); assert.equal(searchDocs(index, " ").length, 0);
  const real = loadCatalogue(manifest).map(p => ({ url: docUrl(p.entry), title: p.entry.title, description: p.entry.description, text: p.text, headings: p.headings }));
  assert.ok(searchDocs(real, "temporary").length);
});
test("docs components do not import interview state, proxy, cookies or credentials", () => {
  for (const path of ["app/docs/layout.tsx", "components/docs/article.tsx", "lib/docs/content.ts"]) {
    const source = readFileSync(path, "utf8");
    assert.doesNotMatch(source, /from ["'][^"']*(?:use-interview|lib\/proxy|lib\/visitor|next\/headers)/);
  }
});
