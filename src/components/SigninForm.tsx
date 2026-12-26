"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FiArrowLeft, FiEye, FiEyeOff, FiLoader, FiLock, FiShield, FiTerminal } from "react-icons/fi";
import BrandMark from "./BrandMark";

export default function SigninForm({
  configured,
  mfaEnabled,
}: {
  configured: boolean;
  mfaEnabled: boolean;
}) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [totp, setTotp] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [needsMfa, setNeedsMfa] = useState(mfaEnabled);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, totp }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        mfaRequired?: boolean;
      };

      if (!res.ok || !data.ok) {
        if (data.mfaRequired) setNeedsMfa(true);
        setError(data.error || "Sign in failed.");
        return;
      }

      router.replace("/console");
      router.refresh();
    } catch {
      setError("Network error while signing in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="rounded-[28px] border border-white/90 bg-white/95 p-7 shadow-[0_24px_64px_rgba(15,27,45,0.16)] backdrop-blur-xl sm:p-9">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <BrandMark className="h-9 w-9" />
          <div>
            <strong className="block text-base font-extrabold tracking-tight text-[#0F1B2D]">
              Portfolio Console
            </strong>
            <span className="block text-[11px] font-medium text-[#5B6672]">
              Private Admin Access
            </span>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF5FF] px-2.5 py-1 text-[11px] font-bold text-[#2563EB]">
          <FiLock size={11} aria-hidden="true" />
          Protected
        </span>
      </div>

      {!configured && (
        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
          <div className="flex items-center gap-2 font-bold">
            <FiTerminal size={14} aria-hidden="true" />
            First-time setup required
          </div>
          <p className="mt-1.5">
            No console credentials are configured in environment variables yet. Run{" "}
            <code className="rounded bg-white px-1.5 py-0.5 font-mono font-semibold">
              npm run auth:setup
            </code>{" "}
            to generate your hashed password, session secret, and optional TOTP MFA key, then add
            them to <code className="font-mono font-semibold">.env.local</code>.
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label htmlFor="signin-email" className="mb-1.5 block text-sm font-semibold text-[#0F1B2D]">
            Login ID or Email
          </label>
          <input
            id="signin-email"
            name="email"
            type="text"
            autoComplete="username"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter login ID or email"
            className="w-full rounded-2xl border-[#E1E7EF] bg-[#F4F8FC] px-4 py-3 text-sm text-[#0F1B2D] focus:border-[#2563EB] focus:bg-white focus:ring-[#2563EB]"
          />
        </div>

        <div>
          <label
            htmlFor="signin-password"
            className="mb-1.5 block text-sm font-semibold text-[#0F1B2D]"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="signin-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full rounded-2xl border-[#E1E7EF] bg-[#F4F8FC] px-4 py-3 pr-11 text-sm text-[#0F1B2D] focus:border-[#2563EB] focus:bg-white focus:ring-[#2563EB]"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#5B6672] hover:text-[#0F1B2D]"
            >
              {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
            </button>
          </div>
        </div>

        {needsMfa && (
          <div>
            <label
              htmlFor="signin-totp"
              className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-[#0F1B2D]"
            >
              <FiShield size={14} className="text-[#5E9E4A]" aria-hidden="true" />
              6-digit MFA Code
            </label>
            <input
              id="signin-totp"
              name="totp"
              type="text"
              inputMode="numeric"
              pattern="[0-9]{6}"
              maxLength={6}
              autoComplete="one-time-code"
              required
              value={totp}
              onChange={(e) => setTotp(e.target.value.replace(/\D/g, "").slice(0, 6))}
              placeholder="123456"
              className="w-full rounded-2xl border-[#E1E7EF] bg-[#F4F8FC] px-4 py-3 font-mono text-base tracking-[0.28em] text-[#0F1B2D] focus:border-[#2563EB] focus:bg-white focus:ring-[#2563EB]"
            />
          </div>
        )}

        {error && (
          <p
            role="alert"
            className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting || !configured}
          className="cta-blue-gloss inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? (
            <>
              <FiLoader size={15} className="animate-spin" aria-hidden="true" />
              Verifying...
            </>
          ) : (
            "Sign in to Console"
          )}
        </button>
      </form>

      <div className="mt-6 flex items-center justify-between border-t border-[#E1E7EF] pt-4 text-xs text-[#5B6672]">
        <Link
          href="/"
          className="inline-flex items-center gap-1 font-semibold text-[#334155] hover:text-[#2563EB]"
        >
          <FiArrowLeft size={13} aria-hidden="true" />
          Back to portfolio
        </Link>
        <span>Rate-limited · HttpOnly</span>
      </div>
    </div>
  );
}
