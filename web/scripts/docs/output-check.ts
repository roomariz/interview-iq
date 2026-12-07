import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { gzipSync } from "node:zlib";
import { loadCatalogue } from "../../lib/docs/content";
import { manifest } from "../../lib/docs/manifest";
import { docUrl } from "../../lib/docs/types";
import { normalise } from "../../lib/docs/types";
import { readSearchIndex } from "../../lib/docs/search-index";
import { isProduction, productionOrigin } from "../../lib/indexing";
const pages = loadCatalogue(manifest);
const index = readSearchIndex(JSON.parse(readFileSync("public/docs-generated/search.json", "utf8")));
const expected = pages.map(p => docUrl(p.entry));
if (JSON.stringify(index.map((p: { url: string }) => p.url)) !== JSON.stringify(expected)) throw new Error("Search membership differs from approval");
for (const [i, page] of pages.entries()) {
  if (index[i].text !== [...new Set(normalise(page.text).split(" "))].sort().join(" ") ||
    JSON.stringify(index[i].headings) !== JSON.stringify(page.headings)) throw new Error("Search coverage differs from approved content");
}
for (const page of pages) {
  const file = resolve(`.next/server/app/docs${page.entry.slug ? `/${page.entry.slug}` : ""}.html`);
  const html = readFileSync(file, "utf8");
  if ((isProduction() ? html.includes('name="robots" content="noindex') : !html.includes('name="robots" content="noindex, nofollow"')) ||
    (isProduction() ? !html.includes(`rel="canonical" href="${productionOrigin}${docUrl(page.entry)}"`) : html.includes('rel="canonical"')) ||
    html.includes("PRIVATE_PUBLICATION_CANARY") || html.includes("doc/audit/") || html.includes(".verification-local")) throw new Error("Unsafe HTML projection");
  for (const heading of page.headings) if (!html.includes(`id="${heading.id}"`)) throw new Error("Missing heading projection");
}
const collect = (directory: string): string[] => readdirSync(directory, { withFileTypes: true }).flatMap(item => item.isDirectory() ? collect(`${directory}/${item.name}`) : [`${directory}/${item.name}`]);
const projected = collect(".next/server/app/docs").filter(p => /\.(html|rsc)$/.test(p));
for (const file of [...projected, ...collect(".next/static").filter(p => /\.(js|css)$/.test(p)), "public/docs-generated/search.json"]) {
  if (/PRIVATE_PUBLICATION_CANARY|doc\/audit\/2026|portfolio-evidence-assessment/.test(readFileSync(file, "utf8"))) throw new Error("Private canary or internal document entered public output");
}
const routeFiles = projected.filter(p => p.endsWith(".html"));
if (routeFiles.length !== pages.length - 1) throw new Error("Unexpected nested route membership");
const htmlBytes = [".next/server/app/docs.html", ...routeFiles].reduce((sum, p) => sum + readFileSync(p).length, 0);
const jsGzipBytes = collect(".next/static").filter(p => p.endsWith(".js")).reduce((sum, p) => sum + gzipSync(readFileSync(p)).length, 0);
if (htmlBytes > 2000000 || jsGzipBytes > 250000) throw new Error("Documentation build-size budget exceeded");
const assetBytes = collect("public/docs-assets").reduce((sum, p) => sum + readFileSync(p).length, 0);
if (assetBytes > 500000) throw new Error("Documentation asset budget exceeded");
console.log(`Output check: ${pages.length} approved HTML routes; ${projected.length} nested HTML/RSC projections; no internal publication canary in browser assets.`);
const searchBytes = gzipSync(readFileSync("public/docs-generated/search.json")).length;
if (searchBytes > 50000) throw new Error("Documentation search budget exceeded");
const sitemap = readFileSync(".next/server/app/sitemap.xml.body", "utf8");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
const sitemapExpected = isProduction() ? [`${productionOrigin}/`, ...expected.map(path => `${productionOrigin}${path}`)] : [];
if (JSON.stringify([...urls].sort()) !== JSON.stringify(sitemapExpected.sort())) throw new Error("Sitemap differs from approval");
const robots = readFileSync(".next/server/app/robots.txt.body", "utf8");
if (isProduction() ? !robots.includes(`Sitemap: ${productionOrigin}/sitemap.xml`) : !robots.includes("Disallow: /")) throw new Error("Incorrect robots policy");
console.log(`Full-text index: ${searchBytes} bytes gzip.`);
console.log(`Budgets: docs HTML ${htmlBytes}/2000000; shared static JS gzip ${jsGzipBytes}/250000; approved assets ${assetBytes}/500000 bytes.`);
