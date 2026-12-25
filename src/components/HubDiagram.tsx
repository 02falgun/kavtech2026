"use client";

import { motion } from "framer-motion";
import BrandMark from "./BrandMark";
import { HUB_ICONS, PROFILE } from "@/data/site";

export default function HubDiagram() {
  const leftNodes = HUB_ICONS.slice(0, 3);
  const rightNodes = HUB_ICONS.slice(3, 6);

  return (
    <section className="cv-auto mx-auto max-w-[1200px] px-4 py-16 sm:py-24">
      <div className="mb-10 text-center">
        <span className="inline-flex rounded-full bg-[#EDF1F4] px-3.5 py-1 text-xs font-semibold text-[#4D585F]">
          End-to-End Focus
        </span>
        <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#0F1B2D] sm:text-[48px]">
          Frontend Craft Meets Backend Rigor.
        </h2>
      </div>

      <div className="hub-dot-grid relative overflow-hidden rounded-[30px] border border-[#E1E7EF] px-5 py-12 sm:px-10 sm:py-16">
        <svg
          className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full lg:block"
          viewBox="0 0 1120 340"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path d="M360 72 C430 72, 460 170, 520 170" stroke="#93C5FD" strokeWidth="2" strokeDasharray="6 6" className="hub-dash" />
          <path d="M360 170 L520 170" stroke="#60A5FA" strokeWidth="2" strokeDasharray="6 6" className="hub-dash" />
          <path d="M360 268 C430 268, 460 170, 520 170" stroke="#93C5FD" strokeWidth="2" strokeDasharray="6 6" className="hub-dash" />
          <path d="M760 72 C690 72, 660 170, 600 170" stroke="#86EFAC" strokeWidth="2" strokeDasharray="6 6" className="hub-dash" />
          <path d="M760 170 L600 170" stroke="#5E9E4A" strokeWidth="2" strokeDasharray="6 6" className="hub-dash" />
          <path d="M760 268 C690 268, 660 170, 600 170" stroke="#86EFAC" strokeWidth="2" strokeDasharray="6 6" className="hub-dash" />
        </svg>

        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1fr_240px_1fr]">
          <div className="relative z-10 grid grid-cols-3 gap-3 lg:grid-cols-1 lg:gap-6">
            {leftNodes.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center gap-2 rounded-[20px] border border-[#E1E7EF] bg-white p-3.5 shadow-[0_10px_28px_rgba(15,27,45,0.06)] lg:ml-auto lg:w-[220px] lg:flex-row lg:gap-3.5"
              >
                <img
                  src={item.src}
                  alt={item.label}
                  width={44}
                  height={44}
                  loading="lazy"
                  className="h-11 w-11 shrink-0 object-contain"
                />
                <span className="text-xs font-bold text-[#0F1B2D] sm:text-sm">{item.label}</span>
              </motion.div>
            ))}
          </div>

          <div className="relative z-10 flex flex-col items-center justify-center py-6">
            <div
              className="pulse-glow pointer-events-none absolute h-44 w-44 rounded-full border border-[#2563EB]/25 bg-blue-400/10"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute h-60 w-60 rounded-full border border-dashed border-[#0F1B2D]/15"
              aria-hidden="true"
            />

            <div className="relative z-10 flex h-32 w-32 flex-col items-center justify-center rounded-full border border-white bg-white shadow-[0_20px_60px_rgba(37,99,235,0.2)]">
              <BrandMark className="h-12 w-12" />
              <span className="mt-1.5 text-[0.72rem] font-extrabold tracking-tight text-[#0F1B2D]">
                {PROFILE.monogram}
              </span>
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-3 gap-3 lg:grid-cols-1 lg:gap-6">
            {rightNodes.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center gap-2 rounded-[20px] border border-[#E1E7EF] bg-white p-3.5 shadow-[0_10px_28px_rgba(15,27,45,0.06)] lg:mr-auto lg:w-[220px] lg:flex-row lg:gap-3.5"
              >
                <img
                  src={item.src}
                  alt={item.label}
                  width={44}
                  height={44}
                  loading="lazy"
                  className="h-11 w-11 shrink-0 object-contain"
                />
                <span className="text-xs font-bold text-[#0F1B2D] sm:text-sm">{item.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
