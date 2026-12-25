"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { FiCheckCircle, FiLoader, FiMail, FiRefreshCw, FiSend } from "react-icons/fi";
import { PROFILE } from "@/data/site";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot

  const [captchaQuestion, setCaptchaQuestion] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [loadingCaptcha, setLoadingCaptcha] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [receipt, setReceipt] = useState<{
    referenceId: string;
    deliveredVia: "email" | "client-fallback" | "honeypot";
  } | null>(null);

  const loadCaptcha = useCallback(async () => {
    setLoadingCaptcha(true);
    try {
      const res = await fetch("/api/captcha", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as {
        ok?: boolean;
        question?: string;
        token?: string;
      };
      if (data.ok && data.question && data.token) {
        setCaptchaQuestion(data.question);
        setCaptchaToken(data.token);
        setCaptchaAnswer("");
      }
    } finally {
      setLoadingCaptcha(false);
    }
  }, []);

  useEffect(() => {
    void loadCaptcha();
  }, [loadCaptcha]);

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `${receipt ? `[${receipt.referenceId}] ` : ""}${subject || "Portfolio Inquiry"}`
  )}&body=${encodeURIComponent(
    [
      "Hi Kavya,",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      "",
      message,
    ].join("\n")
  )}`;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);
    const nextErrors: Record<string, string> = {};

    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = "Please enter your name.";
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = "Please share at least a short sentence (10+ characters).";
    }
    if (!captchaAnswer.trim()) {
      nextErrors.captcha = "Please solve the quick human check.";
    }
    if (!consent) {
      nextErrors.consent = "Please confirm the privacy policy to continue.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setFormError("Please fix the highlighted fields before sending.");
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          captchaToken,
          captchaAnswer,
          consent,
          website,
        }),
      });

      const data = (await res.json()) as {
        ok: boolean;
        referenceId?: string;
        deliveredVia?: "email" | "client-fallback" | "honeypot";
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!res.ok || !data.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setFormError(data.error || "Something went wrong. Please try again.");
        if (data.fieldErrors?.captcha) {
          void loadCaptcha();
        }
        return;
      }

      setReceipt({
        referenceId: data.referenceId || "KKT-MESSAGE",
        deliveredVia: data.deliveredVia || "client-fallback",
      });
    } catch {
      setFormError(`Network error while sending. Please email ${PROFILE.email} directly.`);
    } finally {
      setSubmitting(false);
    }
  };

  if (receipt) {
    const emailSent = receipt.deliveredVia === "email";
    return (
      <div className="card-elevated p-8 text-center sm:p-10">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#EEF9F1] text-[#5E9E4A]">
          <FiCheckCircle size={28} aria-hidden="true" />
        </span>
        <span className="mt-4 inline-flex rounded-full bg-[#EDF1F4] px-3 py-1 font-mono text-xs font-bold text-[#0F1B2D]">
          Ref: {receipt.referenceId}
        </span>
        <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#0F1B2D] sm:text-3xl">
          {emailSent ? `Thank you, ${name.trim()}!` : `Message ready, ${name.trim()}!`}
        </h2>
        <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-[#4D585F]">
          {emailSent
            ? "Your message has been delivered. I read every message and reply personally."
            : `Your message passed verification. Click below to send it directly through your email app to ${PROFILE.email} so it lands in my inbox immediately.`}
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
          >
            <FiMail size={15} aria-hidden="true" />
            {emailSent ? "Send a copy via email" : "Send via email app"}
          </a>
          <button
            type="button"
            onClick={() => {
              setReceipt(null);
              setName("");
              setEmail("");
              setSubject("");
              setMessage("");
              setConsent(false);
              void loadCaptcha();
            }}
            className="cursor-pointer rounded-full border border-[#E1E7EF] bg-[#F4F8FC] px-6 py-3 text-sm font-semibold text-[#0F1B2D] transition hover:bg-[#EDF1F4]"
          >
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="card-elevated p-6 sm:p-9">
      <h2 className="text-2xl font-bold tracking-tight text-[#0F1B2D]">Reach me directly</h2>
      <p className="mt-1.5 text-sm text-[#4D585F]">
        Use this form for roles, projects, or collaboration. I read every message and reply personally.
      </p>

      {/* Hidden anti-spam honeypot */}
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="mb-1.5 block text-sm font-semibold text-[#0F1B2D]">
              Name <span className="text-rose-500">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={100}
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={Boolean(fieldErrors.name)}
              placeholder="Your name"
              className="w-full rounded-2xl border-[#E1E7EF] bg-[#F4F8FC] px-4 py-3 text-sm text-[#0F1B2D] focus:border-[#2563EB] focus:bg-white focus:ring-[#2563EB]"
            />
            {fieldErrors.name && (
              <p className="mt-1 text-xs font-medium text-rose-600">{fieldErrors.name}</p>
            )}
          </div>

          <div>
            <label htmlFor="contact-email" className="mb-1.5 block text-sm font-semibold text-[#0F1B2D]">
              Email <span className="text-rose-500">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={160}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(fieldErrors.email)}
              placeholder="you@example.com"
              className="w-full rounded-2xl border-[#E1E7EF] bg-[#F4F8FC] px-4 py-3 text-sm text-[#0F1B2D] focus:border-[#2563EB] focus:bg-white focus:ring-[#2563EB]"
            />
            {fieldErrors.email && (
              <p className="mt-1 text-xs font-medium text-rose-600">{fieldErrors.email}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-semibold text-[#0F1B2D]">
            Subject <span className="text-xs font-normal text-[#6B7A8C]">(optional)</span>
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            autoComplete="off"
            maxLength={140}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Internship opportunity, freelance build, or quick question"
            className="w-full rounded-2xl border-[#E1E7EF] bg-[#F4F8FC] px-4 py-3 text-sm text-[#0F1B2D] focus:border-[#2563EB] focus:bg-white focus:ring-[#2563EB]"
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor="contact-message" className="text-sm font-semibold text-[#0F1B2D]">
              Message <span className="text-rose-500">*</span>
            </label>
            <span className="text-[0.7rem] text-[#6B7A8C] tabular-nums">{message.length} / 3000</span>
          </div>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            maxLength={3000}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            aria-invalid={Boolean(fieldErrors.message)}
            placeholder="Share details about the role, project, or collaboration."
            className="w-full rounded-2xl border-[#E1E7EF] bg-[#F4F8FC] px-4 py-3 text-sm text-[#0F1B2D] focus:border-[#2563EB] focus:bg-white focus:ring-[#2563EB]"
          />
          {fieldErrors.message && (
            <p className="mt-1 text-xs font-medium text-rose-600">{fieldErrors.message}</p>
          )}
        </div>

        {/* Server-verified signed math challenge */}
        <div className="rounded-2xl border border-[#E1E7EF] bg-[#F4F8FC] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="contact-captcha" className="text-sm font-semibold text-[#0F1B2D]">
              Human check:{" "}
              <span className="rounded-lg bg-white px-2.5 py-0.5 font-mono text-[#2563EB] shadow-xs">
                {captchaQuestion || "..."}
              </span>{" "}
              <span className="text-rose-500">*</span>
            </label>
            <button
              type="button"
              onClick={() => void loadCaptcha()}
              disabled={loadingCaptcha}
              className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#4D585F] hover:text-[#0F1B2D]"
            >
              <FiRefreshCw size={12} className={loadingCaptcha ? "animate-spin" : ""} aria-hidden="true" />
              New check
            </button>
          </div>
          <input
            id="contact-captcha"
            name="captcha"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            required
            value={captchaAnswer}
            onChange={(e) => setCaptchaAnswer(e.target.value)}
            aria-invalid={Boolean(fieldErrors.captcha)}
            placeholder="Enter the sum"
            className="mt-3 w-full max-w-[180px] rounded-xl border-[#E1E7EF] bg-white px-3.5 py-2 text-sm text-[#0F1B2D] focus:border-[#2563EB] focus:ring-[#2563EB]"
          />
          {fieldErrors.captcha && (
            <p className="mt-1.5 text-xs font-medium text-rose-600">{fieldErrors.captcha}</p>
          )}
        </div>

        <div>
          <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[#4D585F]">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              aria-invalid={Boolean(fieldErrors.consent)}
              className="mt-0.5 h-4 w-4 rounded border-[#CBD5E1] text-[#2563EB] focus:ring-[#2563EB]"
            />
            <span>
              I understand this message will only be used to reply to my inquiry in line with the{" "}
              <Link href="/privacy-policy" className="font-semibold text-[#2563EB] underline hover:text-[#1D4ED8]">
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {fieldErrors.consent && (
            <p className="mt-1 text-xs font-medium text-rose-600">{fieldErrors.consent}</p>
          )}
        </div>

        {formError && (
          <p
            role="alert"
            className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700"
          >
            {formError}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-4 pt-1">
          <span className="cta-halo-dark">
            <button
              type="submit"
              disabled={submitting || !captchaToken}
              className="cta-blue-gloss inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting ? (
                <>
                  <FiLoader size={15} className="animate-spin" aria-hidden="true" />
                  Sending...
                </>
              ) : (
                <>
                  Send Secure Message
                  <FiSend size={14} aria-hidden="true" />
                </>
              )}
            </button>
          </span>
          <span className="text-xs text-[#5B6672]">
            Or email{" "}
            <a href={`mailto:${PROFILE.email}`} className="font-semibold text-[#0F1B2D] underline">
              {PROFILE.email}
            </a>
          </span>
        </div>
      </div>
    </form>
  );
}
