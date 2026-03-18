import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

async function getInsightsData() {
  const programs = await prisma.program.findMany({
    where: { active: true },
  });

  // Tier breakdown
  const tiers: Record<string, typeof programs> = { "Tier 1": [], "Tier 2": [], "Tier 3": [] };
  programs.forEach((p) => {
    if (p.tier && tiers[p.tier]) tiers[p.tier].push(p);
  });

  // Region breakdown
  const regions: Record<string, number> = {};
  programs.forEach((p) => {
    regions[p.regionFocus] = (regions[p.regionFocus] || 0) + 1;
  });

  // Sector coverage
  const sectors: Record<string, number> = {};
  programs.forEach((p) => {
    try {
      JSON.parse(p.sectorFocus).forEach((s: string) => {
        sectors[s] = (sectors[s] || 0) + 1;
      });
    } catch { /* skip */ }
  });

  // Top 10 by tier + follow-on potential
  const top10 = programs
    .filter((p) => p.tier === "Tier 1")
    .sort((a, b) => {
      const order = { High: 3, Medium: 2, Low: 1 };
      return (order[b.followOnPotential as keyof typeof order] || 0) -
        (order[a.followOnPotential as keyof typeof order] || 0);
    })
    .slice(0, 10);

  return { programs, tiers, regions, sectors, top10 };
}

