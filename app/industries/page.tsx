import type { Metadata } from "next";
import Link from "next/link";
import { industries } from "@/lib/tools";
import Icon from "@/components/Icon";
import AdSenseSlot from "@/components/AdSenseSlot";

export const metadata: Metadata = {
  title: "All Industries — Free AI Tools by Profession | AIUsageTools",
  description:
    "Browse free AI tools for all 15 industries: real estate, healthcare, legal, finance, marketing, education, restaurants, e-commerce, HR, construction and more. No login required.",
  alternates: { canonical: "https://aiusagetools.com/industries" },
};

export default function IndustriesPage() {
  const totalTools = industries.reduce((n, i) => n + i.tools.length, 0);

  return (
    <div className="page-bg min-h-screen">

      <main className="max-w-6xl mx-auto px-6 py-10">
        <header className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">
            Browse by industry
          </h1>
          <p className="text-gray-600 max-w-2xl">
            {totalTools} free AI tools across {industries.length} industries. Every tool runs in
            the browser, needs no account, and is free to use. Pick the trade closest to your
            work — the tools are written for the jobs that actually come up in it.
          </p>
        </header>

        <AdSenseSlot slotId="5678901234" format="leaderboard" label="Advertisement" className="h-[90px] w-full mb-8" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {industries.map((industry) => (
            <Link
              key={industry.id}
              href={`/industry/${industry.id}`}
              className="card rounded-2xl p-5 border border-gray-100 hover:shadow-lg hover:border-indigo-200 transition-all group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`w-12 h-12 rounded-xl ${industry.bgLight} ${industry.textColor} flex items-center justify-center`}>
                  <Icon name={industry.icon} size={24} />
                </div>
                <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${industry.bgLight} ${industry.textColor}`}>
                  {industry.tools.length} tools
                </span>
              </div>
              <h2 className="font-bold text-gray-900 mb-1 group-hover:text-indigo-700 transition-colors">
                {industry.name}
              </h2>
              <p className="text-sm text-gray-500 mb-3">{industry.tagline}</p>
              <div className="flex flex-wrap gap-1.5">
                {industry.tools.slice(0, 3).map((t) => (
                  <span key={t.id} className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
                    {t.name}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </main>

    </div>
  );
}
