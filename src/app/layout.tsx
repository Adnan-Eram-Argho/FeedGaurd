import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "FeedGuard Demo — Feed Reconciliation & Evidence System",
  description:
    "Aethermind 2026 · Agriculture Track · Round 1 · Team GreenMind — synthetic-data demo. Evidence, not accusation.",
};

const NAV = [
  { href: "/", label: "Report", bn: "রিপোর্ট" },
  { href: "/worker", label: "Worker App", bn: "ওয়ার্কার" },
  { href: "/audit", label: "Audit", bn: "অডিট" },
  { href: "/how-it-works", label: "How it works", bn: "কীভাবে কাজ করে" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/90 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2.5 sm:gap-5">
            <Link href="/" className="flex items-center gap-2 whitespace-nowrap">
              <span className="grid size-8 place-items-center rounded-lg bg-[#1a3c2a] text-sm font-black text-white">
                FG
              </span>
              <span className="text-lg font-extrabold tracking-tight text-[#1a3c2a]">
                Feed<span className="text-[#a85408]">Guard</span>
              </span>
            </Link>
            <nav className="ml-auto hidden gap-1 sm:flex">
              {NAV.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className="rounded-lg px-3 py-1.5 text-sm font-semibold text-stone-600 transition hover:bg-stone-100 hover:text-[#1a3c2a]"
                >
                  {n.label}
                </Link>
              ))}
            </nav>
            {/* mobile: report is the home badge, others collapse to compact links */}
            <nav className="ml-auto flex flex-wrap items-center gap-x-2 gap-y-1 sm:hidden">
              {NAV.slice(1).map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className="rounded-lg border border-stone-200 px-2 py-1 text-xs font-semibold text-stone-600"
                >
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="border-t border-amber-200 bg-amber-50 px-4 py-1 text-center text-[11px] font-semibold tracking-wide text-amber-800">
            SYNTHETIC DEMO DATA — Aethermind 2026 Round 1 · deterministic arithmetic, no trained model
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:py-10">{children}</main>

        <footer className="mt-10 border-t border-stone-200 bg-white">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-5 text-xs text-stone-500 sm:flex-row sm:items-center sm:justify-between">
            <span>
              FeedGuard — evidence, not accusation. · Team GreenMind · Aethermind 2026 Agriculture Track
            </span>
            <span className="font-semibold text-amber-700">All farm data on this site is synthetic.</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
