"use client";

import { useState, useEffect } from "react";

const RAISING_OPTIONS = [
  "Under $50K",
  "$50K - $150K",
  "$150K - $500K",
  "$500K - $1M",
  "$1M - $5M",
  "$5M+",
  "Not raising yet",
];

const INDUSTRY_OPTIONS = [
  "Fintech",
  "HealthTech",
  "AgriTech",
  "EdTech",
  "Climate / CleanTech",
  "SaaS / B2B",
  "E-commerce",
  "Logistics / Mobility",
  "AI / Machine Learning",
  "Other",
];

const TIMELINE_OPTIONS = [
  "Within 1 month",
  "1-3 months",
  "3-6 months",
  "6-12 months",
  "Not actively raising",
];

const FEAR_OPTIONS = [
  "Not finding the right investors",
  "Giving away too much equity",
  "Valuation being too low",
  "Running out of runway before closing",
  "Not having strong enough traction / metrics",
  "Being overlooked due to geography",
  "Investor terms and conditions",
  "Not knowing how to pitch effectively",
];

export default function SurveyPopup() {
  const [show, setShow] = useState(false);
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    raisingAmount: "",
    industry: "",
    closeTimeline: "",
    biggestFear: "",
    email: "",
  });

  useEffect(() => {
    // Check if already dismissed
    if (typeof window !== "undefined" && sessionStorage.getItem("survey_dismissed")) return;

    const timer = setTimeout(() => {
      setShow(true);
    }, 60000); // 1 minute

    return () => clearTimeout(timer);
  }, []);

  if (!show || submitted) return null;

  const dismiss = () => {
    setShow(false);
    if (typeof window !== "undefined") {
      sessionStorage.setItem("survey_dismissed", "true");
    }
  };

  const handleSubmit = async () => {
    try {
      await fetch("/api/survey", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } catch {
      // silently fail
    }
    setSubmitted(true);
    dismiss();
  };

  const steps = [
    {
      question: "How much are you looking to raise?",
      options: RAISING_OPTIONS,
      field: "raisingAmount" as const,
    },
    {
      question: "What industry is your startup in?",
      options: INDUSTRY_OPTIONS,
      field: "industry" as const,
    },
    {
      question: "When do you want to close the round?",
      options: TIMELINE_OPTIONS,
      field: "closeTimeline" as const,
    },
    {
      question: "What scares you most about fundraising?",
      options: FEAR_OPTIONS,
      field: "biggestFear" as const,
    },
  ];

  const currentStep = steps[step];

  return (
    <div className="fixed bottom-4 right-4 z-50 w-96 max-w-[calc(100vw-2rem)]">
      <div className="bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden">
        {/* Header */}
        <div className="bg-[#1B2A4A] px-4 py-3 flex items-center justify-between">
          <div>
            <p className="text-white text-sm font-medium">Quick Question</p>
            <p className="text-gray-400 text-xs">
              {step + 1} of {steps.length} &middot; Help us help you
            </p>
          </div>
          <button onClick={dismiss} className="text-gray-400 hover:text-white">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Progress bar */}
        <div className="h-1 bg-gray-100">
          <div
            className="h-full bg-[#D4A843] transition-all duration-300"
            style={{ width: `${((step + 1) / steps.length) * 100}%` }}
          />
        </div>

        {/* Content */}
        <div className="p-4">
          <p className="font-medium text-[#1B2A4A] mb-3 text-sm">
            {currentStep.question}
          </p>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {currentStep.options.map((opt) => (
              <button
                key={opt}
                onClick={() => {
                  setForm({ ...form, [currentStep.field]: opt });
                  if (step < steps.length - 1) {
                    setStep(step + 1);
                  } else {
                    handleSubmit();
                  }
                }}
                className={`w-full text-left px-3 py-2 text-sm rounded-lg border transition-all ${
                  form[currentStep.field] === opt
                    ? "border-[#D4A843] bg-[#D4A843]/10 text-[#1B2A4A]"
                    : "border-gray-200 hover:border-[#D4A843]/50 hover:bg-gray-50 text-gray-700"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          {step > 0 && (
            <button
              onClick={() => setStep(step - 1)}
              className="mt-3 text-xs text-gray-500 hover:text-gray-700"
            >
              &larr; Back
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
