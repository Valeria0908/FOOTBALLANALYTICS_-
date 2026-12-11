
"use client";

import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [error, setError] = useState("");
const [loading, setLoading] = useState(false);

function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();

  const normalizedEmail = email.trim();

  if (!normalizedEmail) {
    setError("Please enter your email address.");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    setError("Please enter a valid email address.");
    return;
  }

  if (!password) {
    setError("Please enter your password.");
    return;
  }

  setError("");
  setLoading(true);

  // Demo only: no real authentication yet.
  setTimeout(() => {
    setLoading(false);
    setError("Authentication API is not connected yet.");
  }, 1000);
}


  return (
    <div className="w-full rounded-2xl border border-[#29394A] bg-[#0E1722] p-8 text-[#F3F6F9] shadow-2xl">
      <div className="mb-8 text-center">
        <div className="mb-4 text-3xl font-bold tracking-tight">
          <span className="text-[#9BE33D]">Football</span> Analytics
        </div>

        <h1 className="text-2xl font-semibold">Welcome back</h1>

        <p className="mt-2 text-sm text-[#91A0B2]">
          Sign in to your account to continue
        </p>
      </div>

      <form
  onSubmit={handleSubmit}
  noValidate
  className="space-y-5"
>
        <div>
          <label className="mb-2 block text-sm font-medium">
            Email address
          </label>

          <input
            type="email"
            value={email}
onChange={(e) => {
  setEmail(e.target.value);
  setError("");
}}
            placeholder="you@example.com"
            required
            className="w-full rounded-lg border border-[#29394A] bg-[#142131] px-4 py-3 text-sm outline-none transition placeholder:text-[#64748B] focus:border-[#9BE33D]"
          />
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className="text-sm font-medium">Password</label>

            <Link
              href="/forgot-password"
              className="text-xs text-[#9BE33D] hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
onChange={(e) => {
  setPassword(e.target.value);
  setError("");
}}
              placeholder="Enter your password"
              required
              className="w-full rounded-lg border border-[#29394A] bg-[#142131] px-4 py-3 pr-20 text-sm outline-none transition placeholder:text-[#64748B] focus:border-[#9BE33D]"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-[#9BE33D] hover:underline"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <label className="flex cursor-pointer items-center gap-2 text-sm text-[#91A0B2]">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="accent-[#9BE33D]"
          />
          Remember me
        </label>
        {error && (
  <div
    role="alert"
    className="rounded-lg border border-[#EF5350]/30 bg-[#EF5350]/10 p-3 text-sm text-[#EF5350]"
  >
    {error}
  </div>
)}

        <button
  type="submit"
  disabled={loading}
  className="w-full rounded-lg bg-[#9BE33D] py-3 text-sm font-semibold text-[#080E16] transition hover:bg-[#b0f45b] disabled:cursor-not-allowed disabled:opacity-60"
>
  {loading ? "Signing in..." : "Sign in"}
</button>
      </form>

      <p className="mt-6 text-center text-xs text-[#91A0B2]">
        Access is currently invitation-only.
      </p>
    </div>
  );
}
