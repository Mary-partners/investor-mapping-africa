import Link from "next/link";

const STAGES = [
  {
    num: 1, title: "IDEA / VALIDATION", range: "$0 - $20K", timeline: "0-6 months", color: "bg-emerald-50 border-emerald-200", badge: "badge-green",
    goal: "Validate problem, build MVP, find early users",
    exit: "MVP live, 50-100 users, problem validated, team of 2-3",
    programs: [
      { name: "Tony Elumelu Foundation", funding: "$5K grant", note: "Lowest barrier; 54 countries" },
      { name: "Google for Startups: Africa", funding: "Equity-free + $350K cloud", note: "Best non-dilutive option" },
      { name: "CcHub Pre-incubation", funding: "Equity-free", note: "Nigeria's deepest network" },
      { name: "kLab Rwanda", funding: "Grants", note: "Government support; EAC market" },
      { name: "Founder Institute", funding: "No cash; 3.5% equity", note: "Structured validation framework" },
      { name: "Lagos Innovates / Ghana Tech Lab", funding: "Grants", note: "Government backing" },
    ],
  },
  {
    num: 2, title: "PRE-SEED / ACCELERATION", range: "$20K - $150K", timeline: "6-18 months", color: "bg-blue-50 border-blue-200", badge: "badge-blue",
    goal: "Achieve product-market fit, grow initial revenue, build metrics for seed",
    exit: "$5K-$50K MRR, 1,000+ active users, clear unit economics, seed-ready pitch",
    programs: [
      { name: "Antler Kenya/Lagos", funding: "$100K-$150K equity", note: "Co-founder matching available" },
      { name: "Catalyst Fund", funding: "$100K-$500K grant", note: "Non-dilutive! Financial inclusion" },
      { name: "MEST EdTech Fellowship", funding: "$60K equity-free", note: "Mastercard backed; EdTech only" },
      { name: "Labs by ARM", funding: "$50K equity", note: "Fintech-specific; Nigeria" },
      { name: "Ventures Platform", funding: "$25K-$100K equity", note: "Strong follow-on track record" },
      { name: "Safaricom Spark", funding: "Equity-free", note: "M-PESA access; Kenya" },
      { name: "Flat6Labs Cairo/Tunis", funding: "$15K-$40K equity", note: "MENA bridge" },
      { name: "Startupbootcamp AfriTech", funding: "$17K + $450K services", note: "Corporate mentors; Demo Day" },
    ],
  },
  {
    num: 3, title: "SEED ROUND", range: "$150K - $1M", timeline: "12-30 months", color: "bg-amber-50 border-amber-200", badge: "badge-gold",
    goal: "Scale revenue, expand team, prove business model, prepare for Series A",
    exit: "$50K-$200K MRR, strong retention, 10+ person team, Series A metrics",
    programs: [
      { name: "Y Combinator", funding: "$500K (7% equity)", note: "Ultimate brand signal" },
      { name: "Accelerate Africa", funding: "$250K-$500K equity", note: "YC-equivalent for Africa" },
      { name: "Katapult Africa", funding: "$150K-$500K equity", note: "Climate/AgriTech focus" },
      { name: "Techstars Lagos", funding: "$120K (6% equity)", note: "Global brand signal; mentors" },
      { name: "Founders Factory Africa", funding: "$50K-$100K equity", note: "Standard Bank distribution" },
      { name: "Adaverse", funding: "Up to $500K", note: "Web3/DeFi only" },
      { name: "Future Africa", funding: "$25K-$250K equity", note: "Angel syndicate; operators" },
      { name: "LoftyInc Capital", funding: "$10K-$100K equity", note: "Active pre-seed; Paystack backer" },
    ],
  },
  {
    num: 4, title: "SERIES A & GROWTH", range: "$1M - $10M+", timeline: "24-48 months", color: "bg-purple-50 border-purple-200", badge: "badge-purple",
    goal: "Achieve regional scale, operational excellence, path to profitability",
    exit: "Regional presence, $500K+ MRR, path to profitability, board governance",
    programs: [
      { name: "Partech Africa", funding: "$500K-$5M equity", note: "Top pan-African VC; European bridge" },
      { name: "TLcom Capital", funding: "$500K-$10M equity", note: "Deep operational support" },
      { name: "Flourish Ventures", funding: "$250K-$5M equity", note: "Financial health fintech" },
      { name: "Novastar Ventures", funding: "$100K-$1M equity", note: "Impact VC; patient capital" },
      { name: "Grindstone (Knife Capital)", funding: "Structured support", note: "12-month Series A prep" },
      { name: "Endeavor SA/Nigeria", funding: "Network (no cash)", note: "Global CEO mentor network" },
      { name: "IFC Startup Catalyst", funding: "Varies", note: "$225M fund for early-stage" },
      { name: "Accion Venture Lab", funding: "$250K-$2M equity", note: "Financial inclusion specialist" },
    ],
  },
];

