const SERVICES = [
  { title: "Investor Mapping & Matching", desc: "We identify the right investors for your stage, sector, and geography — from angel networks to DFIs, VCs to corporate ventures. No more spray-and-pray.", stage: "Pre-seed to Growth" },
  { title: "Accelerator & Grant Application Support", desc: "Strategic guidance on which accelerators, fellowships, and grant programs to target. Application review, pitch coaching, and positioning.", stage: "Idea to Seed" },
  { title: "Capital Pathway Design", desc: "A customized roadmap showing exactly how to move from your current stage to your next raise — which programs to join, which investors to approach.", stage: "All Stages" },
  { title: "Fundraising Strategy & Execution", desc: "End-to-end fundraising support: timing your raise, building your target list, crafting your narrative, managing the process, and closing.", stage: "Seed to Growth" },
  { title: "Financial Modeling & Investor-Ready Financials", desc: "Institutional-grade financial models, projections, and unit economics that stand up to investor due diligence.", stage: "Pre-seed to Growth" },
  { title: "Data Room & Due Diligence Preparation", desc: "Comprehensive data room setup, document preparation, and due diligence readiness so you close faster once investors say yes.", stage: "Seed to Growth" },
  { title: "Pitch Deck Financial Review", desc: "Expert review of your pitch deck's financial slides — the area where founders most often lose investor confidence.", stage: "Pre-seed to Series A" },
  { title: "Fractional CFO Services", desc: "Ongoing CFO support without the full-time cost. Board reporting, cash flow management, financial governance, and strategic finance.", stage: "Seed to Growth" },
  { title: "Market Entry & Expansion Strategy", desc: "Strategic planning for entering new African markets or expanding regionally. Market sizing, competitive analysis, go-to-market frameworks.", stage: "Seed to Growth" },
  { title: "Ecosystem Navigation & Introductions", desc: "Warm introductions to investors, accelerator managers, and ecosystem players across Africa. We open doors that cold emails cannot.", stage: "All Stages" },
];

const WHY = [
  { title: "Deep Ecosystem Knowledge", desc: "We built this database. We know every investor, accelerator, and grant program operating in Africa." },
  { title: "Pan-African + Global Reach", desc: "We work across all 54 African countries and connect founders to global investors, DFIs, and strategic partners." },
  { title: "Stage-Agnostic Support", desc: "Whether you are pre-revenue or raising Series A, we tailor our support to exactly where you are." },
  { title: "Sector-Agnostic Expertise", desc: "Fintech, climate, health, agriculture, SaaS, deep tech — we have supported founders across every major sector." },
  { title: "No Equity Taken", desc: "We are an advisory firm, not an investor. Our interests are 100% aligned with yours — we succeed when you succeed." },
];

export default function FundraisingSupportPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-[#1B2A4A] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[#D4A843] text-sm font-semibold uppercase tracking-wider mb-3">CFO Innovation Partners</p>
            <h1 className="text-3xl sm:text-4xl font-bold leading-tight">Need Fundraising Support?</h1>
            <p className="text-gray-300 mt-4 text-lg leading-relaxed">
              Navigating Africa&apos;s funding ecosystem is complex. With 400+ investors, accelerators, and grant programs, knowing where to go — and how to get in — is half the battle.
            </p>
            <a
              href="mailto:partner@cfopartners.fund"
              className="inline-block mt-6 bg-[#D4A843] text-[#0f172a] px-6 py-3 rounded-lg font-semibold hover:bg-[#e0b84e] transition-colors"
            >
              Contact Us — partner@cfopartners.fund
            </a>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-bold text-[#0f172a] mb-2">What We Offer</h2>
        <p className="text-gray-500 text-sm mb-8">Full-spectrum advisory support across the capital journey.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SERVICES.map((s) => (
            <div key={s.title} className="card">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-semibold text-[#0f172a] text-sm">{s.title}</h3>
                <span className="badge badge-blue shrink-0">{s.stage}</span>
              </div>
              <p className="text-xs text-gray-500 mt-2 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#0f172a] mb-8">Why Founders Choose CFO Innovation Partners</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {WHY.map((w) => (
              <div key={w.title} className="bg-white rounded-xl border border-gray-200 p-5">
                <h3 className="font-semibold text-sm text-[#0f172a] mb-1">{w.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-2xl font-bold text-[#0f172a]">Ready to Talk?</h2>
        <p className="text-gray-500 mt-3 max-w-lg mx-auto">
          Tell us about your startup, where you are in your fundraising journey, and what support you need. We&apos;ll respond within 48 hours with a tailored recommendation.
        </p>
        <a
          href="mailto:partner@cfopartners.fund"
          className="inline-block mt-6 bg-[#1B2A4A] text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-[#243556] transition-colors"
        >
          partner@cfopartners.fund
        </a>
        <p className="text-xs text-gray-400 mt-3">Pan-African + Global &bull; Sector-Agnostic &bull; All Stages &bull; No Equity Taken</p>
      </section>
    </div>
  );
}
