import Markdown from "react-markdown";
import gfm from "remark-gfm";
import type { DocNode, Heading } from "./types";
import { nodeText, headingBase } from "./types";

export function headingPlugin() {
  return (tree: DocNode) => {
    const seen = new Map<string, number>();
    const visit = (node: DocNode) => {
      if (node.type === "heading") {
        const base = headingBase(nodeText(node));
        const count = seen.get(base) ?? 0; seen.set(base, count + 1);
        node.data = { hProperties: { id: `${base}${count ? `-${count}` : ""}` } };
      }
      node.children?.forEach(visit);
    };
    visit(tree);
  };
}
export function calloutPlugin() {
  return (tree: DocNode) => {
    const visit = (node: DocNode) => {
      const paragraph = node.children?.[0], text = paragraph?.children?.[0];
      if (node.type === "blockquote" && text?.type === "text" && /^\[!(NOTE|WARNING)\]/.test(text.value ?? "")) {
        const warning = text.value!.startsWith("[!WARNING]");
        text.value = text.value!.replace(/^\[!(NOTE|WARNING)\]\s*/, "");
        paragraph!.children!.unshift({ type: "strong", children: [{ type: "text", value: warning ? "Warning: " : "Note: " }] });
        node.data = { hProperties: { "data-callout": warning ? "warning" : "note" } };
      }
      node.children?.forEach(visit);
    };
    visit(tree);
  };
}
export function parseMarkdown(body: string) {
  let tree: DocNode = { type: "root", children: [] };
  Markdown({ children: body, remarkPlugins: [gfm, headingPlugin, calloutPlugin, () => (root: DocNode) => { tree = root; }] });
  const nodes: DocNode[] = [];
  const visit = (node: DocNode) => { nodes.push(node); node.children?.forEach(visit); };
  visit(tree);
  const headings: Heading[] = nodes.filter(n => n.type === "heading").map(n => ({
    id: n.data!.hProperties!.id!, title: nodeText(n), depth: n.depth!,
  }));
  return { nodes, headings, text: nodeText(tree).replace(/\s+/g, " ").trim() };
}