export default function CapitalPathwayPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold text-[#0f172a]">Capital Pathway Map</h1>
      <p className="text-gray-500 mt-2 mb-10">How a startup moves through Africa&apos;s funding ecosystem: Idea &rarr; Accelerator &rarr; Seed &rarr; VC &rarr; Growth Capital</p>

      <div className="space-y-8">
        {STAGES.map((stage, idx) => (
          <div key={stage.num}>
            {/* Stage card */}
            <div className={`rounded-2xl border-2 ${stage.color} p-6 sm:p-8`}>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-[#1B2A4A] text-white flex items-center justify-center font-bold text-lg">{stage.num}</span>
                  <div>
                    <h2 className="text-lg font-bold text-[#0f172a]">{stage.title}</h2>
                    <p className="text-sm text-gray-500">{stage.timeline}</p>
                  </div>
                </div>
                <span className={`badge ${stage.badge} text-sm px-3 py-1 sm:ml-auto`}>{stage.range}</span>
              </div>

              <p className="text-sm text-gray-600 mb-4"><strong>Goal:</strong> {stage.goal}</p>

              <div className="table-wrap">
                <table className="data-table">
                  <thead><tr><th>Program</th><th>Funding</th><th>Note</th></tr></thead>
                  <tbody>
                    {stage.programs.map((p) => (
                      <tr key={p.name}>
                        <td className="font-medium text-[#0f172a] whitespace-nowrap">{p.name}</td>
                        <td className="whitespace-nowrap"><span className="badge badge-green">{p.funding}</span></td>
                        <td className="text-xs text-gray-500">{p.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-4 p-3 bg-white/60 rounded-lg border border-gray-200">
                <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Exit Criteria to Next Stage</p>
                <p className="text-sm text-[#0f172a]">{stage.exit}</p>
              </div>
            </div>

            {/* Arrow connector */}
            {idx < STAGES.length - 1 && (
              <div className="flex justify-center py-2">
                <svg className="w-6 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 32">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v20m-6-6l6 6 6-6" />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* CFO Partners cross-stage */}
      <div className="mt-10 bg-[#1B2A4A] rounded-2xl p-8 text-white">
        <p className="text-xs font-semibold text-[#D4A843] uppercase tracking-wider mb-2">Cross-Stage Advisory Support</p>
        <h3 className="text-xl font-bold mb-4">CFO Innovation Partners</h3>
        <p className="text-gray-300 text-sm mb-6">Unlike accelerators which operate at a single stage, CFO Innovation Partners provides continuous advisory support across the entire capital pathway.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { stage: "Stage 1: Idea", service: "Financial model development, unit economics design, market sizing" },
            { stage: "Stage 2: Pre-seed", service: "Pitch deck financials, accelerator application support, grant budgeting" },
            { stage: "Stage 3: Seed", service: "Due diligence readiness, data room, investor mapping, term sheet support" },
            { stage: "Stage 4: Growth", service: "Fractional CFO, board reporting, financial governance, growth modeling" },
          ].map((s) => (
            <div key={s.stage} className="bg-white/10 rounded-xl p-4">
              <p className="text-[#D4A843] text-xs font-semibold mb-1">{s.stage}</p>
              <p className="text-sm text-gray-300">{s.service}</p>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <Link href="/fundraising-support" className="bg-[#D4A843] text-[#0f172a] px-5 py-2.5 rounded-lg font-semibold text-sm">
            Get Advisory Support
          </Link>
        </div>
      </div>
    </div>
  );
}
