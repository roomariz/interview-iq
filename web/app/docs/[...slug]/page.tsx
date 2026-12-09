import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Article } from "../../../components/docs/article";
import { getCatalogue } from "../../../lib/docs/catalogue";
import { groups } from "../../../lib/docs/manifest";
import { indexingMetadata } from "../../../lib/indexing";
// Let unknown slugs reach notFound() so Next retains the documentation shell.
// Route lookup still uses the approved catalogue only; params never become paths.
export const dynamicParams = true;
export const dynamic = "force-static";
export function generateStaticParams() {
  return getCatalogue().filter(p => p.entry.slug).map(p => ({ slug: p.entry.slug.split("/") }));
}
type Props = { params: Promise<{ slug: string[] }> };
function entryFor(slug: string[]) { return getCatalogue().find(p => p.entry.slug === slug.join("/"))?.entry; }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = entryFor((await params).slug);
  if (!entry) return { title: "Page not found", ...indexingMetadata("/not-approved") };
  const duplicate = getCatalogue().filter(p => p.entry.title === entry.title).length > 1;
  const title = duplicate ? `${entry.title} — ${groups.find(group => group.id === entry.group)?.title}` : entry.title;
  return { ...indexingMetadata(`/docs/${entry.slug}`), title: { absolute: `${title} | InterviewIQ Docs` }, description: entry.description };
}
export default async function DocsPage({ params }: Props) {
  const entry = entryFor((await params).slug);
  if (!entry) notFound();
  return <Article slug={entry.slug} />;
}
