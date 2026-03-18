import Link from "next/link";

const CALLS = [
  { name: "Africa's Business Heroes 2026", funder: "Jack Ma Foundation", amount: "$1.5M prize pool (Winner: $300K)", deadline: "April 28, 2026", urgency: "soon", sector: "General", eligibility: "All African countries", url: "https://www.africabusinessheroes.org", model: "Grant" },
  { name: "Katapult Africa Accelerator 2026", funder: "Katapult / Tony Blair Institute / Norrsken", amount: "$150K-$500K", deadline: "April 25, 2026", urgency: "soon", sector: "AgriTech, ClimateTech", eligibility: "African-based startups", url: "https://katapult.vc/africa/accelerator/", model: "Equity" },
  { name: "GSMA Innovation Fund 2026", funder: "GSMA", amount: "£100K-£200K grants", deadline: "April 6, 2026", urgency: "soon", sector: "Clean energy, climate, digital inclusion", eligibility: "For-profit, ≤250 employees", url: "https://www.gsma.com/solutions-and-impact/connectivity-for-good/mobile-for-development/gsma-innovation-fund/", model: "Grant" },
  { name: "TWAS Seed Grant 2026", funder: "TWAS / UNESCO", amount: "Up to $15,000", deadline: "March 31, 2026", urgency: "urgent", sector: "Science, Engineering, Tech Research", eligibility: "Early-career researchers at African institutions", url: "https://twas.org", model: "Grant" },
  { name: "AFRISE Challenge 2026", funder: "Hindsight Ventures", amount: "$25K + $600K tech credits", deadline: "March 27, 2026", urgency: "urgent", sector: "AgriTech, HealthTech, Fintech", eligibility: "Ghana, Nigeria, Senegal, Côte d'Ivoire", url: "https://afrise.org", model: "Grant" },
  { name: "IBM Impact Accelerator 2026", funder: "IBM", amount: "Tech resources + support", deadline: "March 25, 2026", urgency: "urgent", sector: "AI, sustainability", eligibility: "Orgs developing AI solutions", url: "#", model: "Credits" },
  { name: "LEAP-RE EU-AU Joint Research", funder: "EU-AU Partnership", amount: "Up to €1.5M per consortium", deadline: "June 24, 2026", urgency: "open", sector: "Renewable Energy, Green Hydrogen", eligibility: "Africa-Europe research partnerships", url: "https://www.leap-re.eu", model: "Grant" },
  { name: "SIPRA Challenge Fund", funder: "MetaMeta", amount: "$100K-$500K", deadline: "Rolling", urgency: "rolling", sector: "AgriTech, climate-resilient food", eligibility: "Agriculture orgs/consortia", url: "#", model: "Grant" },
  { name: "Scalar Botswana (SBIP)", funder: "BIF + Scalar International", amount: "Access to $150M fund", deadline: "NOW OPEN", urgency: "open", sector: "Climate tech, digital technology", eligibility: "Climate/digital startups; 10 selected", url: "#", model: "Equity" },
  { name: "Catalyst Fund", funder: "BFA Global / JPMorgan / Gates", amount: "$100K-$500K grants", deadline: "Check 2026 dates", urgency: "open", sector: "Financial inclusion fintech", eligibility: "Fintech serving underbanked", url: "https://bfrg.com/catalyst-fund/", model: "Grant" },
  { name: "AECF Challenge Funds", funder: "AECF", amount: "$100K-$1.5M grants", deadline: "Rolling", urgency: "rolling", sector: "AgriTech, renewable energy", eligibility: "SMEs in rural/underserved markets", url: "https://www.aecfafrica.org", model: "Grant" },
  { name: "Microsoft for Startups", funder: "Microsoft", amount: "Up to $150K Azure credits", deadline: "Rolling", urgency: "rolling", sector: "Cloud, AI, Enterprise", eligibility: "Any stage startup", url: "https://www.microsoft.com/en-us/startups", model: "Credits" },
  { name: "AWS Activate", funder: "Amazon (AWS)", amount: "Up to $100K AWS credits", deadline: "Rolling", urgency: "rolling", sector: "Generalist", eligibility: "Any stage startup", url: "https://aws.amazon.com/activate/", model: "Credits" },
  { name: "ShEquity TA Facility", funder: "ShEquity", amount: "Pre-seed + catalytic support", deadline: "Rolling", urgency: "rolling", sector: "Gender-lens, climate, SME", eligibility: "Women-led climate SMEs", url: "https://shequity.com", model: "Grant" },
  { name: "Mastercard Foundation", funder: "Mastercard Foundation", amount: "Varies", deadline: "Multiple windows", urgency: "open", sector: "Youth, EdTech, fintech", eligibility: "Youth-focused orgs", url: "https://mastercardfdn.org", model: "Grant" },
  { name: "GIZ Make-IT Africa", funder: "German Government", amount: "Grants", deadline: "Rolling", urgency: "rolling", sector: "Social enterprise", eligibility: "Social enterprises", url: "https://www.giz.de", model: "Grant" },
];

