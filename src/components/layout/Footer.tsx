import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1B2A4A] text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-[#D4A843] rounded-md flex items-center justify-center font-bold text-[#1B2A4A] text-sm">
                CFO
              </div>
              <span className="font-semibold">CFO Innovation Partners</span>
            </div>
            <p className="text-gray-400 text-sm">
              African Venture Ecosystem Intelligence. Mapping capital pathways
              for founders, investors, and advisory firms across the continent.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-[#D4A843] mb-4">Platform</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/programs" className="hover:text-white transition-colors">
                  Programs Database
                </Link>
              </li>
              <li>
                <Link href="/insights" className="hover:text-white transition-colors">
                  Ecosystem Insights
                </Link>
              </li>
              <li>
                <Link href="/founder-guide" className="hover:text-white transition-colors">
                  Founder Matching Guide
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-[#D4A843] mb-4">Coverage</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>East Africa</li>
              <li>West Africa</li>
              <li>Southern Africa</li>
              <li>North Africa</li>
              <li>Pan-African & Global</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} CFO Innovation Partners. All rights reserved.
          </p>
          <p className="mt-1">
            Powered by CFO Innovation Partners | African Venture Ecosystem Intelligence
          </p>
        </div>
      </div>
    </footer>
  );
}
