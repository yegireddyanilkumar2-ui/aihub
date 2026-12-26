"use client";

import Link from "next/link";
import { useState } from "react";
import { industries } from "@/lib/tools";
import Icon from "@/components/Icon";
import { cardColor } from "@/lib/palette";

const ALL_TOOLS = industries.flatMap((industry) => industry.tools.map((tool) => ({ industry, tool })));
const TOOL_COUNT = ALL_TOOLS.length;

const POPULAR = ["real-estate", "marketing", "hr-recruitment", "restaurant", "education", "ecommerce"].flatMap((id) => {
  const industry = industries.find((i) => i.id === id);
  return industry ? [{ industry, tool: industry.tools[0] }] : [];
});

const GUIDES = [
  { slug: "getting-started-with-free-ai-tools", title: "A beginner's guide to free AI tools", tag: "Start here" },
  { slug: "ai-tools-for-real-estate-agents", title: "10 ways AI helps real estate agents close more deals", tag: "Real Estate" },
  { slug: "ai-marketing-tools-small-business", title: "Free AI marketing tools for small businesses", tag: "Marketing" },
];

const toolHref = (industryId: string, toolId: string) => `/industry/${industryId}?tool=${toolId}`;

export default function HomePage() {
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const results = query
    ? ALL_TOOLS.filter(({ industry, tool }) =>
        `${tool.name} ${tool.description} ${industry.name}`.toLowerCase().includes(query)
      )
    : [];

  return (
    <main className="bg-gradient-to-b from-violet-100 via-pink-50 to-amber-50">
      <section className="bg-gradient-to-br from-violet-100 via-pink-50 to-amber-100">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 sm:px-6 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div>
            <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl">
              Your work writing, done in <span className="text-violet-700">under a minute</span>.
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-700">
              {TOOL_COUNT} free tools for listings, emails, job posts, lesson plans and more. No sign-up.
            </p>

            <input
              type="search"
              aria-label="Search tools"
              placeholder="What do you need to write?"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="mt-8 w-full max-w-lg !rounded-full !border-violet-200 px-6 py-4 text-base shadow-lg shadow-violet-900/10"
            />

            {query && (
              <ul className="mt-3 max-h-80 max-w-lg overflow-y-auto rounded-2xl border border-line bg-white">
                {results.map(({ industry, tool }) => (
                  <li key={`${industry.id}-${tool.id}`} className="border-b border-line last:border-0">
                    <Link href={toolHref(industry.id, tool.id)} className="flex justify-between gap-3 px-5 py-3 text-sm hover:bg-canvas">
                      <span className="font-semibold text-ink">{tool.name}</span>
                      <span className="shrink-0 text-slate-500">{industry.name}</span>
                    </Link>
                  </li>
                ))}
                {results.length === 0 && <li className="px-5 py-3 text-sm text-slate-500">No tool matches that. Try &ldquo;email&rdquo; or &ldquo;plan&rdquo;.</li>}
              </ul>
            )}
          </div>

          <figure className="rounded-3xl bg-ink p-5 shadow-2xl shadow-slate-900/20 sm:p-7">
            <figcaption className="text-sm font-medium text-slate-400">Example: Listing Description Writer</figcaption>
            <div className="mt-4 flex flex-wrap gap-2">
              {["House", "3 bed, 2 bath", "Renovated kitchen", "Mountain views"].map((chip) => (
                <span key={chip} className="rounded-full border border-white/15 px-3 py-1 text-xs text-slate-200">{chip}</span>
              ))}
            </div>
            <p className="mt-4 rounded-2xl bg-white p-5 text-sm leading-relaxed text-ink">
              Morning light and mountain views greet you in this three-bedroom home. The renovated kitchen opens to the
              living space, so dinner and conversation happen in the same room&hellip;
            </p>
            {POPULAR[0] && (
              <Link href={toolHref(POPULAR[0].industry.id, POPULAR[0].tool.id)} className="mt-4 block rounded-full bg-gradient-to-r from-yellow-300 to-orange-400 py-3 text-center text-sm font-bold text-ink hover:brightness-105">
                Write yours free
              </Link>
            )}
          </figure>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">Start with one of these</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {POPULAR.map(({ industry, tool }, index) => (
            <Link key={industry.id} href={toolHref(industry.id, tool.id)} className={`flex gap-4 rounded-2xl bg-gradient-to-br ${cardColor(index)} p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-2xl`}>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white">
                <Icon name={tool.icon} size={20} />
              </span>
              <span>
                <span className="block font-semibold text-ink">{tool.name}</span>
                <span className="mt-1 block text-sm leading-relaxed text-slate-600">{tool.description}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">Pick your line of work</h2>
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
            {industries.map((industry, index) => (
              <Link key={industry.id} href={`/industry/${industry.id}`} className={`rounded-2xl bg-gradient-to-br ${cardColor(index)} p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-xl`}>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white">
                  <Icon name={industry.icon} size={20} />
                </span>
                <span className="mt-3 block text-sm font-semibold text-ink">{industry.name}</span>
                <span className="block text-xs font-semibold">{industry.tools.length} tools</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">Guides</h2>
          <Link href="/blog" className="text-sm font-semibold text-brand hover:underline">All guides</Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {GUIDES.map((guide) => (
            <Link key={guide.slug} href={`/blog/${guide.slug}`} className="rounded-2xl border border-line bg-white p-6 transition hover:border-brand">
              <span className="text-xs font-semibold text-brand">{guide.tag}</span>
              <span className="mt-2 block font-display text-lg font-semibold leading-snug text-ink">{guide.title}</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
