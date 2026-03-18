import Link from "next/link";

const TOP10 = [
  { rank: 1, name: "Y Combinator (African cohorts)", funding: "$2B+", alumni: "Paystack ($200M acq), Flutterwave ($3B)", metric: "Highest exit value per cohort", verdict: "Gold standard but reduced Africa focus" },
  { rank: 2, name: "AUC Venture Lab (V-Lab)", funding: "$356M+", alumni: "Swvl (Nasdaq IPO/unicorn), Klickit", metric: "Africa's first Nasdaq unicorn from accelerator", verdict: "Egypt's premier; deep tech + fintech" },
  { rank: 3, name: "Google for Startups: Africa", funding: "$300M+", alumni: "153 startups across 17 countries", metric: "Highest alumni count; equity-free", verdict: "Best ROI for founders (no dilution)" },
  { rank: 4, name: "CcHub (Co-Creation Hub)", funding: "$200M+", alumni: "LifeBank, BudgIT, Autochek", metric: "10,000+ innovator network", verdict: "Nigeria's ecosystem anchor" },
  { rank: 5, name: "MEST (Meltwater Foundation)", funding: "$100M+", alumni: "Meqasa, Kudobuzz, Cowtribe", metric: "Education-to-investment pipeline", verdict: "Best for first-time founders" },
  { rank: 6, name: "Techstars Lagos (ARM Labs)", funding: "$80M+", alumni: "Multiple fintech exits in pipeline", metric: "10,000+ global Techstars mentors", verdict: "Strongest global network from Lagos" },
  { rank: 7, name: "Flat6Labs (Cairo + Tunis)", funding: "$50M+", alumni: "100+ Tunis startups; $15M+ follow-on", metric: "Best MENA/Gulf capital bridge", verdict: "Premier North African accelerator" },
  { rank: 8, name: "Ventures Platform", funding: "$50M+", alumni: "Shuttlers, Helium Health, Termii", metric: "Highest follow-on rate (Nigeria)", verdict: "Best for Nigeria-focused founders" },
  { rank: 9, name: "Grindstone (Knife Capital)", funding: "$40M+", alumni: "Multiple SA tech exits", metric: "Only VC-run 12-month program", verdict: "Best Series A prep in Southern Africa" },
  { rank: 10, name: "Founders Factory Africa", funding: "$30M+", alumni: "Standard Bank distribution partners", metric: "Pan-African via Standard Bank", verdict: "Best for corporate distribution" },
];

const GAPS = [
  { title: "Series A Bridge Gap", priority: "Critical", desc: "Few programs prepare startups for Series A ($1M-$5M). Africa loses 60-70% of promising startups here.", who: "VCs, DFIs, corporate accelerators" },
  { title: "Francophone Africa Coverage", priority: "Critical", desc: "Minimal coverage outside Senegal and Cameroon. 200M+ population underserved across 16 countries.", who: "DFIs, French govt (AFD/Proparco)" },
  { title: "HealthTech Accelerators", priority: "High", desc: "Only Villgro Kenya focuses on health. No dedicated healthtech accelerator for West/North Africa. $259B market by 2030.", who: "Pharma companies, WHO, DFIs" },
  { title: "Women-Focused at Scale", priority: "High", desc: "Women receive <3% of African VC. No program matches Catalyst Fund's scale specifically for women founders.", who: "Foundations, DFIs, corporates" },
  { title: "Deep Tech / Hardware", priority: "Medium", desc: "Almost no accelerators support hardware, biotech, or deep tech outside AUC V-Lab (Egypt).", who: "Universities, DFIs, UNIDO" },
  { title: "Rural & Non-Hub Regions", priority: "High", desc: "98% of accelerators in Lagos, Nairobi, Cape Town, Cairo, or Accra. Rest of continent excluded.", who: "Governments, telcos, virtual programs" },
  { title: "Post-Acceleration Support", priority: "Medium", desc: "Most programs end after 3-6 months. No structured alumni support for ongoing challenges.", who: "Accelerators, ecosystem builders" },
  { title: "Climate Tech at Growth", priority: "High", desc: "Early-stage climate programs exist but no growth-stage bridge to Series A+ climate finance.", who: "Climate funds, DFIs, carbon credit buyers" },
];

const OPPORTUNITIES = [
  { title: "Francophone Africa Accelerator", market: "16 countries, 200M+ pop", model: "Virtual-first; hubs in Dakar, Abidjan, Douala", cost: "$2M-$5M", impact: "Very High" },
  { title: "Series A Readiness Program", market: "Post-seed startups ($500K-$2M)", model: "12-month: CFO-in-residence, governance, metrics", cost: "$3M-$5M", impact: "High" },
  { title: "Pan-African HealthTech Accelerator", market: "HealthTech across Africa", model: "Hybrid; pharma sponsors; hospital partnerships", cost: "$5M-$10M", impact: "Very High" },
  { title: "Women-Led Startup Fund", market: "Women founders across Africa", model: "Grant + equity hybrid; 50/50 gender-lens", cost: "$3M-$5M", impact: "High" },
  { title: "Secondary Cities Virtual Accelerator", market: "Outside Lagos/Nairobi/CT/Cairo/Accra", model: "Fully virtual; mobile-first curriculum", cost: "$1M-$2M", impact: "Very High" },
  { title: "Climate-to-Growth Bridge", market: "Climate post-seed, pre-Series A", model: "12-month; carbon credits, DFI debt", cost: "$5M-$10M", impact: "High" },
  { title: "Africa SaaS Accelerator", market: "B2B SaaS across Africa", model: "Enterprise sales, pricing, multi-market", cost: "$2M-$3M", impact: "Medium-High" },
  { title: "Diaspora Founder Program", market: "African diaspora returning to build", model: "3-month immersion + capital + team", cost: "$1M-$2M", impact: "Medium" },
];

