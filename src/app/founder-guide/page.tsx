"use client";

import { useState } from "react";
import type { Program } from "@/lib/types";
import ProgramCard from "@/components/programs/ProgramCard";
import LeadCaptureModal from "@/components/programs/LeadCaptureModal";

const TRACKS = [
  {
    id: "pre-revenue",
    label: "Pre-revenue",
    description: "I have an idea or early prototype but no revenue yet",
    stages: ["Idea", "Pre-seed"],
    recommendedTypes: ["Incubator", "Fellowship", "Grant Program"],
    recommendedTiers: ["Tier 2", "Tier 3"],
  },
  {
    id: "revenue-not-ready",
    label: "Revenue but not investor-ready",
    description: "I have some traction but need to prepare for fundraising",
    stages: ["Pre-seed", "Seed"],
    recommendedTypes: ["Accelerator", "Venture Studio"],
    recommendedTiers: ["Tier 1", "Tier 2"],
  },
  {
    id: "raising-seed",
    label: "Actively raising seed",
    description: "I'm ready to raise and need the right program to accelerate",
    stages: ["Seed", "Growth"],
    recommendedTypes: ["Accelerator", "Venture Studio"],
    recommendedTiers: ["Tier 1"],
  },
];

const SECTOR_OPTIONS = [
  "Fintech", "HealthTech", "AgriTech", "EdTech", "Climate",
  "SaaS", "E-commerce", "Logistics", "Energy", "AI / Machine Learning",
];

const REGION_OPTIONS = [
  "East Africa", "West Africa", "Southern Africa", "North Africa",
  "Pan-African", "Global",
];

