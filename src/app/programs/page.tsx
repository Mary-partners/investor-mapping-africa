"use client";

import { useEffect, useState, useCallback } from "react";
import SearchBar from "@/components/programs/SearchBar";
import ProgramFilters from "@/components/programs/ProgramFilters";
import ProgramTable from "@/components/programs/ProgramTable";
import ProgramCard from "@/components/programs/ProgramCard";
import LeadCaptureModal from "@/components/programs/LeadCaptureModal";
import SurveyPopup from "@/components/SurveyPopup";
import AuthGate from "@/components/AuthGate";
import type { Program, FilterState, ProgramsResponse } from "@/lib/types";

const emptyFilters: FilterState = {
  q: "",
  region: [],
  country: [],
  stage: [],
  sector: [],
  type: [],
  fundingModel: [],
  tier: [],
  followOn: [],
};

function ProgramsContent() {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [filters, setFilters] = useState<FilterState>(emptyFilters);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<"table" | "cards">("table");
  const [showLeadModal, setShowLeadModal] = useState(false);

  const fetchPrograms = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (filters.q) params.set("q", filters.q);
    filters.region.forEach((r) => params.append("region", r));
    filters.country.forEach((c) => params.append("country", c));
    filters.stage.forEach((s) => params.append("stage", s));
    filters.sector.forEach((s) => params.append("sector", s));
    filters.type.forEach((t) => params.append("type", t));
    filters.fundingModel.forEach((f) => params.append("fundingModel", f));
    filters.tier.forEach((t) => params.append("tier", t));
    filters.followOn.forEach((f) => params.append("followOn", f));
    params.set("page", page.toString());
    params.set("limit", "20");

    try {
      const res = await fetch(`/api/programs?${params.toString()}`);
      const data: ProgramsResponse = await res.json();
      setPrograms(data.programs);
      setTotalPages(data.totalPages);
      setTotal(data.total);
    } catch (err) {
      console.error("Failed to fetch programs:", err);
    } finally {
      setLoading(false);
    }
  }, [filters, page]);

  useEffect(() => {
    fetchPrograms();
  }, [fetchPrograms]);

  useEffect(() => {
    setPage(1);
  }, [filters]);

  const hasActiveFilters =
    filters.q ||
    filters.region.length > 0 ||
    filters.stage.length > 0 ||
    filters.sector.length > 0 ||
    filters.type.length > 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#1B2A4A]">Programs Database</h1>
          <p className="text-sm text-gray-500 mt-1">
            {total} active programs across Africa
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex border border-gray-300 rounded-lg overflow-hidden">
            <button
              onClick={() => setView("table")}
              className={`px-3 py-1.5 text-sm ${
                view === "table"
                  ? "bg-[#1B2A4A] text-white"
                  : "bg-white text-gray-600 hover:bg-gray-50"
              }`}
            >
              Table
            </button>
            <button
              onClick={() => setView("cards")}
              className={`px-3 py-1.5 text-sm ${
                view === "cards"
                  ? "bg-[#1B2A4A] text-white"
                  : "bg-white text-gray-600 hover:bg-gray-50"
              }`}
            >
              Cards
            </button>
          </div>
          <a
            href="/api/programs/export"
            className="bg-[#D4A843] text-[#1B2A4A] px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-[#D4A843]/90 transition-colors"
          >
            Export CSV
          </a>
        </div>
      </div>

      <div className="mb-6">
        <SearchBar
          value={filters.q}
          onChange={(q) => setFilters({ ...filters, q })}
        />
      </div>

      <div className="flex gap-6">
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <ProgramFilters
            filters={filters}
            onChange={setFilters}
            onReset={() => setFilters(emptyFilters)}
          />
        </aside>

        <div className="flex-1 min-w-0">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="animate-spin w-8 h-8 border-4 border-[#D4A843] border-t-transparent rounded-full" />
            </div>
          ) : programs.length === 0 ? (
            <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-[#1B2A4A]">No programs match your search</h3>
              <p className="text-sm text-gray-500 mt-2 max-w-md mx-auto">
                We couldn&apos;t find programs matching your criteria. Would you like our team
                to map out matching investors and programs for you?
              </p>
              <button
                onClick={() => setShowLeadModal(true)}
                className="mt-4 bg-[#D4A843] text-[#1B2A4A] px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-[#D4A843]/90 transition-colors"
              >
                Get Matched with Investors
              </button>
              {hasActiveFilters && (
                <button
                  onClick={() => setFilters(emptyFilters)}
                  className="mt-2 block mx-auto text-sm text-gray-500 hover:text-[#D4A843]"
                >
                  Or clear all filters
                </button>
              )}
            </div>
          ) : view === "table" ? (
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <ProgramTable programs={programs} />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {programs.map((p) => (
                <ProgramCard key={p.id} program={p} />
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-6">
              <button
                onClick={() => setPage(Math.max(1, page - 1))}
                disabled={page === 1}
                className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg disabled:opacity-50 hover:bg-gray-50"
              >
                Previous
              </button>
              <span className="text-sm text-gray-600">
                Page {page} of {totalPages}
              </span>
              <button
                onClick={() => setPage(Math.min(totalPages, page + 1))}
                disabled={page === totalPages}
                className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg disabled:opacity-50 hover:bg-gray-50"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Lead Capture Modal - shown when no results */}
      <LeadCaptureModal
        open={showLeadModal}
        onClose={() => setShowLeadModal(false)}
        searchQuery={filters.q}
      />

      {/* Survey Popup - appears after 1 minute */}
      <SurveyPopup />
    </div>
  );
}

export default function ProgramsPage() {
  return (
    <AuthGate>
      <ProgramsContent />
    </AuthGate>
  );
}
