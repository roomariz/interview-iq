import type { Metadata } from "next";
import "./globals.css";
import { isProduction } from "../lib/indexing";
export const metadata: Metadata = { title: "InterviewIQ", description: "Personalised interview practice demonstration",
  robots: isProduction() ? undefined : { index: false, follow: false } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-GB"><body>{children}</body></html>;
}