function urgencyBadge(u: string) {
  if (u === "urgent") return <span className="badge badge-red">URGENT</span>;
  if (u === "soon") return <span className="badge badge-gold">This Month</span>;
  if (u === "rolling") return <span className="badge badge-green">Rolling</span>;
  return <span className="badge badge-blue">Open</span>;
}

function modelBadge(m: string) {
  if (m === "Grant") return <span className="badge badge-green">{m}</span>;
  if (m === "Equity") return <span className="badge badge-purple">{m}</span>;
  return <span className="badge badge-blue">{m}</span>;
}

export default function FundingCallsPage() {
  const urgent = CALLS.filter((c) => c.urgency === "urgent");
  const soon = CALLS.filter((c) => c.urgency === "soon");
  const rest = CALLS.filter((c) => c.urgency !== "urgent" && c.urgency !== "soon");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-start justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#0f172a]">Open Funding Calls</h1>
          <p className="text-gray-500 mt-2">Active and accepting applications. Last updated: March 18, 2026.</p>
        </div>
        <span className="badge badge-red text-sm px-3 py-1 shrink-0">{urgent.length} Urgent</span>
      </div>

      {/* Urgent */}
      {urgent.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-bold text-red-700 mb-3 flex items-center gap-2">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            Closing Soon — Act Now
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {urgent.map((c) => (
              <div key={c.name} className="bg-red-50 border-2 border-red-200 rounded-xl p-5">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-semibold text-sm text-[#0f172a]">{c.name}</h3>
                  {modelBadge(c.model)}
                </div>
                <p className="text-xs text-gray-500 mb-3">{c.funder}</p>
                <div className="space-y-1.5 text-xs">
                  <p><span className="font-medium text-gray-600">Amount:</span> <span className="text-[#0f172a] font-semibold">{c.amount}</span></p>
                  <p><span className="font-medium text-gray-600">Deadline:</span> <span className="text-red-600 font-bold">{c.deadline}</span></p>
                  <p><span className="font-medium text-gray-600">Sector:</span> {c.sector}</p>
                  <p><span className="font-medium text-gray-600">Eligibility:</span> {c.eligibility}</p>
                </div>
                {c.url !== "#" && (
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="inline-block mt-3 bg-red-600 text-white px-4 py-1.5 rounded-lg text-xs font-semibold hover:bg-red-700">
                    Apply Now &rarr;
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Coming Up */}
      {soon.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-bold text-[#0f172a] mb-3">Closing This Month</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {soon.map((c) => (
              <div key={c.name} className="card">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-semibold text-sm text-[#0f172a]">{c.name}</h3>
                  {modelBadge(c.model)}
                </div>
                <p className="text-xs text-gray-500 mb-3">{c.funder}</p>
                <div className="space-y-1.5 text-xs">
                  <p><span className="font-medium text-gray-600">Amount:</span> <span className="font-semibold">{c.amount}</span></p>
                  <p><span className="font-medium text-gray-600">Deadline:</span> <span className="text-amber-600 font-semibold">{c.deadline}</span></p>
                  <p><span className="font-medium text-gray-600">Sector:</span> {c.sector}</p>
                  <p><span className="font-medium text-gray-600">Eligibility:</span> {c.eligibility}</p>
                </div>
                {c.url !== "#" && (
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="inline-block mt-3 text-[#D4A843] text-xs font-semibold hover:underline">
                    Apply &rarr;
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Rolling / Open */}
      <div>
        <h2 className="text-lg font-bold text-[#0f172a] mb-3">Rolling &amp; Open Applications</h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Program</th><th>Funder</th><th>Amount</th><th>Model</th><th>Deadline</th><th>Sector</th><th>Apply</th></tr></thead>
            <tbody>
              {rest.map((c) => (
                <tr key={c.name}>
                  <td className="font-medium text-[#0f172a] whitespace-nowrap">{c.name}</td>
                  <td className="text-xs">{c.funder}</td>
                  <td className="whitespace-nowrap text-xs font-semibold">{c.amount}</td>
                  <td>{modelBadge(c.model)}</td>
                  <td>{urgencyBadge(c.urgency)}</td>
                  <td className="text-xs max-w-xs">{c.sector}</td>
                  <td>
                    {c.url !== "#" ? (
                      <a href={c.url} target="_blank" rel="noopener noreferrer" className="text-[#D4A843] text-xs font-semibold hover:underline">Apply</a>
                    ) : <span className="text-gray-400 text-xs">—</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-10 bg-gray-50 rounded-2xl p-8 text-center">
        <h3 className="text-lg font-bold text-[#0f172a]">Need help with your application?</h3>
        <p className="text-sm text-gray-500 mt-2">CFO Innovation Partners can review your application, coach your pitch, and maximize your acceptance rate.</p>
        <Link href="/fundraising-support" className="inline-block mt-4 bg-[#D4A843] text-white px-5 py-2.5 rounded-lg text-sm font-semibold">
          Get Application Support
        </Link>
      </div>
    </div>
  );
}
