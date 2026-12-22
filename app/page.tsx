"use client";

import Link from "next/link";
import { useState } from "react";
import { industries } from "@/lib/tools";
import Icon from "@/components/Icon";
import SocialIcon, { SOCIALS } from "@/components/SocialIcon";

const QUICK_CATS = [
  { icon: "PenTool", label: "Writing", id: "content-creators" },
  { icon: "Hospital", label: "Healthcare", id: "healthcare" },
  { icon: "Wallet", label: "Finance", id: "finance" },
  { icon: "Scale", label: "Legal", id: "legal" },
  { icon: "Home", label: "Real Estate", id: "real-estate" },
  { icon: "Megaphone", label: "Marketing", id: "marketing" },
  { icon: "BookOpen", label: "Education", id: "education" },
  { icon: "ShoppingCart", label: "E-Commerce", id: "ecommerce" },
];

const FEATURED = ["real-estate", "marketing", "healthcare", "legal", "finance", "hr-recruitment", "education", "ecommerce"];

const BLOG_POSTS = [
  { slug: "ai-tools-for-real-estate-agents", title: "AI Tools for Real Estate Agents", desc: "Close more deals with AI-powered listings, emails & market analysis.", icon: "Home", cat: "Real Estate", catColor: "bg-blue-100 text-blue-700" },
  { slug: "free-ai-tools-for-restaurants", title: "Free AI Tools for Restaurants", desc: "Menus, social posts, staff schedules — automate it all for free.", icon: "UtensilsCrossed", cat: "Restaurant", catColor: "bg-amber-100 text-amber-700" },
  { slug: "ai-marketing-tools-small-business", title: "AI Marketing for Small Business", desc: "Compete with big brands using free AI marketing tools.", icon: "Megaphone", cat: "Marketing", catColor: "bg-pink-100 text-pink-700" },
  { slug: "ai-tools-for-hr-teams", title: "How HR Teams Save 10 Hours a Week", desc: "From job descriptions to onboarding — AI handles the paperwork.", icon: "Users", cat: "HR", catColor: "bg-teal-100 text-teal-700" },
];

