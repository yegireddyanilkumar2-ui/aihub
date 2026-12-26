import Link from "next/link";

const COLUMNS = [
  { title: "Explore", links: [["All tools", "/tools"], ["Industries", "/industries"], ["Guides", "/blog"]] },
  { title: "Popular", links: [["Real Estate", "/industry/real-estate"], ["Marketing", "/industry/marketing"], ["Healthcare", "/industry/healthcare"]] },
  { title: "Company", links: [["About", "/about"], ["Contact", "/contact"], ["Privacy Policy", "/privacy"], ["Terms of Use", "/terms"]] },
];

export default function SiteFooter() {
  return (
    <footer className="mt-auto bg-ink text-slate-300">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 py-12 sm:grid-cols-4 sm:px-6">
        <div className="col-span-2 sm:col-span-1">
          <p className="font-display text-lg font-bold text-white">AIUsageTools</p>
          <p className="mt-2 text-sm text-slate-400">Free writing and admin tools for working professionals.</p>
        </div>
        {COLUMNS.map((column) => (
          <div key={column.title}>
            <p className="mb-3 text-sm font-semibold text-white">{column.title}</p>
            <ul className="space-y-2">
              {column.links.map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-slate-400 transition-colors hover:text-white">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="border-t border-white/10 py-5 text-center text-xs text-slate-500">&copy; 2026 AIUsageTools. All rights reserved.</p>
    </footer>
  );
}
