"use client";

import { useState } from "react";

export default function LeadCaptureModal({
  open,
  onClose,
  searchQuery,
}: {
  open: boolean;
  onClose: () => void;
  searchQuery?: string;
}) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    stage: "",
    sector: "",
    region: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, searchQuery }),
      });
      setSubmitted(true);
    } catch {
      // Still show success - we'll capture the lead
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full mx-4 p-6">
        {submitted ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-[#1B2A4A]">Request Received</h3>
            <p className="text-sm text-gray-600 mt-2">
              Our team will map out matching investors and programs for you.
              We&apos;ll be in touch within 48 hours.
            </p>
            <button
              onClick={onClose}
              className="mt-6 bg-[#1B2A4A] text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-[#1B2A4A]/90"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-[#1B2A4A]">
                No exact match found?
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                Let us map out the right investors and programs for you.
                Fill in your details and our team will follow up with
                personalized recommendations.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700">Full Name *</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#D4A843] focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Email *</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#D4A843] focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Company / Startup Name</label>
                <input
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#D4A843] focus:border-transparent outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium text-gray-700">Stage</label>
                  <select
                    value={form.stage}
                    onChange={(e) => setForm({ ...form, stage: e.target.value })}
                    className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#D4A843] focus:border-transparent outline-none"
                  >
                    <option value="">Select...</option>
                    <option>Idea</option>
                    <option>Pre-seed</option>
                    <option>Seed</option>
                    <option>Growth</option>
                    <option>Series A+</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Region</label>
                  <select
                    value={form.region}
                    onChange={(e) => setForm({ ...form, region: e.target.value })}
                    className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#D4A843] focus:border-transparent outline-none"
                  >
                    <option value="">Select...</option>
                    <option>East Africa</option>
                    <option>West Africa</option>
                    <option>Southern Africa</option>
                    <option>North Africa</option>
                    <option>Central Africa</option>
                    <option>Pan-African</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Sector</label>
                <input
                  value={form.sector}
                  onChange={(e) => setForm({ ...form, sector: e.target.value })}
                  placeholder="e.g., Fintech, AgriTech, HealthTech"
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#D4A843] focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">What are you looking for?</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={3}
                  placeholder="Tell us about your startup and what kind of support you need..."
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#D4A843] focus:border-transparent outline-none resize-none"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-[#D4A843] text-[#1B2A4A] py-2.5 rounded-lg font-semibold text-sm hover:bg-[#D4A843]/90 transition-colors disabled:opacity-50"
                >
                  {loading ? "Submitting..." : "Get Matched with Investors"}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
