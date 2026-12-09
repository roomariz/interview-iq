import { loadCatalogue, validateAssets } from "../../lib/docs/content";
import { manifest, groups } from "../../lib/docs/manifest";
import { validateTraceability } from "../../lib/docs/traceability";
const pages = loadCatalogue(manifest);
validateAssets();
validateTraceability(manifest);
for (const entry of manifest) {
  if (!groups.some(g => g.id === entry.group)) throw new Error("Unknown group");
}
console.log(`Documentation check: ${manifest.length} tracked, ${pages.length} approved, ${manifest.length - pages.length} unpublished. All approved hashes, ASTs and links valid.`);
