import Link from "next/link";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

async function getStats() {
  const total = await prisma.program.count({ where: { active: true } });
  const programs = await prisma.program.findMany({
    where: { active: true },
    select: { country: true, regionFocus: true, sectorFocus: true },
  });
  const countries = new Set(programs.map((p) => p.country)).size;
  const sectors = new Set<string>();
  programs.forEach((p) => {
    try {
      JSON.parse(p.sectorFocus).forEach((s: string) => sectors.add(s));
    } catch { /* skip */ }
  });
  return { total, countries, sectors: sectors.size };
}

export default async function HomePage() {
  const stats = await getStats();

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#1B2A4A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-[#D4A843]/20 text-[#D4A843] px-3 py-1 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-[#D4A843] rounded-full animate-pulse" />
              Live Database
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
              African Venture
              <br />
              <span className="text-[#D4A843]">Ecosystem Intelligence</span>
            </h1>
            <p className="mt-6 text-lg text-gray-300 leading-relaxed">
              The definitive database of startup accelerators, incubators, venture studios,
              and grant programs across Africa. Built for founders, investors, and advisory
              firms navigating the continent&apos;s capital pathways.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/programs"
                className="bg-[#D4A843] text-[#1B2A4A] px-6 py-3 rounded-lg font-semibold hover:bg-[#D4A843]/90 transition-colors"
              >
                Explore Programs
              </Link>
              <Link
                href="/founder-guide"
                className="border border-white/30 px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
              >
                Founder Matching Guide
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: "Active Programs", value: stats.total.toString(), sub: "Accelerators, Incubators & Studios" },
            { label: "Countries Covered", value: stats.countries.toString(), sub: "Across all African regions" },
            { label: "Sectors Tracked", value: stats.sectors.toString(), sub: "From Fintech to Climate" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm"
            >
              <p className="text-3xl font-bold text-[#1B2A4A]">{stat.value}</p>
              <p className="font-medium text-gray-900 mt-1">{stat.label}</p>
              <p className="text-sm text-gray-500">{stat.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-2xl font-bold text-center text-[#1B2A4A] mb-12">
          Platform Capabilities
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Programs Database",
              desc: "Search, filter, and compare 150+ accelerators and funding programs across Africa. Filter by region, sector, stage, funding model, and tier.",
              href: "/programs",
            },
            {
              title: "Ecosystem Insights",
              desc: "Classification tiers, capital pathway maps, ecosystem gap analysis, and the top 10 most impactful accelerators by funding outcomes.",
              href: "/insights",
            },
            {
              title: "Founder Matching",
              desc: "Interactive guide that matches founders to the right programs based on their stage, sector, region, and fundraising readiness.",
              href: "/founder-guide",
            },
          ].map((feature) => (
            <Link
              key={feature.title}
              href={feature.href}
              className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md hover:border-[#D4A843]/50 transition-all group"
            >
              <h3 className="font-semibold text-lg text-[#1B2A4A] mt-4 group-hover:text-[#D4A843] transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-600 mt-2">{feature.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1B2A4A]/5 py-16">
        <div className="max-w-3xl mx-auto text-center px-4">
          <h2 className="text-2xl font-bold text-[#1B2A4A]">
            Built for Strategic Decision-Making
          </h2>
          <p className="text-gray-600 mt-4">
            This platform is designed for VC firms, founders, and advisory organizations
            seeking investor-grade data on Africa&apos;s startup support ecosystem.
            Powered by CFO Innovation Partners.
          </p>
          <Link
            href="/programs"
            className="inline-block mt-6 bg-[#1B2A4A] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#1B2A4A]/90 transition-colors"
          >
            Access the Database
          </Link>
        </div>
      </section>
    </div>
  );
}
