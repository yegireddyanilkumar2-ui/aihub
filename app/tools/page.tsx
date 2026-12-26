import type { Metadata } from "next";
import Link from "next/link";
import { industries } from "@/lib/tools";
import Icon from "@/components/Icon";
import { cardColor } from "@/lib/palette";
import AdSenseSlot from "@/components/AdSenseSlot";

export const metadata: Metadata = {
  title: "All Free AI Tools — Full List by Industry | AIUsageTools",
  description:
    "The complete list of every free AI tool on AIUsageTools, grouped by industry. Writing, email, planning, analysis and admin tools for 15 professions. No login, no credit card.",
  alternates: { canonical: "https://aiusagetools.com/tools" },
};

export default function ToolsPage() {
  const totalTools = industries.reduce((n, i) => n + i.tools.length, 0);

  return (
    <div className="page-bg min-h-screen">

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
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${industry.gradient} text-white flex items-center justify-center flex-shrink-0`}>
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
                {industry.tools.map((tool, index) => (
                  <Link
                    key={tool.id}
                    href={`/industry/${industry.id}?tool=${tool.id}`}
                    className={`bg-gradient-to-br ${cardColor(index)} rounded-xl p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-white">
                        <Icon name={tool.icon} size={20} />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-bold text-sm mb-0.5 text-ink">
                          {tool.name}
                        </h3>
                        <p className="text-xs text-slate-600 leading-snug">{tool.description}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>

    </div>
  );
}
