
"use client";

import { useState } from "react";
import Link from "next/link";

export default function InvitePage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!acceptedTerms) {
      setError("Please accept the Terms and Privacy Policy.");
      return;
    }

    setError("");
    setSuccess(true);
  }

  return (
    <div className="w-full rounded-2xl border border-[#29394A] bg-[#0E1722] p-8 text-[#F3F6F9] shadow-2xl">
      <div className="mb-8 text-center">
        <div className="mb-4 text-3xl font-bold">
          <span className="text-[#9BE33D]">Football</span> Analytics
        </div>

        <h1 className="text-2xl font-semibold">
          Create your account
        </h1>

        <p className="mt-2 text-sm text-[#91A0B2]">
          You have been invited to join the platform.
        </p>
      </div>

      {success ? (
        <div className="space-y-4 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#36C978]/10 text-2xl text-[#36C978]">
            ✓
          </div>

          <h2 className="text-lg font-semibold">
            Account created successfully!
          </h2>

          <p className="text-sm text-[#91A0B2]">
            Your registration request has been completed in demo mode.
          </p>

          <Link
            href="/login"
            className="block w-full rounded-lg bg-[#9BE33D] py-3 text-sm font-semibold text-[#080E16] hover:bg-[#b0f45b]"
          >
            Go to sign in
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Full name
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              required
              className="w-full rounded-lg border border-[#29394A] bg-[#142131] px-4 py-3 text-sm text-[#F3F6F9] outline-none placeholder:text-[#64748B] focus:border-[#9BE33D]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Email address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className="w-full rounded-lg border border-[#29394A] bg-[#142131] px-4 py-3 text-sm text-[#F3F6F9] outline-none placeholder:text-[#64748B] focus:border-[#9BE33D]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Password
            </label>

            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              minLength={8}
              required
              className="w-full rounded-lg border border-[#29394A] bg-[#142131] px-4 py-3 text-sm text-[#F3F6F9] outline-none placeholder:text-[#64748B] focus:border-[#9BE33D]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Confirm password
            </label>

            <input
              type={showPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Repeat your password"
              required
              className="w-full rounded-lg border border-[#29394A] bg-[#142131] px-4 py-3 text-sm text-[#F3F6F9] outline-none placeholder:text-[#64748B] focus:border-[#9BE33D]"
            />
          </div>

          <label className="flex cursor-pointer items-center gap-2 text-sm text-[#91A0B2]">
            <input
              type="checkbox"
              checked={showPassword}
              onChange={(e) => setShowPassword(e.target.checked)}
              className="accent-[#9BE33D]"
            />
            Show passwords
          </label>

          <label className="flex cursor-pointer items-start gap-2 text-sm text-[#91A0B2]">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
              className="mt-1 accent-[#9BE33D]"
            />
            <span>
              I agree to the{" "}
              <Link href="/terms" className="text-[#9BE33D] hover:underline">
                Terms
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="text-[#9BE33D] hover:underline">
                Privacy Policy
              </Link>
            </span>
          </label>

          {error && (
            <p className="text-sm text-[#EF5350]">{error}</p>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-[#9BE33D] py-3 text-sm font-semibold text-[#080E16] transition hover:bg-[#b0f45b]"
          >
            Create account
          </button>
        </form>
      )}

      <p className="mt-6 text-center text-xs text-[#91A0B2]">
        Already have an account?{" "}
        <Link href="/login" className="text-[#9BE33D] hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
