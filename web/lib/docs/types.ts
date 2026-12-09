export type DocEntry = {
  id: string; slug: string; group: string; order: number; title: string; description: string;
  audiences: string[]; publication: "planned" | "draft" | "approved";
  sourcePath?: string; reviewedHash?: string; reviewer?: string; reviewedOn?: string;
  contentRevision?: string; sourceCommit?: string; implementationRefs?: string[];
  claimStatus?: string; evidenceRefs?: string[];
  symbols?: string[]; testRefs?: string[]; requirements?: string[]; limitations?: string;
  workingTreeRefs?: string[];
};
export type Heading = { id: string; title: string; depth: number };
export type DocNode = {
  type: string; value?: string; depth?: number; url?: string; alt?: string; lang?: string;
  identifier?: string; children?: DocNode[]; data?: { hProperties?: { id?: string; "data-callout"?: string } };
};
export const docUrl = (entry: Pick<DocEntry, "slug">) => `/docs${entry.slug ? `/${entry.slug}` : ""}`;
export const nodeText = (node: DocNode): string => node.value ?? node.children?.map(nodeText).join(" ") ?? "";
export const headingBase = (title: string) => title.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s+/g, "-") || "section";
export const normalise = (value: string) => value.normalize("NFKC").toLowerCase().replace(/\s+/g, " ").trim();
