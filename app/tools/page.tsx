import type { Metadata } from "next";
import Link from "next/link";
import { industries } from "@/lib/tools";
import Icon from "@/components/Icon";
import AdSenseSlot from "@/components/AdSenseSlot";

export const metadata: Metadata = {
  title: "All Free AI Tools — Full List by Industry | AIHub",
  description:
    "The complete list of every free AI tool on AIHub, grouped by industry. Writing, email, planning, analysis and admin tools for 15 professions. No login, no credit card.",
  alternates: { canonical: "https://aiusagetools.com/tools" },
};

export default function ToolsPage() {
  const totalTools = industries.reduce((n, i) => n + i.tools.length, 0);

  return (
    <div className="page-bg min-h-screen">
      <nav className="navbar sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center text-white text-base font-bold">
              ✦
            </div>
            <span className="text-lg font-bold text-gray-900">
              AI<span className="gradient-text">Hub</span>
            </span>
          </Link>
          <span className="text-gray-300">/</span>
          <span className="text-sm text-gray-500">All Tools</span>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-10">
        <header className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">
            Every tool, in one list
          </h1>
          <p className="text-gray-600 max-w-2xl">
            All {totalTools} tools, grouped by the industry they were written for. Each one opens
            on its industry page, where you fill in a short form and get a draft back. Nothing is
            stored and no account is needed — so treat every draft as a starting point to edit,
            not a finished document.
          </p>
        </header>

        <nav aria-label="Jump to industry" className="flex flex-wrap gap-2 mb-8">
          {industries.map((i) => (
            <a
              key={i.id}
              href={`#${i.id}`}
              className={`text-xs font-semibold px-3 py-1.5 rounded-full ${i.bgLight} ${i.textColor} hover:opacity-80 transition-opacity`}
            >
              {i.name}
            </a>
          ))}
        </nav>

        <AdSenseSlot slotId="5678901234" format="leaderboard" label="Advertisement" className="h-[90px] w-full mb-8" />

        <div className="space-y-10">
          {industries.map((industry) => (
            <section key={industry.id} id={industry.id} className="scroll-mt-20">
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 rounded-xl ${industry.bgLight} ${industry.textColor} flex items-center justify-center flex-shrink-0`}>
                  <Icon name={industry.icon} size={20} />
                </div>
                <div className="min-w-0">
                  <h2 className="font-extrabold text-gray-900 text-lg leading-tight">
                    <Link href={`/industry/${industry.id}`} className="hover:text-indigo-700 transition-colors">
                      {industry.name}
                    </Link>
                  </h2>
                  <p className="text-xs text-gray-500">{industry.tagline}</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {industry.tools.map((tool) => (
                  <Link
                    key={tool.id}
                    href={`/industry/${industry.id}`}
                    className="card rounded-xl p-4 border border-gray-100 hover:shadow-md hover:border-indigo-200 transition-all group"
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-gray-400 group-hover:text-indigo-600 transition-colors mt-0.5 flex-shrink-0">
                        <Icon name={tool.icon} size={20} />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-bold text-sm text-gray-900 mb-0.5 group-hover:text-indigo-700 transition-colors">
                          {tool.name}
                        </h3>
                        <p className="text-xs text-gray-500 leading-snug">{tool.description}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>

      <footer className="border-t border-gray-100 mt-12">
        <div className="max-w-6xl mx-auto px-6 py-6 text-center text-xs text-gray-400">
          AIHub ·{" "}
          <Link href="/industries" className="hover:text-indigo-600">Industries</Link> ·{" "}
          <Link href="/blog" className="hover:text-indigo-600">Blog</Link> ·{" "}
          <Link href="/about" className="hover:text-indigo-600">About</Link>
        </div>
      </footer>
    </div>
  );
}
