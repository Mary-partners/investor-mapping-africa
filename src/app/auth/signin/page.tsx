"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SignInPage() {
  const [mode, setMode] = useState<"signin" | "register">("signin");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    company: "",
    role: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const endpoint = mode === "signin" ? "/api/auth/login" : "/api/auth/register";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong");
        return;
      }

      // Store user in localStorage
      localStorage.setItem("user", JSON.stringify(data.user));
      router.push("/programs");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-[#D4A843] rounded-lg flex items-center justify-center font-bold text-[#1B2A4A] text-lg mx-auto">
            CFO
          </div>
          <h1 className="text-2xl font-bold text-[#1B2A4A] mt-4">
            {mode === "signin" ? "Sign in to access" : "Create your account"}
          </h1>
          <p className="text-sm text-gray-600 mt-2">
            Access the African Venture Ecosystem Intelligence platform
          </p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          {/* Mode Toggle */}
          <div className="flex border border-gray-200 rounded-lg mb-6 overflow-hidden">
            <button
              onClick={() => setMode("signin")}
              className={`flex-1 py-2 text-sm font-medium ${
                mode === "signin"
                  ? "bg-[#1B2A4A] text-white"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setMode("register")}
              className={`flex-1 py-2 text-sm font-medium ${
                mode === "register"
                  ? "bg-[#1B2A4A] text-white"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              Register
            </button>
          </div>

          {error && (
            <div className="bg-red-50 text-red-700 text-sm px-4 py-2 rounded-lg mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "register" && (
              <div>
                <label className="text-sm font-medium text-gray-700">Full Name *</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-1 w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#D4A843] focus:border-transparent outline-none"
                  placeholder="John Doe"
                />
              </div>
            )}

            <div>
              <label className="text-sm font-medium text-gray-700">Email *</label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-1 w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#D4A843] focus:border-transparent outline-none"
                placeholder="you@company.com"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">Password *</label>
              <input
                required
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="mt-1 w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#D4A843] focus:border-transparent outline-none"
                placeholder="Min 6 characters"
                minLength={6}
              />
            </div>

            {mode === "register" && (
              <>
                <div>
                  <label className="text-sm font-medium text-gray-700">Company / Startup</label>
                  <input
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className="mt-1 w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#D4A843] focus:border-transparent outline-none"
                    placeholder="Your company name"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Your Role</label>
                  <select
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                    className="mt-1 w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#D4A843] focus:border-transparent outline-none"
                  >
                    <option value="">Select your role...</option>
                    <option>Founder / CEO</option>
                    <option>Investor / VC</option>
                    <option>Ecosystem Builder</option>
                    <option>Advisor / Consultant</option>
                    <option>Researcher</option>
                    <option>Other</option>
                  </select>
                </div>
              </>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#D4A843] text-[#1B2A4A] py-3 rounded-lg font-semibold text-sm hover:bg-[#D4A843]/90 transition-colors disabled:opacity-50"
            >
              {loading
                ? "Please wait..."
                : mode === "signin"
                ? "Sign In"
                : "Create Account"}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-gray-500 mt-4">
          By continuing, you agree to share your information with CFO Innovation Partners
          for ecosystem intelligence purposes.
        </p>
      </div>
    </div>
  );
}
