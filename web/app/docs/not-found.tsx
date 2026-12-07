import Link from "next/link";
export default function DocsNotFound() {
  return <main className="docs-missing" id="docs-content"><p className="docs-kicker">DOCUMENTATION · 404</p><h1>Documentation page not found</h1>
    <p>This route is unavailable or has not been published.</p><Link href="/docs">Return to documentation →</Link></main>;
}
