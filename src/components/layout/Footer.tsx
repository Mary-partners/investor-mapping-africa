import Link from "next/link";

const LINKS = [
  { href: "/programs", label: "Programs Database" },
  { href: "/classification", label: "Classification Framework" },
  { href: "/founder-guide", label: "Founder Matching Guide" },
  { href: "/capital-pathway", label: "Capital Pathway Map" },
  { href: "/insights", label: "Insights & Analysis" },
  { href: "/funding-calls", label: "Open Funding Calls" },
  { href: "/fundraising-support", label: "Fundraising Support" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0f172a] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 bg-[#D4A843] rounded-lg flex items-center justify-center font-bold text-[#0f172a] text-[10px]">CFO</div>
              <span className="font-bold text-sm">CFO Innovation Partners</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Investor-grade intelligence on Africa&apos;s startup ecosystem. Mapping capital pathways for founders, investors, and advisory firms.
            </p>
            <p className="text-[#D4A843] text-sm font-medium mt-3">partner@cfopartners.fund</p>
          </div>

          <div>
            <h4 className="font-semibold text-xs uppercase tracking-wider text-gray-400 mb-3">Platform</h4>
            <ul className="space-y-2">
              {LINKS.slice(0, 4).map((l) => (
                <li key={l.href}><Link href={l.href} className="text-sm text-gray-300 hover:text-white transition-colors">{l.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-xs uppercase tracking-wider text-gray-400 mb-3">Resources</h4>
            <ul className="space-y-2">
              {LINKS.slice(4).map((l) => (
                <li key={l.href}><Link href={l.href} className="text-sm text-gray-300 hover:text-white transition-colors">{l.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-xs uppercase tracking-wider text-gray-400 mb-3">Coverage</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>East Africa</li>
              <li>West Africa</li>
              <li>Southern Africa</li>
              <li>North Africa</li>
              <li>Pan-African &amp; Global</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-2">
          <p>&copy; {new Date().getFullYear()} CFO Innovation Partners. All rights reserved.</p>
          <p>Powered by CFO Innovation Partners | invest.cfopartners.fund</p>
        </div>
      </div>
    </footer>
  );
}
