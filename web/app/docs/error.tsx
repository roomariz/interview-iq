"use client";
import Link from "next/link";
export default function DocsError({ reset }: { reset: () => void }) {
  return <main className="docs-missing" id="docs-content"><h1>Documentation could not load</h1><p>Please try again or return to documentation.</p>
    <button onClick={reset}>Retry</button><Link href="/docs">Documentation home</Link></main>;
}
