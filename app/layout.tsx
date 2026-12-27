import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import Network from "@/components/Network";
import { site } from "@/content/site";
export const metadata: Metadata = {
  metadataBase: new URL(site.url), title: { default: `${site.name}, cybersecurity`, template: `%s, ${site.name}` },
  description: site.description, openGraph: { type: "website", siteName: site.name, description: site.description }, icons: "/favicon.svg",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<html lang="en" suppressHydrationWarning className={`${GeistSans.variable} ${GeistMono.variable}`}><body suppressHydrationWarning className="font-sans antialiased">
    <Network />
    <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
    <header className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-6 py-5 text-sm">
      <Link href="/" className="font-mono text-accent">newt0n</Link>
      <nav aria-label="Main" className="flex flex-wrap items-center gap-4 text-muted">
        {[["About", "/#about"], ["Blog", "/blog"], ["Projects", "/projects"], ["Lab notes", "/labs"], ["Contact", "/#contact"]].map(([n, h]) => <Link key={n} href={h}>{n}</Link>)}
        <a href={site.resume} download className="rounded-md border border-line px-3 py-1 text-white">Résumé</a>
      </nav>
    </header>
    <main id="main" className="mx-auto max-w-4xl px-6">{children}</main>
  </body></html>);
}
