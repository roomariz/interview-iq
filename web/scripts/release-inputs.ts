import { createHash } from "node:crypto";
import { lstatSync, readFileSync, readdirSync, writeFileSync, mkdirSync, existsSync, copyFileSync } from "node:fs";
import { dirname, relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { manifest } from "../lib/docs/manifest";
import { assets } from "../lib/docs/assets";
import { loadCatalogue } from "../lib/docs/content";
import { validateTraceability } from "../lib/docs/traceability";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const generated = new Set(["web/lib/docs/navigation-data.ts", "web/lib/docs/markup-data.ts"]);
const configs = [".vercelignore", "eslint.config.mjs", "next.config.ts", "package.json",
  "package-lock.json", "tsconfig.json", "vercel.json"];
const digest = (value: string | Buffer) => createHash("sha256").update(value).digest("hex");

function safePath(base: string, name: string) {
  if (!name || name.includes("\\") || name.split("/").some(p => !p || p === "." || p === ".." ||
    p === ".git" || p === ".verification-local" || p === "node_modules" || p.startsWith(".env"))) {
    throw new Error("Unsafe release input");
  }
  const file = resolve(base, name), rel = relative(base, file);
  if (rel.startsWith(`..${sep}`) || rel === ".." || resolve(name) === name) throw new Error("Input outside root");
  let part = base;
  for (const segment of name.split("/")) {
    part = resolve(part, segment);
    if (lstatSync(part).isSymbolicLink()) throw new Error("Linked release input");
  }
  if (!lstatSync(file).isFile()) throw new Error("Release input must be a regular file");
  return file;
}

export function hashInputs(base: string, names: string[]) {
  return [...new Set(names)].sort().map(path => {
    const bytes = readFileSync(safePath(base, path));
    return { path, sha256: digest(bytes), bytes: bytes.length };
  });
}

function filesUnder(base: string, name: string): string[] {
  const directory = resolve(base, name);
  if (lstatSync(directory).isSymbolicLink()) throw new Error("Linked release directory");
  return readdirSync(directory, { withFileTypes: true }).flatMap(item => {
    const path = `${name}/${item.name}`;
    if (item.isSymbolicLink()) throw new Error("Linked release directory entry");
    if (item.name === "__pycache__" || item.name.endsWith(".pyc")) return [];
    return item.isDirectory() ? filesUnder(base, path) : generated.has(path) ? [] : [path];
  });
}

export function approvedPublicInputs(base: string) {
  const expected = assets.map(asset => `web/public${asset.url}`).sort();
  const actual = filesUnder(base, "web/public").filter(path => !path.startsWith("web/public/docs-generated/")).sort();
  if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error("Unexpected public release input");
  return expected;
}

export function candidateInputs(base = root) {
  if (manifest.length !== 75 || manifest.some(entry => entry.publication !== "approved")) {
    throw new Error("Expected 75 approved documentation routes");
  }
  loadCatalogue(manifest, resolve(base, "web/content/docs"));
  validateTraceability(manifest, base);
  const directories = new Set(["app", "components", "lib", "scripts", "content", "public", "tests", "e2e",
    "node_modules", ".next", ".docs-generated", ".verification-local", ".vercel", "test-results", "playwright-report"]);
  const rootFiles = new Set([...configs, "AGENTS.md", "next-env.d.ts", "playwright.config.ts", "tsconfig.tsbuildinfo"]);
  for (const item of readdirSync(resolve(base, "web"), { withFileTypes: true })) {
    if (item.isSymbolicLink() || (item.isDirectory() ? !directories.has(item.name) :
      !rootFiles.has(item.name) && !item.name.startsWith(".env"))) throw new Error("Unexpected frontend root input");
  }
  const frontend = [
    ...["app", "components", "lib", "scripts"].flatMap(folder => filesUnder(base, `web/${folder}`)),
    ...configs.map(name => `web/${name}`),
    ...manifest.map(entry => `web/content/docs/${entry.sourcePath}`),
    ...approvedPublicInputs(base),
  ];
  const references = ["doc/product_requirement/product-requirements.md",
    ...manifest.flatMap(entry => [...entry.implementationRefs!, ...entry.testRefs!,
      ...entry.symbols!.map(ref => ref.split("#")[0])])].filter(path => !frontend.includes(path));
  const verification = [".gitattributes", ".gitignore", ".github/workflows/ci.yml", ".python-version", "pytest.ini",
    "pyproject.toml", "requirements.txt", "requirements-backend.txt", "requirements-dev.txt", "vercel.json",
    "web/playwright.config.ts", ...["web/tests", "web/e2e", "scripts", "tests", "deployment"].flatMap(folder => filesUnder(base, folder))];
  return { version: 1, identity: "uncommitted-byte-snapshot; not a Git commit or deployment approval",
    routes: manifest.map(entry => `/docs${entry.slug ? `/${entry.slug}` : ""}`).sort(),
    frontend: hashInputs(base, frontend), buildReferences: hashInputs(base, references),
    verification: hashInputs(base, verification),
    backendCompatibility: hashInputs(base, ["api", "shared", "config", "interview_app_backend"]
      .flatMap(folder => filesUnder(base, folder))) };
}

export function seal<T>(inputs: T) {
  return { candidateId: `iq-web-wt-${digest(JSON.stringify(inputs))}`, inputs };
}

export function verifyCandidate(saved: unknown, current: unknown) {
  if (JSON.stringify(saved) !== JSON.stringify(seal(current))) throw new Error("Candidate inputs differ; new review required");
}

export function writeContext(destination: string, inputs: ReturnType<typeof candidateInputs>, base = root) {
  const target = resolve(destination);
  if (existsSync(target)) throw new Error("Context destination already exists");
  const names = [...inputs.frontend, ...inputs.buildReferences, ...inputs.verification, ...inputs.backendCompatibility].map(row => row.path);
  const expected = [...new Map([...inputs.frontend, ...inputs.buildReferences, ...inputs.verification,
    ...inputs.backendCompatibility].map(row => [row.path, row])).values()].sort((a, b) => a.path < b.path ? -1 : 1);
  if (JSON.stringify(hashInputs(base, names)) !== JSON.stringify(expected)) throw new Error("Context source bytes differ");
  mkdirSync(target, { recursive: true });
  for (const { path } of hashInputs(base, names)) {
    const file = resolve(target, path);
    mkdirSync(dirname(file), { recursive: true });
    copyFileSync(safePath(base, path), file);
  }
  if (JSON.stringify(hashInputs(target, names)) !== JSON.stringify(expected)) throw new Error("Copied context bytes differ");
  writeFileSync(resolve(target, "candidate.json"), JSON.stringify(seal(inputs)) + "\n", { flag: "wx" });
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const [action, file] = process.argv.slice(2);
  if (!["snapshot", "verify", "context"].includes(action) || !file) throw new Error("Usage: release-inputs.ts snapshot|verify <manifest.json> | context <new-directory> <manifest.json>");
  const inputs = candidateInputs();
  if (action === "context") {
    const saved = process.argv[4];
    if (!saved) throw new Error("Context requires reviewed source manifest");
    verifyCandidate(JSON.parse(readFileSync(saved, "utf8")), inputs);
    writeContext(file, inputs);
  }
  else if (action === "snapshot") writeFileSync(file, JSON.stringify(seal(inputs)) + "\n", { flag: "wx" });
  else verifyCandidate(JSON.parse(readFileSync(file, "utf8")), inputs);
  console.log(`${action}: ${seal(inputs).candidateId}; 75 routes; no Git, hosting or credential operations`);
}
