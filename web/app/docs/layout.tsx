import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "../../components/docs/navigation";
import { Search } from "../../components/docs/search";
import { Theme } from "../../components/docs/theme";
import "./docs.css";
export const metadata: Metadata = {
  title: { template: "%s | InterviewIQ Docs", default: "InterviewIQ Docs" },
};
export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return <div className="docs-root" data-theme="system"><a className="docs-skip" href="#docs-content">Skip to content</a><a className="docs-skip" href="#docs-navigation">Skip to navigation</a>
    <header className="docs-header"><Link className="docs-brand" href="/docs"><span aria-hidden="true">iq</span>Interview<span>IQ</span></Link>
      <Link className="docs-header-label" href="/docs">Documentation</Link><nav aria-label="Documentation header"><Link href="/docs/api">API reference</Link>
        <a href="https://github.com/roomariz/interview-iq" target="_blank" rel="noopener noreferrer">Source ↗</a></nav>
      <Search /><Theme /><Link className="docs-launch" href="/">Launch InterviewIQ ↗</Link></header>
    <div className="docs-frame"><Navigation />{children}</div>
    <noscript><style>{"@media(max-width:899px){.docs-sidebar{display:block;position:static;height:auto;border:0}.menu-trigger{display:none!important}}"}</style></noscript>
    <footer className="docs-site-footer">InterviewIQ Documentation · Applied AI, explained through its implementation.</footer></div>;
}
