import { renderToStaticMarkup } from "react-dom/server";
import React, { type ComponentProps } from "react";
const Link = (props: ComponentProps<"a">) => <a {...props} />;
import Markdown from "react-markdown";
import gfm from "remark-gfm";
import { codeToTokensWithThemes, type BundledLanguage } from "shiki";
import { loadCatalogue, validateBody, hashContent } from "./content";
import { groups } from "./manifest";
import { headingPlugin, calloutPlugin } from "./markdown";
import { docUrl } from "./types";
const CopyButton = () => <><button type="button" aria-label="Copy code">Copy</button><span className="copy-status" role="status" /></>;
import type { Heading } from "./types";
const Contents = ({ headings }: { headings: Heading[] }) => <nav aria-label="On this page"><p className="rail-label">On this page</p><ul>{headings.map(h => <li key={h.id} className={h.depth === 3 ? "toc-nested" : undefined}><a href={`#${h.id}`}>{h.title}</a></li>)}</ul></nav>;
import { assets } from "./assets";

export async function renderArticle(pages: ReturnType<typeof loadCatalogue>, slug: string) {
  const position = pages.findIndex(p => p.entry.slug === slug);
  const page = pages[position], entry = page.entry;
  if (hashContent(page.body) !== entry.reviewedHash) throw new Error("Unapproved article bytes");
  validateBody(page.body);
  const blocks = new Map<string, Awaited<ReturnType<typeof codeToTokensWithThemes>>>();
  for (const node of page.nodes.filter(n => n.type === "code")) blocks.set(node.value!, await codeToTokensWithThemes(node.value!, {
    lang: (node.lang ?? "text") as BundledLanguage, themes: { light: "github-light", dark: "github-dark" },
  }));
  let codeIndex = 0;
  const codeNodes = page.nodes.filter(n => n.type === "code");
  const group = groups.find(g => g.id === entry.group)!;
  const parent = pages.find(p => p.entry.slug === entry.group);
  return renderToStaticMarkup(<div className="docs-reading"><main id="docs-content" className="docs-main">
    <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/docs">Docs</Link>{slug && <><span aria-hidden="true">/</span>
      {parent && slug !== entry.group ? <Link href={docUrl(parent.entry)}>{group.title}</Link> : <span aria-current="page">{group.title}</span>}
      {slug !== entry.group && <><span aria-hidden="true">/</span><span aria-current="page">{entry.title}</span></>}</>}</nav>
    <header className={`article-heading ${!slug ? "docs-hero" : ""}`}><p className="docs-kicker">{!slug ? "THE PROJECT & THE ENGINEERING" : group.title}</p>
      <h1 id="docs-title" tabIndex={-1}>{entry.title}</h1><p className="docs-description">{entry.description}</p>
      {!slug && <div className="docs-start"><Link className="docs-primary" href="/docs/introduction/quickstart">Start practising <span aria-hidden="true">→</span></Link>
        <Link href="/docs/architecture">Explore the architecture →</Link></div>}
      <p className="revision">Reviewed {entry.reviewedOn} · Revision {entry.contentRevision} · Source base {entry.sourceCommit!.slice(0, 7)} · {entry.publication}</p>
    </header>
    <details className="inline-toc"><summary>On this page</summary><Contents headings={page.headings} /></details>
    <article className="docs-prose" aria-label={entry.title}><Markdown remarkPlugins={[gfm, headingPlugin, calloutPlugin]} components={{
      // Approved local assets use the browser's non-executable image context.
      img: ({ src, alt }) => {
        const asset = assets.find(a => a.url === src);
        // eslint-disable-next-line @next/next/no-img-element
        const picture = <img src={src} alt={alt} loading="lazy" width={asset?.width ?? 760} height={asset?.height ?? 220} />;
        return asset?.url.endsWith(".svg") ? <span className="docs-diagram" role="region" aria-label="Scrollable architecture or workflow diagram" tabIndex={0}>{picture}</span> :
          <a href={asset?.url} target="_blank" rel="noopener noreferrer" aria-label={`View full-size screenshot: ${alt}`}>{picture}</a>;
      },
      h2: ({ children, id }) => <h2 id={id}>{children}<a className="heading-anchor" href={`#${id}`} aria-label={`Link to ${page.headings.find(h => h.id === id)?.title}`}>#</a></h2>,
      h3: ({ children, id }) => <h3 id={id}>{children}<a className="heading-anchor" href={`#${id}`} aria-label={`Link to ${page.headings.find(h => h.id === id)?.title}`}>#</a></h3>,
      a: ({ href, children }) => href?.startsWith("https:") ? <a href={href} target="_blank" rel="noopener noreferrer">{children} ↗</a> : <Link href={href!}>{children}</Link>,
      table: ({ children }) => <div className="docs-table" role="region" aria-label="Technical reference table" tabIndex={0}><table><caption>Technical reference</caption>{children}</table></div>,
      th: ({ children }) => <th scope="col">{children}</th>,
      blockquote: ({ children, node }) => <aside className="docs-callout" role="note" aria-label={node?.properties["data-callout"] === "warning" ? "Warning" : "Information"}>{children}</aside>,
      pre: () => {
        const node = codeNodes[codeIndex++], code = node.value!, highlighted = blocks.get(code)!;
        return <figure className="docs-code"><figcaption><span>{node.lang ?? "text"}</span><CopyButton /></figcaption>
          <pre tabIndex={0} role="region" aria-label={`${node.lang ?? "Plain text"} code example`}><code>{highlighted.map((line, i) => <span className="code-line" key={i}>{line.map((token, j) =>
            <span key={j} style={{ color: token.variants.light.color, ...{ "--token-dark": token.variants.dark.color } }}>{token.content}</span>)}{"\n"}</span>)}</code></pre></figure>;
      },
    }}>{page.body}</Markdown></article>
    {["engineering", "resources"].includes(slug) && <section className="docs-prose" aria-label="Reviewed section directory">
      <h2>Reviewed {group.title.toLowerCase()}</h2>
      <ul>{pages.filter(p => p.entry.group === entry.group && p.entry.slug !== slug).map(p => <li key={p.entry.slug}><Link href={docUrl(p.entry)}>{p.entry.title}</Link> — {p.entry.description}</li>)}</ul>
    </section>}
    {!slug && <section className="category-directory" aria-labelledby="directory-title"><h2 id="directory-title">Explore the documentation</h2><p>Choose a reviewed guide by subject or task.</p>
      <div className="category-grid">{[...groups.map(g => ({ title: g.title, slug: g.id })), { title: "Technical contributions", slug: "engineering/contributions" }].map((g, i) => {
        const published = pages.find(p => p.entry.slug === g.slug);
        const content = <><span className="category-number">{String(i + 1).padStart(2, "0")}</span><strong>{g.title === "Introduction" ? "Getting started" : g.title}</strong><span>{published ? published.entry.description : "Planned · content review pending"}</span>{published && <b aria-hidden="true">↗</b>}</>;
        return published ? <Link href={docUrl(published.entry)} key={g.slug}>{content}</Link> : <div key={g.slug} className="category-planned">{content}</div>;
      })}</div></section>}
    <footer className="docs-article-footer"><p>{entry.claimStatus}</p><details><summary>Source and review information</summary>
      <p>{entry.reviewer}. Evidence references: {entry.evidenceRefs?.length ? entry.evidenceRefs.join(", ") : "No new live-service evidence claimed"}.</p>
      <p>Source links identify the reviewed implementation base. This documentation revision contains unreleased working-tree changes.</p>
      <p>Requirements: {entry.requirements?.join(", ")}. Symbols: {entry.symbols?.join(", ")}.</p>
      <p>Associated verification files: {entry.testRefs?.join(", ")}. Existence alone does not mean a test was executed.</p>
      <p>Limitations: {entry.limitations}</p>
      <ul>{entry.implementationRefs!.map(ref => <li key={ref}>{entry.workingTreeRefs?.includes(ref) ? <span>{ref} (unreleased working-tree source)</span> : <a href={`https://github.com/roomariz/interview-iq/blob/${entry.sourceCommit}/${ref}`} target="_blank" rel="noopener noreferrer">{ref} ↗</a>}</li>)}</ul></details>
      <nav className="docs-neighbours" aria-label="Adjacent pages">{pages[position - 1] ? <Link href={docUrl(pages[position - 1].entry)}>← Previous<span>{pages[position - 1].entry.title}</span></Link> : <span />}
        {pages[position + 1] && <Link href={docUrl(pages[position + 1].entry)}>Next →<span>{pages[position + 1].entry.title}</span></Link>}</nav></footer>
  </main><aside className="docs-toc"><Contents headings={page.headings} /></aside></div>);
}