export default function HomePage() {
  const [search, setSearch] = useState("");
  const featured = industries.filter(i => FEATURED.includes(i.id));
  const all = industries.filter(i => !FEATURED.includes(i.id));
  const searchResults = search.trim()
    ? industries.filter(i =>
        i.name.toLowerCase().includes(search.toLowerCase()) ||
        i.tagline.toLowerCase().includes(search.toLowerCase()) ||
        i.tools.some(t => t.name.toLowerCase().includes(search.toLowerCase()))
      )
    : null;

  return (
    <div className="min-h-screen bg-[#f8f9fc]">

      {/* ── Navbar ── */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-blue-500 flex items-center justify-center text-white text-sm font-bold shadow">
              ✦
            </div>
            <span className="text-base font-bold text-gray-900 tracking-tight">
              AI<span className="text-indigo-600">UsageTools</span>
            </span>
          </Link>

          {/* Links */}
          <div className="hidden md:flex items-center gap-1">
            {["Home", "Tools", "Industries", "Blog", "About", "Contact"].map((item, i) => {
              const hrefs: Record<string, string> = { Home: "/", Tools: "/tools", Industries: "/industries", Blog: "/blog", About: "/about", Contact: "/contact" };
              return (
                <Link key={item} href={hrefs[item] ?? "/"} className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${i === 0 ? "text-indigo-600 bg-indigo-50" : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"}`}>
                  {item}
                </Link>
              );
            })}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-3 shrink-0">
            <button className="hidden sm:flex w-8 h-8 items-center justify-center text-gray-500 hover:text-gray-700 rounded-md hover:bg-gray-100 transition-colors">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            </button>
            <Link href="/tools" className="px-4 py-1.5 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-colors shadow-sm">
              Try Free
            </Link>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 flex flex-col lg:flex-row items-center gap-10">
          {/* Left */}
          <div className="flex-1 max-w-xl">
            <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full mb-5">
              ✦ Discover &bull; Use &bull; Create
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight tracking-tight mb-4">
              Find the right <span className="text-indigo-600">AI tool</span><br />for every task
            </h1>
            <p className="text-gray-500 text-base mb-8 leading-relaxed">
              Purpose-built AI tools for real estate, healthcare, marketing, legal, and 11 more industries. 140+ tools, no login, forever free.
            </p>

            {/* Search */}
            <div className="relative mb-5">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
              </div>
              <input
                type="text"
                placeholder="Search AI tools, industries, or use cases..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-10 pr-28 py-3.5 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm shadow-sm focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
              />
              <button
                type="button"
                onClick={() => document.getElementById("search-results")?.scrollIntoView({ behavior: "smooth", block: "start" })}
                className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Search
              </button>
            </div>

            {/* Popular */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-gray-400 font-medium">Popular:</span>
              {["Real Estate", "Marketing", "Healthcare", "Legal", "Finance"].map(t => (
                <button key={t} onClick={() => setSearch(t)} className="text-xs px-3 py-1 rounded-full border border-gray-200 text-gray-600 hover:border-indigo-400 hover:text-indigo-600 bg-white transition-colors">
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Right illustration */}
          <div className="flex-shrink-0 w-64 lg:w-80">
            <div className="relative bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl p-8 border border-indigo-100 shadow-lg">
              <div className="text-center mb-4">
                <div className="mb-2 flex justify-center text-indigo-600"><Icon name="Bot" size={48} strokeWidth={1.5} /></div>
                <div className="text-sm font-bold text-gray-800">Better Tools</div>
                <div className="text-xs text-gray-500">Bigger Possibilities</div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: "PenLine", color: "bg-violet-100" },
                  { icon: "Image", color: "bg-pink-100" },
                  { icon: "Clapperboard", color: "bg-orange-100" },
                  { icon: "Laptop", color: "bg-blue-100" },
                  { icon: "Zap", color: "bg-yellow-100" },
                  { icon: "Search", color: "bg-green-100" },
                ].map((it, i) => (
                  <div key={i} className={`${it.color} rounded-xl w-full aspect-square flex items-center justify-center text-gray-700`}><Icon name={it.icon} size={24} /></div>
                ))}
              </div>
              <div className="absolute -top-3 -right-3 bg-indigo-600 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow">
                AI makes it easier!
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Search Results ── */}
      {searchResults && (
        <div id="search-results" className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <p className="text-sm font-semibold text-gray-600 mb-4">{searchResults.length} result{searchResults.length !== 1 ? "s" : ""} for &ldquo;{search}&rdquo;</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {searchResults.map(i => (
              <IndustryCard key={i.id} industry={i} />
            ))}
          </div>
        </div>
      )}

      {!searchResults && (
        <>
          {/* ── Quick Category Icons ── */}
          <div className="bg-white border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
              <div className="flex gap-6 overflow-x-auto scrollbar-hide justify-center flex-wrap">
                {QUICK_CATS.map(cat => (
                  <Link key={cat.id} href={`/industry/${cat.id}`} className="flex flex-col items-center gap-2 group cursor-pointer min-w-[64px]">
                    <div className="w-14 h-14 rounded-2xl bg-indigo-50 group-hover:bg-indigo-100 text-indigo-600 flex items-center justify-center transition-colors border border-indigo-100">
                      <Icon name={cat.icon} size={24} />
                    </div>
                    <span className="text-xs font-semibold text-gray-600 group-hover:text-indigo-600 transition-colors whitespace-nowrap">{cat.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* ── Featured Industry Tools ── */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-extrabold text-gray-900">Featured AI Tools</h2>
                <p className="text-sm text-gray-500 mt-0.5">Handpicked industries you&apos;ll love. Explore our top tools.</p>
              </div>
              <Link href="/tools" className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors flex items-center gap-1">
                View all tools <span>→</span>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {featured.map(industry => (
                <IndustryCard key={industry.id} industry={industry} />
              ))}
            </div>
          </section>

          {/* ── Browse by Industry ── */}
          <section className="bg-white border-y border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-extrabold text-gray-900">Browse by Industry</h2>
                  <p className="text-sm text-gray-500 mt-0.5">Find tools based on your industry and explore new possibilities.</p>
                </div>
                <Link href="/industries" className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors flex items-center gap-1">
                  View all industries <span>→</span>
                </Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-4">
                {industries.map(industry => (
                  <Link key={industry.id} href={`/industry/${industry.id}`} className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 bg-white hover:border-indigo-200 hover:bg-indigo-50 transition-all group shadow-sm">
                    <div className={`w-10 h-10 rounded-xl ${industry.bgLight} ${industry.textColor} flex items-center justify-center flex-shrink-0`}>
                      <Icon name={industry.icon} size={20} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-gray-800 group-hover:text-indigo-700 transition-colors truncate">{industry.name}</div>
                      <div className="text-xs text-gray-400">{industry.tools.length}+ tools</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* ── Curated Collections banner ── */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
            <div className="rounded-2xl bg-gradient-to-br from-indigo-900 to-blue-900 overflow-hidden">
              <div className="flex flex-col lg:flex-row items-center gap-6 p-8">
                <div className="flex-1">
                  <span className="inline-block bg-indigo-700 text-indigo-200 text-xs font-bold px-3 py-1 rounded-full mb-4">Curated Collections</span>
                  <h2 className="text-2xl font-extrabold text-white mb-3">Explore AI tool<br />collections</h2>
                  <p className="text-indigo-200 text-sm mb-6">Discover the best tools for specific use cases, workflows and industries.</p>
                  <Link href="/blog" className="inline-flex items-center gap-2 bg-white text-indigo-700 font-bold text-sm px-5 py-2.5 rounded-xl hover:bg-indigo-50 transition-colors">
                    Explore Blog →
                  </Link>
                </div>
                <div className="flex gap-4 flex-shrink-0">
                  {[
                    { icon: "Home", label: "Tools for Real Estate", count: "10 tools" },
                    { icon: "Wallet", label: "Best AI for Finance", count: "10 tools" },
                    { icon: "Scale", label: "Top Legal Assistants", count: "10 tools" },
                  ].map((col, i) => (
                    <div key={i} className="bg-white/10 backdrop-blur rounded-xl p-4 w-36 text-center hover:bg-white/20 transition-colors cursor-pointer">
                      <div className="mb-2 flex justify-center text-white"><Icon name={col.icon} size={32} /></div>
                      <div className="text-white text-xs font-semibold mb-1">{col.label}</div>
                      <div className="text-indigo-300 text-xs">{col.count}</div>
                      <div className="mt-2 text-indigo-300 text-xs">→</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ── Latest Blog + Newsletter ── */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-10">
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Blog */}
              <div className="flex-1">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h2 className="text-xl font-extrabold text-gray-900">Latest Added Guides</h2>
                    <p className="text-sm text-gray-500 mt-0.5">Check out our newest tips and industry guides.</p>
                  </div>
                  <Link href="/blog" className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1">
                    View all →
                  </Link>
                </div>
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  {BLOG_POSTS.map((post, i) => (
                    <Link key={post.slug} href={`/blog/${post.slug}`} className={`flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition-colors group ${i < BLOG_POSTS.length - 1 ? "border-b border-gray-100" : ""}`}>
                      <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0"><Icon name={post.icon} size={20} /></div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${post.catColor}`}>{post.cat}</span>
                        </div>
                        <div className="text-sm font-semibold text-gray-800 group-hover:text-indigo-700 transition-colors truncate">{post.title}</div>
                      </div>
                      <span className="text-gray-300 group-hover:text-indigo-400 transition-colors text-sm">→</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Newsletter */}
              <div className="lg:w-80 flex-shrink-0">
                <div className="bg-indigo-900 rounded-2xl p-6 text-center h-full flex flex-col justify-between min-h-[260px]">
                  <div>
                    <span className="inline-block bg-indigo-700 text-indigo-200 text-xs font-bold px-3 py-1 rounded-full mb-4">Stay Updated</span>
                    <div className="mb-3 text-indigo-300"><Icon name="Mail" size={36} strokeWidth={1.5} /></div>
                    <h3 className="text-white font-extrabold text-lg mb-2">Get the best AI tools, straight to your inbox</h3>
                    <p className="text-indigo-300 text-xs mb-5">Join our newsletter and never miss the latest tools, updates and guides.</p>
                  </div>
                  <div className="space-y-2">
                    <input type="email" placeholder="Enter your email address" className="w-full px-4 py-2.5 rounded-xl bg-indigo-800 border border-indigo-700 text-white text-sm placeholder-indigo-400 focus:outline-none focus:border-indigo-400" />
                    <button className="w-full py-2.5 bg-white text-indigo-700 font-bold text-sm rounded-xl hover:bg-indigo-50 transition-colors">
                      Subscribe →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ── Stats ── */}
          <section className="bg-white border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                {[
                  { value: "140+", label: "AI Tools", icon: "Bot" },
                  { value: "15", label: "Industries", icon: "Building2" },
                  { value: "$0", label: "Cost Forever", icon: "Heart" },
                  { value: "100%", label: "Free to Use", icon: "Unlock" },
                ].map(stat => (
                  <div key={stat.label} className="flex flex-col items-center gap-2">
                    <span className="text-indigo-500"><Icon name={stat.icon} size={28} /></span>
                    <div className="text-2xl font-extrabold text-indigo-600">{stat.value}</div>
                    <div className="text-gray-500 text-xs font-semibold">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* ── Footer ── */}
      <footer className="bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-10">
            {/* Brand */}
            <div className="col-span-2 sm:col-span-1">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-600 to-blue-500 flex items-center justify-center text-white text-xs font-bold">✦</div>
                <span className="font-bold text-gray-900 text-sm">AIUsageTools</span>
              </div>
              <p className="text-gray-400 text-xs leading-relaxed mb-4">Your trusted source for AI tools across every industry. Free forever.</p>
              <div className="flex gap-2">
                {SOCIALS.map((s) => (
                  <div key={s} className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 cursor-pointer hover:bg-indigo-100 hover:text-indigo-600 transition-colors">
                    <SocialIcon name={s} size={14} />
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold text-gray-800 text-xs uppercase tracking-widest mb-3">Quick Links</h4>
              <ul className="space-y-2">
                {[["Home", "/"], ["All Tools", "/tools"], ["Industries", "/industries"], ["Blog", "/blog"], ["About", "/about"], ["Contact", "/contact"]].map(([label, href]) => (
                  <li key={label}><Link href={href} className="text-gray-500 text-xs hover:text-indigo-600 transition-colors">{label}</Link></li>
                ))}
              </ul>
            </div>

            {/* Industries */}
            <div>
              <h4 className="font-bold text-gray-800 text-xs uppercase tracking-widest mb-3">Industries</h4>
              <ul className="space-y-2">
                {[["Real Estate", "real-estate"], ["Healthcare", "healthcare"], ["Legal", "legal"], ["Finance", "finance"], ["Marketing", "marketing"], ["Education", "education"]].map(([label, id]) => (
                  <li key={label}><Link href={`/industry/${id}`} className="text-gray-500 text-xs hover:text-indigo-600 transition-colors">{label}</Link></li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-bold text-gray-800 text-xs uppercase tracking-widest mb-3">Resources</h4>
              <ul className="space-y-2">
                {[["About Us", "/about"], ["Blog", "/blog"], ["Privacy Policy", "/privacy"], ["Terms of Use", "/terms"]].map(([label, href]) => (
                  <li key={label}><Link href={href} className="text-gray-500 text-xs hover:text-indigo-600 transition-colors">{label}</Link></li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-gray-400 text-xs">&copy; 2026 AIUsageTools. All rights reserved.</p>
            <div className="flex gap-4">
              {[["Privacy", "/privacy"], ["Terms", "/terms"]].map(([label, href]) => (
                <Link key={label} href={href} className="text-gray-400 text-xs hover:text-indigo-600 transition-colors">{label}</Link>
              ))}
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}

function IndustryCard({ industry }: { industry: typeof industries[0] }) {
  return (
    <Link href={`/industry/${industry.id}`} className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all overflow-hidden flex flex-col">
      {/* Color bar */}
      <div className={`h-1.5 bg-gradient-to-r ${industry.gradient}`} />
      <div className="p-5 flex flex-col gap-3 flex-1">
        {/* Icon + count */}
        <div className="flex items-start justify-between">
          <div className={`w-12 h-12 rounded-xl ${industry.bgLight} ${industry.textColor} flex items-center justify-center`}>
            <Icon name={industry.icon} size={24} />
          </div>
          <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${industry.bgLight} ${industry.textColor}`}>
            {industry.tools.length} tools
          </span>
        </div>

        {/* Name + tagline */}
        <div>
          <h3 className="text-sm font-bold text-gray-900 group-hover:text-indigo-700 transition-colors mb-1">{industry.name}</h3>
          <p className="text-gray-400 text-xs leading-relaxed line-clamp-2">{industry.tagline}</p>
        </div>

        {/* Tool pills */}
        <div className="flex flex-wrap gap-1 mt-auto">
          {industry.tools.slice(0, 2).map(t => (
            <span key={t.id} className={`text-[10px] px-2 py-0.5 rounded-full ${industry.bgLight} ${industry.textColor} font-medium`}>
              {t.name}
            </span>
          ))}
        </div>

        {/* CTA */}
        <div className={`text-xs font-semibold ${industry.textColor} flex items-center gap-1 group-hover:gap-2 transition-all`}>
          Explore tools <span>→</span>
        </div>
      </div>
    </Link>
  );
}