const STATS = [
  { value: "382+", label: "Active Accelerators/Incubators" },
  { value: "3,630+", label: "Startups Supported" },
  { value: "$3.9B", label: "African VC Funding (2025)" },
  { value: "$2.2B", label: "African VC Funding (2024)" },
  { value: "$1.1B", label: "Climate Tech Funding (2025)" },
  { value: "<3%", label: "Women's Share of VC" },
  { value: "153", label: "Google for Startups Alumni" },
  { value: "18,000+", label: "TEF Entrepreneurs Funded" },
  { value: "$225M", label: "IFC Startup Catalyst Fund" },
  { value: "73", label: "Nigeria Accelerators" },
  { value: "44", label: "Kenya Accelerators" },
  { value: "53", label: "South Africa Accelerators" },
];

export default function InsightsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold text-[#0f172a]">Ecosystem Insights & Analysis</h1>
      <p className="text-gray-500 mt-2 mb-10">Data-driven intelligence on Africa&apos;s startup support ecosystem.</p>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-14">
        {STATS.map((s) => (
          <div key={s.label} className="bg-gray-50 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-[#1B2A4A]">{s.value}</p>
            <p className="text-xs text-gray-500 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Top 10 */}
      <h2 className="text-xl font-bold text-[#0f172a] mb-4">Top 10 Most Valuable Accelerators by Funding Outcomes</h2>
      <div className="table-wrap mb-14">
        <table className="data-table">
          <thead><tr><th>#</th><th>Program</th><th>Alumni Funding</th><th>Notable Alumni / Exits</th><th>Key Metric</th><th>Verdict</th></tr></thead>
          <tbody>
            {TOP10.map((p) => (
              <tr key={p.rank}>
                <td className="font-bold text-[#D4A843]">{p.rank}</td>
                <td className="font-medium text-[#0f172a] whitespace-nowrap">{p.name}</td>
                <td className="whitespace-nowrap font-semibold">{p.funding}</td>
                <td className="text-xs max-w-xs">{p.alumni}</td>
                <td className="text-xs max-w-xs">{p.metric}</td>
                <td className="text-xs max-w-xs font-medium">{p.verdict}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Gaps */}
      <h2 className="text-xl font-bold text-[#0f172a] mb-4">Gaps in the African Accelerator Ecosystem</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-14">
        {GAPS.map((g) => (
          <div key={g.title} className="card">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="font-semibold text-sm text-[#0f172a]">{g.title}</h3>
              <span className={`badge shrink-0 ${g.priority === "Critical" ? "badge-red" : g.priority === "High" ? "badge-gold" : "badge-blue"}`}>{g.priority}</span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">{g.desc}</p>
            <p className="text-xs text-gray-400 mt-2"><span className="font-medium">Should address:</span> {g.who}</p>
          </div>
        ))}
      </div>

      {/* Opportunities */}
      <h2 className="text-xl font-bold text-[#0f172a] mb-4">Opportunities for Building New Programs</h2>
      <div className="table-wrap mb-14">
        <table className="data-table">
          <thead><tr><th>Opportunity</th><th>Target Market</th><th>Suggested Model</th><th>Est. Cost</th><th>Impact</th></tr></thead>
          <tbody>
            {OPPORTUNITIES.map((o) => (
              <tr key={o.title}>
                <td className="font-medium text-[#0f172a] whitespace-nowrap">{o.title}</td>
                <td className="text-xs max-w-xs">{o.market}</td>
                <td className="text-xs max-w-xs">{o.model}</td>
                <td className="whitespace-nowrap">{o.cost}</td>
                <td><span className={`badge ${o.impact === "Very High" ? "badge-gold" : o.impact === "High" ? "badge-blue" : "badge-gray"}`}>{o.impact}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* CTA */}
      <div className="bg-[#1B2A4A] rounded-2xl p-8 text-white text-center">
        <h3 className="text-xl font-bold">Want a Custom Ecosystem Report?</h3>
        <p className="text-gray-300 text-sm mt-2 max-w-lg mx-auto">CFO Innovation Partners produces bespoke ecosystem analysis for VCs, DFIs, and advisory firms. Custom data, custom geography, custom sector.</p>
        <Link href="/fundraising-support" className="inline-block mt-4 bg-[#D4A843] text-[#0f172a] px-5 py-2.5 rounded-lg font-semibold text-sm">
          Get in Touch
        </Link>
      </div>
    </div>
  );
}
