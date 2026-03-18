"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const NAV = [
  { href: "/programs", label: "Programs" },
  { href: "/classification", label: "Classification" },
  { href: "/founder-guide", label: "Founder Guide" },
  { href: "/capital-pathway", label: "Capital Pathway" },
  { href: "/insights", label: "Insights" },
  { href: "/funding-calls", label: "Open Calls" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header className={`sticky top-0 z-50 bg-white transition-shadow duration-200 ${scrolled ? "shadow-md" : "border-b border-gray-100"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <div className="w-8 h-8 bg-[#1B2A4A] rounded-lg flex items-center justify-center">
              <span className="text-[#D4A843] font-bold text-[10px] leading-none">CFO</span>
            </div>
            <span className="font-bold text-[#1B2A4A] text-sm hidden sm:block">Invest Africa Intelligence</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-0.5">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-1.5 rounded-md text-[13px] font-medium transition-colors ${
                  pathname === item.href
                    ? "bg-[#1B2A4A] text-white"
                    : "text-gray-600 hover:text-[#1B2A4A] hover:bg-gray-50"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/fundraising-support"
              className="hidden sm:inline-flex bg-[#D4A843] text-white px-4 py-1.5 rounded-lg text-sm font-semibold hover:bg-[#c49a3a] transition-colors"
            >
              Get Advisory Support
            </Link>
            <button className="lg:hidden p-1.5" onClick={() => setOpen(!open)} aria-label="Menu">
              <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {open
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <nav className="lg:hidden pb-4 border-t border-gray-100 pt-3 space-y-1">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)}
                className={`block px-3 py-2 rounded-md text-sm font-medium ${pathname === item.href ? "bg-[#1B2A4A] text-white" : "text-gray-600 hover:bg-gray-50"}`}>
                {item.label}
              </Link>
            ))}
            <Link href="/fundraising-support" onClick={() => setOpen(false)} className="block px-3 py-2 text-sm font-semibold text-[#D4A843]">
              Get Advisory Support
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
