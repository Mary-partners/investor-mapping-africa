"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="bg-[#1B2A4A] text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#D4A843] rounded-md flex items-center justify-center font-bold text-[#1B2A4A] text-sm">
              CFO
            </div>
            <div className="hidden sm:block">
              <span className="font-semibold text-lg">CFO Innovation Partners</span>
              <span className="text-[#D4A843] text-xs block -mt-1">
                African Venture Ecosystem Intelligence
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/programs" className="text-sm font-medium hover:text-[#D4A843] transition-colors">
              Programs Database
            </Link>
            <Link href="/insights" className="text-sm font-medium hover:text-[#D4A843] transition-colors">
              Insights
            </Link>
            <Link href="/founder-guide" className="text-sm font-medium hover:text-[#D4A843] transition-colors">
              Founder Guide
            </Link>
          </nav>

          <button
            className="md:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            <Link href="/programs" className="block py-2 text-sm hover:text-[#D4A843]" onClick={() => setMobileOpen(false)}>
              Programs Database
            </Link>
            <Link href="/insights" className="block py-2 text-sm hover:text-[#D4A843]" onClick={() => setMobileOpen(false)}>
              Insights
            </Link>
            <Link href="/founder-guide" className="block py-2 text-sm hover:text-[#D4A843]" onClick={() => setMobileOpen(false)}>
              Founder Guide
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
