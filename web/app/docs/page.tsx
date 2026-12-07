import type { Metadata } from "next";
import { Article } from "../../components/docs/article";
import { indexingMetadata } from "../../lib/indexing";
export const dynamic = "force-static";
export const metadata: Metadata = { ...indexingMetadata("/docs"), title: { absolute: "Documentation | InterviewIQ Docs" }, description: "InterviewIQ purpose, practice workflow and engineering documentation." };
export default function DocsHome() { return <Article slug="" />; }
