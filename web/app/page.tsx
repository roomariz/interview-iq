import { InterviewApp } from "../components/interview-app";
import { indexingMetadata } from "../lib/indexing";
export const metadata = indexingMetadata("/");
export default function Page() { return <InterviewApp />; }
