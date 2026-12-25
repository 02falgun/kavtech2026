"use client";

import { useState } from "react";
import { FaLinkedinIn } from "react-icons/fa6";
import { FiArrowUpRight, FiCheck, FiCode, FiCopy, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { PROFILE } from "@/data/site";

export default function ContactDetailsCard() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <aside className="space-y-5">
      <div className="card-elevated p-7 sm:p-8">
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#2563EB]">
          Direct Details
        </span>
        <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#0F1B2D]">
          {PROFILE.name}
        </h2>
        <p className="mt-1 text-sm font-medium text-[#4D585F]">{PROFILE.currentRoleShort}</p>

        <ul className="mt-6 space-y-4 text-sm">
          <li className="flex items-center justify-between gap-2 rounded-2xl p-2 transition hover:bg-[#F4F8FC]">
            <a href={`mailto:${PROFILE.email}`} className="flex min-w-0 items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#EEF5FF] text-[#2563EB]">
                <FiMail size={18} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#5B6672]">
                  Email
                </span>
                <strong className="mt-0.5 block truncate font-bold text-[#0F1B2D]">
                  {PROFILE.email}
                </strong>
              </span>
            </a>
            <button
              type="button"
              onClick={copyEmail}
              aria-label="Copy email address"
              className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-xl border border-[#E1E7EF] bg-white text-[#4D585F] transition hover:text-[#0F1B2D]"
            >
              {copied ? <FiCheck size={14} className="text-[#5E9E4A]" /> : <FiCopy size={14} />}
            </button>
          </li>

          <li className="flex items-start gap-3 p-2">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#EEF5FF] text-[#2563EB]">
              <FiPhone size={18} aria-hidden="true" />
            </span>
            <a href={PROFILE.phoneHref} className="min-w-0 hover:text-[#2563EB]">
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#5B6672]">
                Phone
              </span>
              <strong className="mt-0.5 block font-bold text-[#0F1B2D]">{PROFILE.phone}</strong>
            </a>
          </li>

          <li className="flex items-start gap-3 p-2">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#EEF9F1] text-[#5E9E4A]">
              <FiMapPin size={18} aria-hidden="true" />
            </span>
            <span>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#5B6672]">
                Location
              </span>
              <strong className="mt-0.5 block font-bold text-[#0F1B2D]">{PROFILE.location}</strong>
            </span>
          </li>

          <li className="flex items-start gap-3 p-2">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#F4F0FF] text-violet-700">
              <FiCode size={18} aria-hidden="true" />
            </span>
            <span>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#5B6672]">
                Focus Stack
              </span>
              <strong className="mt-0.5 block font-bold text-[#0F1B2D]">
                React · Node.js · PostgreSQL
              </strong>
            </span>
          </li>
        </ul>

        <div className="mt-6 flex flex-wrap gap-2 border-t border-[#E1E7EF] pt-5">
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#0F1B2D] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#2563EB]"
          >
            <FaLinkedinIn size={13} aria-hidden="true" />
            LinkedIn
          </a>
          <a
            href={PROFILE.leetcodeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#E1E7EF] bg-[#F4F8FC] px-4 py-2.5 text-xs font-semibold text-[#0F1B2D] transition hover:bg-[#EDF1F4]"
          >
            LeetCode
            <FiArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="rounded-[24px] bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] p-7 text-white shadow-[0_18px_48px_rgba(37,99,235,0.28)]">
        <strong className="block text-lg font-bold">Open to meaningful engineering work</strong>
        <p className="mt-2 text-sm leading-relaxed text-blue-100">
          Reach out for SDE internships, full-stack projects, or product collaborations. I typically reply within a day.
        </p>
      </div>
    </aside>
  );
}
