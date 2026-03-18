import Link from "next/link";

const TIER1 = [
  { name: "Y Combinator", funding: "$500,000", equity: "7%", diff: "Highest global brand signal; Demo Day access", best: "Seed-ready startups wanting global scale", followOn: "Very High" },
  { name: "Partech Africa", funding: "$500K-$5M", equity: "Equity", diff: "Top pan-African VC; European bridge", best: "Seed+; global ambition", followOn: "Very High" },
  { name: "TLcom Capital", funding: "$500K-$10M", equity: "Equity", diff: "Deep operational support; long-term", best: "Seed to Series A; proven traction", followOn: "Very High" },
  { name: "Flourish Ventures", funding: "$250K-$5M", equity: "Equity", diff: "Omidyar-backed; financial health focus", best: "Fintech with consumer impact", followOn: "Very High" },
  { name: "Accelerate Africa", funding: "$250K-$500K", equity: "Equity", diff: "YC-equivalent for Africa; Future Africa pipeline", best: "Pre-seed/Seed; any tech vertical", followOn: "High" },
  { name: "Katapult Africa", funding: "$150K-$500K", equity: "Equity", diff: "Climate/AgriTech focus; institutional backing", best: "Seed/Growth; climate and agritech", followOn: "High" },
  { name: "Techstars Lagos (ARM Labs)", funding: "$120,000", equity: "6%", diff: "10,000+ mentor network; global brand", best: "Seed-stage; fintech/mobility", followOn: "High" },
  { name: "Antler Kenya/Lagos", funding: "$100K-$150K", equity: "Equity", diff: "Co-founder matching; global VC platform", best: "Solo founders; AI and diverse sectors", followOn: "High" },
  { name: "Google for Startups: Africa", funding: "Equity-free + $350K cloud", equity: "0%", diff: "No dilution; Google brand + AI resources", best: "AI-driven startups across sectors", followOn: "High" },
  { name: "Catalyst Fund", funding: "$100K-$500K", equity: "0% (grant)", diff: "JPMorgan/Gates Foundation backed", best: "Financial inclusion fintech", followOn: "Medium" },
  { name: "Founders Factory Africa", funding: "$50K-$100K", equity: "Equity", diff: "Standard Bank JV; venture studio model", best: "Pre-seed/Seed; wanting bank distribution", followOn: "High" },
  { name: "AUC Venture Lab", funding: "Varies", equity: "Varies", diff: "375+ alumni; produced unicorn (Swvl)", best: "Egyptian founders; deep tech", followOn: "High" },
  { name: "Grindstone (Knife Capital)", funding: "No cash; structured support", equity: "0%", diff: "12-month intensive; VC-run", best: "Growth-stage SA startups; Series A prep", followOn: "High" },
  { name: "Safaricom Spark", funding: "Equity-free grants", equity: "0%", diff: "M-PESA ecosystem access (50M+ users)", best: "Kenyan startups; fintech", followOn: "High" },
];

const TIER2 = [
  { name: "Tony Elumelu Foundation", funding: "$5,000", equity: "0% (grant)", diff: "54-country reach; 18,000+ alumni", best: "Idea-stage across all of Africa" },
  { name: "MEST (EdTech Fellowship)", funding: "$60K equity-free", equity: "0%", diff: "Mastercard Foundation backed", best: "EdTech founders in Ghana" },
  { name: "AECF", funding: "$100K-$1.5M", equity: "0% (grant)", diff: "Largest African grant fund for SMEs", best: "AgriTech/Energy with rural impact" },
  { name: "GSMA Innovation Fund", funding: "Up to $250K", equity: "0% (grant)", diff: "Mobile industry body backing", best: "Mobile-enabled solutions" },
  { name: "BioInnovate Africa", funding: "Up to $500K", equity: "0% (grant)", diff: "Swedish-backed; 2-3 year grants", best: "BioTech/AgriTech in East Africa" },
  { name: "Kenya Climate Innovation Center", funding: "Grants + financing", equity: "0%", diff: "World Bank backed; climate focus", best: "Kenyan climate SMEs" },
  { name: "Mastercard Foundation", funding: "Varies", equity: "0% (grant)", diff: "Major youth employment funder", best: "Youth-focused programs" },
  { name: "Village Capital Greentech", funding: "Investment-readiness", equity: "Varies", diff: "Peer-selection model", best: "GreenTech in 5 target countries" },
  { name: "GIZ Make-IT in Africa", funding: "Grants", equity: "0%", diff: "German government technical assistance", best: "Social enterprises" },
  { name: "Orange Corners", funding: "Grants", equity: "0%", diff: "Dutch government backed", best: "Young entrepreneurs" },
];