export default function FounderGuidePage() {
  const [step, setStep] = useState(0);
  const [track, setTrack] = useState("");
  const [sector, setSector] = useState("");
  const [region, setRegion] = useState("");
  const [results, setResults] = useState<Program[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [showLeadModal, setShowLeadModal] = useState(false);

  const findPrograms = async () => {
    setLoading(true);
    const selectedTrack = TRACKS.find((t) => t.id === track);
    if (!selectedTrack) return;

    const params = new URLSearchParams();
    selectedTrack.stages.forEach((s) => params.append("stage", s));
    if (sector) params.append("sector", sector);
    if (region) params.append("region", region);
    selectedTrack.recommendedTiers.forEach((t) => params.append("tier", t));
    params.set("limit", "50");

    try {
      const res = await fetch(`/api/programs?${params.toString()}`);
      const data = await res.json();
      setResults(data.programs);
    } catch (err) {
      console.error("Failed to fetch:", err);
    } finally {
      setLoading(false);
      setSearched(true);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#1B2A4A]">Founder Matching Guide</h1>
        <p className="text-gray-600 mt-2">
          Tell us about your startup and we&apos;ll recommend the best programs for you.
        </p>
      </div>

      {!searched ? (
        <div className="bg-white rounded-lg border border-gray-200 p-8">
          {/* Step indicators */}
          <div className="flex items-center gap-4 mb-8">
            {["Your Stage", "Your Sector", "Your Region"].map((label, i) => (
              <div key={label} className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    step >= i
                      ? "bg-[#D4A843] text-[#1B2A4A]"
                      : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {i + 1}
                </div>
                <span className={`text-sm ${step >= i ? "text-[#1B2A4A] font-medium" : "text-gray-400"}`}>
                  {label}
                </span>
                {i < 2 && <div className="w-8 h-0.5 bg-gray-200 mx-1" />}
              </div>
            ))}
          </div>

          {/* Step 1: Track */}
          {step === 0 && (
            <div>
              <h2 className="text-lg font-semibold text-[#1B2A4A] mb-4">
                Where are you in your journey?
              </h2>
              <div className="space-y-3">
                {TRACKS.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      setTrack(t.id);
                      setStep(1);
                    }}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                      track === t.id
                        ? "border-[#D4A843] bg-[#D4A843]/10"
                        : "border-gray-200 hover:border-[#D4A843]/50"
                    }`}
                  >
                    <p className="font-medium text-[#1B2A4A]">{t.label}</p>
                    <p className="text-sm text-gray-600 mt-1">{t.description}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Sector */}
          {step === 1 && (
            <div>
              <h2 className="text-lg font-semibold text-[#1B2A4A] mb-4">
                What sector is your startup in?
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {SECTOR_OPTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => {
                      setSector(s);
                      setStep(2);
                    }}
                    className={`p-3 rounded-lg border-2 text-sm font-medium transition-all ${
                      sector === s
                        ? "border-[#D4A843] bg-[#D4A843]/10 text-[#1B2A4A]"
                        : "border-gray-200 text-gray-700 hover:border-[#D4A843]/50"
                    }`}
                  >
                    {s}
                  </button>
                ))}
                <button
                  onClick={() => {
                    setSector("");
                    setStep(2);
                  }}
                  className="p-3 rounded-lg border-2 border-gray-200 text-sm font-medium text-gray-500 hover:border-gray-300"
                >
                  Any / Other
                </button>
              </div>
              <button
                onClick={() => setStep(0)}
                className="mt-4 text-sm text-gray-500 hover:text-gray-700"
              >
                &larr; Back
              </button>
            </div>
          )}

          {/* Step 3: Region */}
          {step === 2 && (
            <div>
              <h2 className="text-lg font-semibold text-[#1B2A4A] mb-4">
                Where are you based or looking to operate?
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {REGION_OPTIONS.map((r) => (
                  <button
                    key={r}
                    onClick={() => setRegion(r)}
                    className={`p-3 rounded-lg border-2 text-sm font-medium transition-all ${
                      region === r
                        ? "border-[#D4A843] bg-[#D4A843]/10 text-[#1B2A4A]"
                        : "border-gray-200 text-gray-700 hover:border-[#D4A843]/50"
                    }`}
                  >
                    {r}
                  </button>
                ))}
                <button
                  onClick={() => setRegion("")}
                  className={`p-3 rounded-lg border-2 text-sm font-medium ${
                    region === ""
                      ? "border-[#D4A843] bg-[#D4A843]/10 text-[#1B2A4A]"
                      : "border-gray-200 text-gray-500 hover:border-gray-300"
                  }`}
                >
                  Any Region
                </button>
              </div>
              <div className="flex items-center gap-3 mt-6">
                <button
                  onClick={() => setStep(1)}
                  className="text-sm text-gray-500 hover:text-gray-700"
                >
                  &larr; Back
                </button>
                <button
                  onClick={findPrograms}
                  className="bg-[#D4A843] text-[#1B2A4A] px-8 py-3 rounded-lg font-semibold text-sm hover:bg-[#D4A843]/90 transition-colors"
                >
                  Find My Programs
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div>
          {/* Results */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-sm text-gray-500">
                Showing {results.length} recommended programs for{" "}
                <span className="font-medium text-[#1B2A4A]">
                  {TRACKS.find((t) => t.id === track)?.label}
                </span>
                {sector && (
                  <>
                    {" "} in <span className="font-medium text-[#1B2A4A]">{sector}</span>
                  </>
                )}
                {region && (
                  <>
                    {" "} across <span className="font-medium text-[#1B2A4A]">{region}</span>
                  </>
                )}
              </p>
            </div>
            <button
              onClick={() => {
                setSearched(false);
                setStep(0);
                setTrack("");
                setSector("");
                setRegion("");
                setResults([]);
              }}
              className="text-sm text-[#D4A843] hover:underline font-medium"
            >
              Start Over
            </button>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="animate-spin w-8 h-8 border-4 border-[#D4A843] border-t-transparent rounded-full" />
            </div>
          ) : results.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {results.map((p) => (
                <ProgramCard key={p.id} program={p} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
              <h3 className="text-lg font-semibold text-[#1B2A4A]">
                No exact matches found
              </h3>
              <p className="text-sm text-gray-500 mt-2 max-w-md mx-auto">
                We couldn&apos;t find programs that perfectly match your criteria.
                Let our team find the right investors and programs for you.
              </p>
              <button
                onClick={() => setShowLeadModal(true)}
                className="mt-4 bg-[#D4A843] text-[#1B2A4A] px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-[#D4A843]/90 transition-colors"
              >
                Get Matched with Investors
              </button>
            </div>
          )}
        </div>
      )}

      <LeadCaptureModal
        open={showLeadModal}
        onClose={() => setShowLeadModal(false)}
        searchQuery={`${track} ${sector} ${region}`.trim()}
      />
    </div>
  );
}
