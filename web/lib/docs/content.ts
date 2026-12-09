import { createHash } from "node:crypto";
import { lstatSync, readFileSync, realpathSync, readdirSync } from "node:fs";
import { resolve, relative, sep } from "node:path";
import { parseMarkdown } from "./markdown";
import { docUrl, type DocEntry } from "./types";
import { assets } from "./assets";

export const hashContent = (body: string) => createHash("sha256").update(body).digest("hex");
export function safeFile(root: string, fixedPath: string) {
  if (lstatSync(root).isSymbolicLink()) throw new Error("Content root links are forbidden");
  if (!/^(?:[a-z0-9-]+\/)*[a-z0-9-]+\.md$/.test(fixedPath)) throw new Error("Invalid content path");
  const base = realpathSync(root), file = resolve(base, fixedPath);
  let part = base;
  for (const segment of fixedPath.split("/")) {
    part = resolve(part, segment);
    if (lstatSync(part).isSymbolicLink()) throw new Error("Content links are forbidden");
  }
  const resolved = realpathSync(file), rel = relative(base, resolved);
  if (rel.startsWith(`..${sep}`) || rel === ".." || resolve(resolved) === base) throw new Error("Content outside root");
  return resolved;
}
export function validateUrl(raw: string) {
  let value: string;
  try { value = decodeURIComponent(raw); } catch { throw new Error("Malformed URL"); }
  if (/[\x00-\x20\x7f\\%]/.test(value) || value.startsWith("//")) throw new Error("Unsafe URL");
  if (value.startsWith("#") || /^\/docs(?:\/[a-z0-9-]+)*(?:#[\p{L}\p{N}-]+)?$/u.test(value)) return;
  const url = new URL(value);
  if (url.protocol !== "https:" || url.username || url.password || url.search ||
    !["github.com", "nextjs.org", "react.dev", "fastapi.tiangolo.com"].includes(url.hostname)) throw new Error("Unreviewed external URL");
}
export function validateBody(body: string) {
  if (new RegExp(`\\b${String.fromCharCode(78, 73, 87)}\\b`, "i").test(body)) throw new Error("Excluded publication terminology");
  if (body.split("\n").length > 250) throw new Error("Content exceeds line limit");
  const parsed = parseMarkdown(body);
  let depth = 1;
  for (const node of parsed.nodes) {
    if (["html", "imageReference", "definition", "linkReference"].includes(node.type)) throw new Error("Unapproved HTML or reference syntax");
    if (node.type === "image") {
      if (!assets.some(a => a.url === node.url && a.alt === node.alt)) throw new Error("Unapproved image");
      continue;
    }
    if (node.type === "heading") {
      if (node.depth! < 2 || node.depth! > 3 || node.depth! > depth + 1) throw new Error("Invalid heading hierarchy");
      depth = node.depth!;
    }
    if (node.url) validateUrl(node.url);
    if (node.type === "code" && node.lang && !["json", "python", "typescript", "bash", "text"].includes(node.lang)) throw new Error("Unreviewed code language");
  }
  return parsed;
}
export function loadCatalogue(entries: DocEntry[], root = resolve(process.cwd(), "content/docs")) {
  validateAssets();
  const ids = new Set<string>(), slugs = new Set<string>();
  for (const entry of entries) {
    if (ids.has(entry.id) || slugs.has(entry.slug) || !/^(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(entry.slug)) throw new Error("Duplicate or invalid route");
    ids.add(entry.id); slugs.add(entry.slug);
  }
  const pages = entries.filter(e => e.publication === "approved").sort((a, b) => a.order - b.order).map(entry => {
    if (new RegExp(`\\b${String.fromCharCode(78, 73, 87)}\\b`, "i").test(JSON.stringify(entry))) throw new Error("Excluded publication metadata");
    if (!entry.sourcePath || !entry.reviewer || !/^\d{4}-\d{2}-\d{2}$/.test(entry.reviewedOn ?? "") ||
      !/^[a-f0-9]{40}$/.test(entry.sourceCommit ?? "") || !entry.contentRevision || !entry.claimStatus ||
      !entry.implementationRefs?.length || !entry.audiences.length || !entry.description || !entry.title) throw new Error("Incomplete approval metadata");
    const body = readFileSync(safeFile(root, entry.sourcePath), "utf8");
    if (hashContent(body) !== entry.reviewedHash) throw new Error("Stale content approval");
    return { entry, body, ...validateBody(body) };
  });
  for (const page of pages) for (const node of page.nodes.filter(n => n.type === "link")) {
    if (node.url?.startsWith("https:")) continue;
    const [path, fragment] = node.url!.split("#");
    const target = path ? pages.find(p => docUrl(p.entry) === path) : page;
    if (!target || (fragment && !target.headings.some(h => h.id === fragment))) throw new Error("Unpublished link or missing anchor");
  }
  return pages;
}

export function validateAssets() {
  if (lstatSync("public/docs-assets").isSymbolicLink()) throw new Error("Unsafe asset root");
  const expected = assets.map(a => a.url.split("/").at(-1)).sort();
  if (JSON.stringify(readdirSync("public/docs-assets").sort()) !== JSON.stringify(expected)) throw new Error("Unapproved public asset");
  for (const asset of assets) {
    if (new RegExp(`\\b${String.fromCharCode(78, 73, 87)}\\b`, "i").test(JSON.stringify(asset))) throw new Error("Excluded asset metadata");
    if (!/^\/docs-assets\/[a-z0-9-]+\.(?:svg|png)$/.test(asset.url)) throw new Error("Unsafe asset path");
    const file = resolve(process.cwd(), `public${asset.url}`);
    const base = realpathSync(resolve(process.cwd(), "public/docs-assets"));
    if (lstatSync(file).isSymbolicLink() || !realpathSync(file).startsWith(base + sep)) throw new Error("Unsafe asset containment");
    const bytes = readFileSync(file);
    if (createHash("sha256").update(bytes).digest("hex") !== asset.hash) throw new Error("Unsafe or stale asset");
    if (asset.url.endsWith(".png")) {
      if (!bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])) || bytes.readUInt32BE(16) !== asset.width || bytes.readUInt32BE(20) !== asset.height) throw new Error("Invalid image dimensions or format");
    } else if (/<(?:script|foreignObject|image|use|style|a)\b|\bon[a-z]+\s*=|(?:href|url)\s*[=(]/i.test(bytes.toString("utf8"))) throw new Error("Unsafe SVG");
  }
}