const TIER3 = [
  { name: "CcHub (Co-Creation Hub)", funding: "Up to $100K", diff: "10,000+ innovator network; Nigeria's tech epicenter", best: "Social tech founders in Nigeria" },
  { name: "iHub Kenya", funding: "$20K-$250K", diff: "Kenya's iconic tech hub", best: "Kenyan tech founders" },
  { name: "Norrsken House Kigali", funding: "No direct funding", diff: "World-class campus; Nordic network", best: "Impact founders wanting community" },
  { name: "Technopark Maroc", funding: "Equity-free support", diff: "Largest North African tech park; 4 campuses", best: "Moroccan founders" },
  { name: "22 On Sloane", funding: "Varies", diff: "Africa's largest startup campus", best: "SA founders wanting community" },
  { name: "BongoHive Zambia", funding: "Small grants", diff: "Zambia's leading tech hub", best: "Zambian founders" },
  { name: "kLab Rwanda", funding: "Grants via StartupWave", diff: "80+ startups; government backed", best: "Rwandan founders" },
  { name: "ActivSpaces Cameroon", funding: "Small grants", diff: "Leading Francophone Central Africa hub", best: "Cameroonian founders" },
  { name: "CTIC Dakar", funding: "Grants", diff: "Francophone West Africa gateway", best: "Senegalese/Francophone founders" },
  { name: "iceaddis Ethiopia", funding: "Small grants", diff: "Ethiopia's first innovation hub", best: "Ethiopian founders" },
];

export default function ClassificationPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold text-[#0f172a]">Classification Framework</h1>
      <p className="text-gray-500 mt-2 mb-10">African accelerators and venture programs classified by capital intensity, funding model, and ecosystem role.</p>

      {/* Tier 1 */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <span className="badge badge-gold text-sm px-3 py-1">Tier 1</span>
          <h2 className="text-xl font-bold text-[#0f172a]">Capital-Heavy Accelerators &amp; Premium Programs</h2>
        </div>
        <p className="text-sm text-gray-500 mb-4">Programs offering &gt;$100K funding or providing exceptional strategic value through brand, network, or corporate access.</p>
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Program</th><th>Funding Range</th><th>Equity</th><th>Key Differentiator</th><th>Best For</th><th>Follow-on</th></tr></thead>
            <tbody>
              {TIER1.map((p) => (
                <tr key={p.name}>
                  <td className="font-medium text-[#0f172a] whitespace-nowrap">{p.name}</td>
                  <td className="whitespace-nowrap"><span className="badge badge-green">{p.funding}</span></td>
                  <td>{p.equity}</td>
                  <td className="max-w-xs">{p.diff}</td>
                  <td className="max-w-xs text-xs">{p.best}</td>
                  <td><span className={`badge ${p.followOn === "Very High" ? "badge-gold" : "badge-blue"}`}>{p.followOn}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tier 2 */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <span className="badge badge-blue text-sm px-3 py-1">Tier 2</span>
          <h2 className="text-xl font-bold text-[#0f172a]">Grant-Based / Donor-Backed Programs</h2>
        </div>
        <p className="text-sm text-gray-500 mb-4">Programs backed by DFIs, foundations, or governments. Typically grant-based with no equity dilution.</p>
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Program</th><th>Funding</th><th>Equity</th><th>Key Differentiator</th><th>Best For</th></tr></thead>
            <tbody>
              {TIER2.map((p) => (
                <tr key={p.name}>
                  <td className="font-medium text-[#0f172a] whitespace-nowrap">{p.name}</td>
                  <td className="whitespace-nowrap"><span className="badge badge-green">{p.funding}</span></td>
                  <td>{p.equity}</td>
                  <td className="max-w-xs">{p.diff}</td>
                  <td className="max-w-xs text-xs">{p.best}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tier 3 */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <span className="badge badge-green text-sm px-3 py-1">Tier 3</span>
          <h2 className="text-xl font-bold text-[#0f172a]">Ecosystem Builders (Low Capital, High Network)</h2>
        </div>
        <p className="text-sm text-gray-500 mb-4">Hubs and incubators focused on community, co-working, and early mentorship. Low direct capital but critical entry points.</p>
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Program</th><th>Funding</th><th>Key Differentiator</th><th>Best For</th></tr></thead>
            <tbody>
              {TIER3.map((p) => (
                <tr key={p.name}>
                  <td className="font-medium text-[#0f172a] whitespace-nowrap">{p.name}</td>
                  <td className="whitespace-nowrap">{p.funding}</td>
                  <td className="max-w-xs">{p.diff}</td>
                  <td className="max-w-xs text-xs">{p.best}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Advisory */}
      <div className="bg-[#1B2A4A] rounded-2xl p-8 text-white">
        <div className="flex items-start justify-between gap-4 flex-col sm:flex-row">
          <div>
            <p className="text-xs font-semibold text-[#D4A843] uppercase tracking-wider mb-2">Advisory Partner</p>
            <h3 className="text-xl font-bold">CFO Innovation Partners</h3>
            <p className="text-gray-300 text-sm mt-2 max-w-lg">
              Full-spectrum advisory: Fractional CFO, financial modeling, investor readiness, fundraising strategy, market entry, and investor mapping. Bridges operational finance and capital strategy — the exact gap where most African founders fail.
            </p>
            <p className="text-[#D4A843] text-sm mt-3">All stages: Pre-seed &rarr; Seed &rarr; Series A &rarr; Growth</p>
          </div>
          <Link href="/fundraising-support" className="bg-[#D4A843] text-[#0f172a] px-5 py-2.5 rounded-lg font-semibold text-sm shrink-0">
            Learn More
          </Link>
        </div>
      </div>
    </div>
  );
}
