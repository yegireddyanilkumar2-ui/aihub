"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const LINKS = [
  ["Tools", "/tools"],
  ["Industries", "/industries"],
  ["Guides", "/blog"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

export default function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-violet-200 bg-violet-50/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" onClick={() => setOpen(false)} className="font-display text-lg font-bold tracking-tight text-ink">
          AI<span className="text-brand">UsageTools</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {LINKS.map(([label, href]) => (
            <Link key={href} href={href} className={`text-sm font-medium transition-colors hover:text-brand ${path?.startsWith(href) ? "text-brand" : "text-slate-600"}`}>
              {label}
            </Link>
          ))}
          <Link href="/tools" className="rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-2 text-sm font-semibold text-white hover:brightness-110">
            Try a tool
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="rounded-full border border-line px-4 py-1.5 text-sm font-semibold text-ink md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav className="border-t border-line bg-white px-4 py-2 md:hidden">
          {LINKS.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className="block py-3 text-base font-medium text-ink">
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
