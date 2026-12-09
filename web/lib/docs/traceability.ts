import { readFileSync, realpathSync } from "node:fs";
import { resolve, relative, sep } from "node:path";
import type { DocEntry } from "./types";

export function validateTraceability(entries: DocEntry[], root = resolve(process.cwd(), "..")) {
  const base = realpathSync(root);
  const source = (path: string) => {
    if (!/^(?:[a-zA-Z0-9_.-]+\/)*[a-zA-Z0-9_.-]+$/.test(path)) throw new Error("Unsafe source reference");
    const file = realpathSync(resolve(base, path)), rel = relative(base, file);
    if (rel === ".." || rel.startsWith(`..${sep}`) || /(?:^|\/)(?:\.env|\.verification-local|node_modules|\.git)(?:\/|$)/.test(path)) throw new Error("Private source reference");
    return readFileSync(file, "utf8");
  };
  const requirements = source("doc/product_requirement/product-requirements.md");
  for (const entry of entries.filter(e => e.publication === "approved")) {
    if (!entry.testRefs?.length || !entry.symbols?.length || !entry.requirements?.length || !entry.limitations) throw new Error("Missing traceability metadata");
    for (const ref of [...entry.implementationRefs!, ...entry.testRefs]) source(ref);
    for (const ref of entry.symbols) {
      const [path, symbol, extra] = ref.split("#");
      if (extra || !/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(symbol ?? "")) throw new Error("Invalid symbol reference");
      const escaped = symbol.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      if (!new RegExp(`\\b(?:function|class|const|def)\\s+${escaped}\\b`).test(source(path))) throw new Error(`Missing source symbol: ${ref}`);
    }
    for (const id of entry.requirements) if (!/^(FR-\d+\.\d+|NFR-\d+)$/.test(id) || !requirements.includes(`**${id}:`)) throw new Error(`Unknown requirement: ${id}`);
  }
}