export default async function InsightsPage() {
  const { tiers, regions, sectors, top10, programs } = await getInsightsData();

  // Find underserved regions and sectors
  const sortedRegions = Object.entries(regions).sort((a, b) => a[1] - b[1]);
  const sortedSectors = Object.entries(sectors).sort((a, b) => a[1] - b[1]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#1B2A4A]">Ecosystem Insights</h1>
        <p className="text-gray-600 mt-2">
          Classification framework, capital pathways, and gap analysis for Africa&apos;s
          startup support ecosystem.
        </p>
      </div>

      {/* Classification Tiers */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-[#1B2A4A] mb-6">
          Classification Framework
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <TierCard
            tier="Tier 1"
            subtitle="Capital-Heavy Accelerators"
            description="High funding ($50K+), strong investor networks, proven track record of funded alumni. These are the gold standard for startups seeking significant capital."
            count={tiers["Tier 1"].length}
            programs={tiers["Tier 1"].slice(0, 5)}
            color="amber"
          />
          <TierCard
            tier="Tier 2"
            subtitle="Grant-Based / Donor-Backed"
            description="Non-dilutive funding, DFI/donor backed, strong for early-stage and impact-focused startups. Lower equity risk, good for validation."
            count={tiers["Tier 2"].length}
            programs={tiers["Tier 2"].slice(0, 5)}
            color="blue"
          />
          <TierCard
            tier="Tier 3"
            subtitle="Ecosystem Builders"
            description="Low or no capital, but high network value. Best for founders seeking mentorship, community, and market access over direct funding."
            count={tiers["Tier 3"].length}
            programs={tiers["Tier 3"].slice(0, 5)}
            color="gray"
          />
        </div>
      </section>

      {/* Capital Pathway Map */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-[#1B2A4A] mb-6">
          Capital Pathway Map
        </h2>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <p className="text-sm text-gray-600 mb-6">
            How a typical African startup moves through the funding ecosystem:
          </p>
          <div className="flex flex-col md:flex-row items-stretch gap-4">
            {[
              {
                stage: "Idea Stage",
                programs: "Incubators, Fellowships",
                funding: "$0 - $10K",
                examples: "Innovation hubs, University programs, Hackathons",
                color: "bg-gray-50 border-gray-200",
              },
              {
                stage: "Pre-seed",
                programs: "Grant Programs, Tier 3 Accelerators",
                funding: "$10K - $50K",
                examples: "Tony Elumelu Foundation, DFI grants, Local incubators",
                color: "bg-blue-50 border-blue-200",
              },
              {
                stage: "Seed",
                programs: "Tier 1 & 2 Accelerators",
                funding: "$50K - $500K",
                examples: "Y Combinator, Techstars, Flat6Labs, MEST",
                color: "bg-amber-50 border-amber-200",
              },
              {
                stage: "Post-Accelerator",
                programs: "Angel Networks, Seed VCs",
                funding: "$500K - $2M",
                examples: "Launch Africa, Ventures Platform, Kepple Africa",
                color: "bg-green-50 border-green-200",
              },
              {
                stage: "Growth / Series A+",
                programs: "Growth VCs, DFIs",
                funding: "$2M+",
                examples: "TLcom, Partech, IFC, Novastar",
                color: "bg-purple-50 border-purple-200",
              },
            ].map((step, i) => (
              <div key={step.stage} className="flex-1 flex flex-col">
                <div className={`${step.color} border rounded-lg p-4 flex-1`}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-6 h-6 bg-[#1B2A4A] text-white rounded-full flex items-center justify-center text-xs font-bold">
                      {i + 1}
                    </span>
                    <h3 className="font-semibold text-sm text-[#1B2A4A]">{step.stage}</h3>
                  </div>
                  <p className="text-xs text-gray-600 font-medium">{step.programs}</p>
                  <p className="text-xs text-[#D4A843] font-semibold mt-1">{step.funding}</p>
                  <p className="text-xs text-gray-500 mt-2">{step.examples}</p>
                </div>
                {i < 4 && (
                  <div className="hidden md:flex justify-center py-1">
                    <span className="text-gray-300 text-lg">&rarr;</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top 10 */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-[#1B2A4A] mb-6">
          Top 10 Most Valuable Accelerators
        </h2>
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-left text-gray-500">
                <th className="px-4 py-3 font-medium">#</th>
                <th className="px-4 py-3 font-medium">Program</th>
                <th className="px-4 py-3 font-medium">Country</th>
                <th className="px-4 py-3 font-medium">Funding</th>
                <th className="px-4 py-3 font-medium">Follow-on</th>
                <th className="px-4 py-3 font-medium">Insight</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {top10.map((p, i) => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-bold text-[#D4A843]">{i + 1}</td>
                  <td className="px-4 py-3 font-medium text-[#1B2A4A]">{p.name}</td>
                  <td className="px-4 py-3 text-gray-600">{p.country}</td>
                  <td className="px-4 py-3">{p.fundingAmount || "—"}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      p.followOnPotential === "High"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}>
                      {p.followOnPotential}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-500 max-w-xs truncate">
                    {p.strategicNotes || "—"}
                  </td>
                </tr>
              ))}
              {top10.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-gray-400">
                    No Tier 1 programs available yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Ecosystem Gaps */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-[#1B2A4A] mb-6">
          Ecosystem Gaps & Opportunities
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="font-semibold text-[#1B2A4A] mb-4">
              Regional Coverage ({programs.length} programs)
            </h3>
            <div className="space-y-3">
              {sortedRegions.map(([region, count]) => (
                <div key={region}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-700">{region}</span>
                    <span className="font-medium">{count}</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#1B2A4A] rounded-full"
                      style={{ width: `${(count / programs.length) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-4 italic">
              Underserved regions represent opportunities for new program launches.
            </p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="font-semibold text-[#1B2A4A] mb-4">
              Sector Coverage
            </h3>
            <div className="space-y-3">
              {sortedSectors.slice(0, 10).map(([sector, count]) => (
                <div key={sector}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-700">{sector}</span>
                    <span className="font-medium">{count}</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#D4A843] rounded-full"
                      style={{ width: `${(count / programs.length) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-4 italic">
              Sectors with fewer programs may represent whitespace for new accelerators.
            </p>
          </div>
        </div>
      </section>

      {/* Key Insights */}
      <section>
        <h2 className="text-xl font-bold text-[#1B2A4A] mb-6">
          Strategic Observations
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              title: "West & East Africa dominate program density",
              detail: "Nigeria, Kenya, South Africa, and Egypt host 60%+ of all programs. Francophone and Lusophone Africa remain significantly underserved.",
            },
            {
              title: "Fintech oversaturation, climate underfunded",
              detail: "While fintech accelerators are abundant, climate, agritech, and healthtech programs are scarce relative to the opportunity size.",
            },
            {
              title: "Grant-to-equity pipeline gap",
              detail: "Many founders receive grant funding but lack a clear path to equity-based acceleration. The Tier 2 to Tier 1 transition is the biggest drop-off.",
            },
            {
              title: "Virtual programs expanding access",
              detail: "Post-COVID, many programs shifted to hybrid/virtual, democratizing access for founders outside major hubs like Lagos, Nairobi, and Cape Town.",
            },
          ].map((insight) => (
            <div
              key={insight.title}
              className="bg-white rounded-lg border border-gray-200 p-5"
            >
              <h3 className="font-semibold text-[#1B2A4A] text-sm">{insight.title}</h3>
              <p className="text-sm text-gray-600 mt-2">{insight.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function TierCard({
  tier,
  subtitle,
  description,
  count,
  programs,
  color,
}: {
  tier: string;
  subtitle: string;
  description: string;
  count: number;
  programs: { id: string; name: string; country: string }[];
  color: string;
}) {
  const colorMap: Record<string, string> = {
    amber: "border-amber-200 bg-amber-50",
    blue: "border-blue-200 bg-blue-50",
    gray: "border-gray-200 bg-gray-50",
  };

  return (
    <div className={`rounded-lg border-2 p-6 ${colorMap[color]}`}>
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-[#1B2A4A]">{tier}</h3>
        <span className="text-2xl font-bold text-[#1B2A4A]">{count}</span>
      </div>
      <p className="text-sm font-medium text-gray-700 mb-2">{subtitle}</p>
      <p className="text-xs text-gray-600 mb-4">{description}</p>
      {programs.length > 0 && (
        <div>
          <p className="text-xs font-medium text-gray-500 mb-2">Examples:</p>
          <ul className="space-y-1">
            {programs.map((p) => (
              <li key={p.id} className="text-xs text-gray-700">
                {p.name} <span className="text-gray-400">({p.country})</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
