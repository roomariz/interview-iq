import "server-only";
import { getCatalogue } from "../../lib/docs/catalogue";
import articles from "../../.docs-generated/articles.json";
import { Reading } from "./reading";

export function Article({ slug }: { slug: string }) {
  const page = getCatalogue().find(p => p.entry.slug === slug)!;
  const rendered = (articles as Record<string, { hash: string; html: string }>)[slug];
  if (!rendered || rendered.hash !== page.entry.reviewedHash) throw new Error("Stale article projection");
  return <Reading html={rendered.html} />;
}
