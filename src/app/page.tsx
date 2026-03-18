import Link from "next/link";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

async function getStats() {
  const total = await prisma.program.count({ where: { active: true } });
  const programs = await prisma.program.findMany({
    where: { active: true },
    select: { country: true, sectorFocus: true, tier: true, name: true, operatingOrganization: true, fundingAmount: true, regionFocus: true },
  });
  const countries = new Set(programs.map((p) => p.country)).size;
  const sectors = new Set<string>();
  programs.forEach((p) => {
    try { JSON.parse(p.sectorFocus).forEach((s: string) => sectors.add(s)); } catch { /* skip */ }
  });
  const tier1 = programs.filter((p) => p.tier === "Tier 1");
  return { total, countries, sectors: sectors.size, tier1: tier1.slice(0, 6), programs };
}

const SECTIONS = [
  { href: "/programs", icon: "M4 6h16M4 10h16M4 14h16M4 18h16", title: "Programs Database", desc: "Search and filter 496+ accelerators, incubators, venture studios, and grant programs across Africa." },
  { href: "/classification", icon: "M3 4h18v4H3zM3 10h18v4H3zM3 16h18v4H3z", title: "Classification Framework", desc: "Tier 1 capital-heavy, Tier 2 grant-based, Tier 3 ecosystem builders. Know where each program sits." },
  { href: "/founder-guide", icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z", title: "Founder Matching Guide", desc: "Pre-revenue, revenue but not ready, or raising seed? Find the exact programs for your stage." },
  { href: "/capital-pathway", icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6", title: "Capital Pathway Map", desc: "From idea ($0) to Series A ($10M+). See the exact journey through Africa's funding stages." },
  { href: "/insights", icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6m14 0v-10a2 2 0 00-2-2h-2a2 2 0 00-2 2v10", title: "Insights & Analysis", desc: "Top 10 accelerators by outcomes, ecosystem gaps, new program opportunities, key statistics." },
  { href: "/funding-calls", icon: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9", title: "Open Funding Calls", desc: "Currently accepting applications. Deadlines, eligibility, amounts — updated March 2026." },
];

const SECTORS = ["Fintech", "Climate", "AgriTech", "HealthTech", "EdTech", "SaaS", "Energy", "AI / ML"];

export default async function HomePage() {
  const stats = await getStats();

  return (
    <div>
      {/* Hero */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-semibold mb-5">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              LIVE — {stats.total} Programs Tracked
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0f172a] leading-[1.1] tracking-tight">
              Africa&apos;s Startup Ecosystem<br />
              <span className="text-[#D4A843]">Intelligence Platform</span>
            </h1>
            <p className="mt-5 text-lg text-gray-500 leading-relaxed max-w-2xl">
              The definitive database of accelerators, incubators, venture studios, grant programs, and investors across 54 African countries. Built for founders, VCs, and advisory firms.
            </p>
          </div>

          {/* Search */}
          <div className="mt-8 max-w-2xl">
            <form action="/programs" method="get" className="flex gap-2">
              <div className="flex-1 relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  name="q"
                  placeholder="Search programs, investors, sectors..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A843]/40 focus:border-[#D4A843] bg-gray-50"
                />
              </div>
              <button type="submit" className="bg-[#1B2A4A] text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-[#243556] transition-colors">
                Search
              </button>
            </form>

            {/* Sector chips */}
            <div className="mt-4 flex flex-wrap gap-2">
              {SECTORS.map((s) => (
                <Link
                  key={s}
                  href={`/programs?sector=${encodeURIComponent(s)}`}
                  className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium hover:bg-[#D4A843]/10 hover:text-[#92400e] transition-colors"
                >
                  {s}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-[#1B2A4A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            {[
              { value: stats.total.toString(), label: "Active Programs" },
              { value: `${stats.countries}+`, label: "Countries" },
              { value: `${stats.sectors}+`, label: "Sectors" },
              { value: "20+", label: "Open Calls" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-2xl sm:text-3xl font-bold text-white">{s.value}</p>
                <p className="text-xs text-gray-400 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-bold text-[#0f172a] mb-2">Explore the Ecosystem</h2>
        <p className="text-gray-500 text-sm mb-8">Navigate every layer of Africa&apos;s startup funding landscape.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SECTIONS.map((s) => (
            <Link key={s.href} href={s.href} className="card group flex gap-4 items-start">
              <div className="w-10 h-10 rounded-lg bg-[#1B2A4A]/5 flex items-center justify-center shrink-0 group-hover:bg-[#D4A843]/10 transition-colors">
                <svg className="w-5 h-5 text-[#1B2A4A] group-hover:text-[#D4A843] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={s.icon} />
                </svg>
              </div>
              <div className="min-w-0">
                <h3 className="font-semibold text-[#0f172a] group-hover:text-[#D4A843] transition-colors text-sm">{s.title}</h3>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">{s.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Tier 1 Programs */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-[#0f172a]">Tier 1 Programs</h2>
              <p className="text-gray-500 text-sm mt-1">Capital-heavy accelerators with the highest funding outcomes.</p>
            </div>
            <Link href="/classification" className="text-sm font-medium text-[#D4A843] hover:underline hidden sm:block">View all tiers &rarr;</Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {stats.tier1.map((p) => (
              <div key={p.name} className="bg-white rounded-xl border border-gray-200 p-5 hover:border-[#D4A843] hover:shadow-sm transition-all">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-semibold text-sm text-[#0f172a] truncate">{p.name}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">{p.operatingOrganization || "Independent"}</p>
                  </div>
                  <span className="badge badge-gold shrink-0">Tier 1</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <span className="badge badge-gray">{p.regionFocus}</span>
                  {p.fundingAmount && <span className="badge badge-green">{p.fundingAmount.slice(0, 30)}</span>}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 sm:hidden">
            <Link href="/classification" className="text-sm font-medium text-[#D4A843]">View all tiers &rarr;</Link>
          </div>
        </div>
      </section>

      {/* News / Ecosystem Pulse */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-bold text-[#0f172a] mb-2">Ecosystem Pulse</h2>
        <p className="text-gray-500 text-sm mb-8">Latest from Africa&apos;s startup and investor ecosystem.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { title: "African startups raised $3.9B in 2025 across 506 deals", source: "Industry Reports", tag: "Funding" },
            { title: "Nigeria and Egypt dominate early 2026 funding rounds", source: "The Condia", tag: "Deals" },
            { title: "Debt financing now represents 40%+ of African tech capital", source: "Launch Base Africa", tag: "Trends" },
            { title: "IFC launches $225M Africa Startup Catalyst fund", source: "IFC", tag: "DFI" },
            { title: "Google for Startups Africa: 153 alumni raised $300M+", source: "Google", tag: "Accelerator" },
            { title: "Women founders receive less than 3% of African VC funding", source: "Industry Reports", tag: "Gap" },
          ].map((n, i) => (
            <div key={i} className="card">
              <span className="badge badge-blue mb-2">{n.tag}</span>
              <h3 className="font-semibold text-sm text-[#0f172a] leading-snug">{n.title}</h3>
              <p className="text-xs text-gray-400 mt-2">{n.source}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA: Fundraising Support */}
      <section className="bg-[#1B2A4A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold text-white">Need Fundraising Support?</h2>
              <p className="text-gray-300 text-sm mt-2 max-w-lg">
                CFO Innovation Partners provides investor mapping, financial modeling, pitch deck review, fractional CFO services, and end-to-end fundraising strategy for African startups at every stage.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link href="/fundraising-support" className="bg-[#D4A843] text-[#0f172a] px-6 py-3 rounded-lg font-semibold text-sm hover:bg-[#e0b84e] transition-colors text-center">
                Explore Our Services
              </Link>
              <a href="mailto:partner@cfopartners.fund" className="border border-white/30 text-white px-6 py-3 rounded-lg font-semibold text-sm hover:bg-white/10 transition-colors text-center">
                partner@cfopartners.fund
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="bg-gray-50 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-2">
          <p>Data covers East, West, Southern, North Africa + Pan-African &amp; Global programs</p>
          <p className="font-medium text-[#1B2A4A]">Powered by CFO Innovation Partners</p>
        </div>
      </section>
    </div>
  );
}
