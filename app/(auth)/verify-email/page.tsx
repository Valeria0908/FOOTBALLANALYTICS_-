
"use client";

import { useState } from "react";
import Link from "next/link";

export default function VerifyEmailPage() {
  const [email, setEmail] = useState("you@example.com");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleResend() {
    setLoading(true);
    setSent(false);

    // Demo: simulate sending an email
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1000);
  }

  return (
    <div className="w-full rounded-2xl border border-[#29394A] bg-[#0E1722] p-8 text-[#F3F6F9] shadow-2xl">
      <div className="mb-8 text-center">
        <div className="mb-5 text-3xl font-bold">
          <span className="text-[#9BE33D]">Football</span> Analytics
        </div>

        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#9BE33D]/10 text-3xl">
          ✉
        </div>

        <h1 className="text-2xl font-semibold">Check your email</h1>

        <p className="mt-3 text-sm leading-6 text-[#91A0B2]">
          We have sent a verification link to:
        </p>

        <p className="mt-2 font-medium text-[#F3F6F9]">{email}</p>
      </div>

      {sent && (
        <div className="mb-5 rounded-lg border border-[#36C978]/30 bg-[#36C978]/10 p-3 text-center text-sm text-[#36C978]">
          Verification email sent successfully!
        </div>
      )}

      <div className="space-y-4">
        <button
          type="button"
          onClick={handleResend}
          disabled={loading}
          className="w-full rounded-lg bg-[#9BE33D] py-3 text-sm font-semibold text-[#080E16] transition hover:bg-[#b0f45b] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Sending..." : "Resend verification email"}
        </button>

        <Link
          href="/login"
          className="block text-center text-sm text-[#9BE33D] hover:underline"
        >
          ← Back to sign in
        </Link>
      </div>

      <p className="mt-6 text-center text-xs leading-5 text-[#64748B]">
        Didn't receive the email? Check your spam folder or try again.
      </p>
    </div>
  );
}
