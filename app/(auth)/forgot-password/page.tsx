
"use client";

import { useState } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    setError("");
    setSubmitted(true);
  }

  return (
    <div className="w-full rounded-2xl border border-[#29394A] bg-[#0E1722] p-8 text-[#F3F6F9] shadow-2xl">
      <div className="mb-8 text-center">
        <div className="mb-4 text-3xl font-bold">
          <span className="text-[#9BE33D]">Football</span> Analytics
        </div>

        {submitted ? (
          <>
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#36C978]/10 text-2xl text-[#36C978]">
              ✓
            </div>

            <h1 className="text-2xl font-semibold">Check your email</h1>

            <p className="mt-3 text-sm leading-6 text-[#91A0B2]">
              If an account exists for {email}, you will receive
              instructions to reset your password.
            </p>
          </>
        ) : (
          <>
            <h1 className="text-2xl font-semibold">Forgot password?</h1>

            <p className="mt-2 text-sm text-[#91A0B2]">
              Enter your email and we will send you a reset link.
            </p>
          </>
        )}
      </div>

      {!submitted && (
        <form onSubmit={handleSubmit} className="space-y-5">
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
              className="w-full rounded-lg border border-[#29394A] bg-[#142131] px-4 py-3 text-sm text-[#F3F6F9] outline-none placeholder:text-[#64748B] focus:border-[#9BE33D]"
            />

            {error && (
              <p className="mt-2 text-xs text-[#EF5350]">{error}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#9BE33D] py-3 text-sm font-semibold text-[#080E16] transition hover:bg-[#b0f45b]"
          >
            Send reset link
          </button>
        </form>
      )}

      <div className="mt-6 text-center">
        <Link
          href="/login"
          className="text-sm text-[#9BE33D] hover:underline"
        >
          ← Back to sign in
        </Link>
      </div>
    </div>
  );
}
