
"use client";

import { useState } from "react";
import Link from "next/link";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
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

    setError("");
    setSuccess(true);
  }

  return (
    <div className="w-full rounded-2xl border border-[#29394A] bg-[#0E1722] p-8 text-[#F3F6F9] shadow-2xl">
      <div className="mb-8 text-center">
        <div className="mb-4 text-3xl font-bold">
          <span className="text-[#9BE33D]">Football</span> Analytics
        </div>

        {success ? (
          <>
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#36C978]/10 text-2xl text-[#36C978]">
              ✓
            </div>

            <h1 className="text-2xl font-semibold">Password updated!</h1>

            <p className="mt-2 text-sm text-[#91A0B2]">
              Your password has been updated successfully.
            </p>
          </>
        ) : (
          <>
            <h1 className="text-2xl font-semibold">Create new password</h1>

            <p className="mt-2 text-sm text-[#91A0B2]">
              Choose a new password for your account.
            </p>
          </>
        )}
      </div>

      {!success && (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium">
              New password
            </label>

            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              required
              minLength={8}
              className="w-full rounded-lg border border-[#29394A] bg-[#142131] px-4 py-3 text-sm text-[#F3F6F9] outline-none placeholder:text-[#64748B] focus:border-[#9BE33D]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Confirm new password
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

          {error && (
            <p className="text-sm text-[#EF5350]">{error}</p>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-[#9BE33D] py-3 text-sm font-semibold text-[#080E16] transition hover:bg-[#b0f45b]"
          >
            Update password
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
