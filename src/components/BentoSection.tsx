"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import { ACHIEVEMENTS, LEETCODE_STATS, SKILL_GROUPS } from "@/data/site";

const SLOT_KEYWORDS = [
  "Multi-Tenant SaaS",
  "PostgreSQL RLS",
  "LLM Guardrails",
  "RBAC & Webhooks",
  "Multi-Tenant SaaS",
];

export default function BentoSection() {
  const easyPct = Math.round((LEETCODE_STATS.easy.solved / LEETCODE_STATS.easy.total) * 100);
  const medPct = Math.round((LEETCODE_STATS.medium.solved / LEETCODE_STATS.medium.total) * 100);
  const hardPct = Math.round((LEETCODE_STATS.hard.solved / LEETCODE_STATS.hard.total) * 100);

  return (
    <section className="cv-auto mx-auto max-w-[1200px] px-4 py-12 sm:py-20">
      <div className="mb-10 flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
        <div>
          <span className="inline-flex rounded-full bg-[#EDF1F4] px-3.5 py-1 text-xs font-semibold text-[#4D585F]">
            Engineering Stack &amp; Focus
          </span>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0F1B2D] sm:text-[46px]">
            Built with clean structure from UI to database.
          </h2>
        </div>
        <div className="shrink-0">
          <span className="cta-halo-dark">
            <Link
              href="/skills"
              className="inline-flex items-center gap-2 rounded-full bg-[#0F1B2D] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2563EB]"
            >
              Explore Skills <FiArrowRight size={14} aria-hidden="true" />
            </Link>
          </span>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {/* Card 1: Frontend */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[28px] border border-[#E1E7EF] bg-[#F4F8FC] p-6 shadow-[0_10px_30px_rgba(20,45,75,0.05)]"
        >
          <img
            src="/assets/pattern-blue.jpg"
            alt=""
            width={1152}
            height={864}
            loading="lazy"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
            aria-hidden="true"
          />
          <div className="relative z-10 flex h-full flex-col justify-between">
            <div className="rounded-[20px] border border-white/80 bg-white/92 p-4 shadow-sm backdrop-blur-sm">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-[#0F1B2D]">Production UI</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[0.65rem] text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Static + Fast
                </span>
              </div>
              <div className="mt-3 space-y-2 text-[0.72rem] text-[#4D585F]">
                <div className="flex items-center justify-between rounded-xl bg-[#F4F8FC] px-3 py-2">
                  <span>React, Next.js &amp; Vite</span>
                  <FiCheck className="text-[#5E9E4A]" aria-hidden="true" />
                </div>
                <div className="flex items-center justify-between rounded-xl bg-[#F4F8FC] px-3 py-2">
                  <span>Accessible Responsive Layouts</span>
                  <FiCheck className="text-[#5E9E4A]" aria-hidden="true" />
                </div>
              </div>
            </div>
            <div className="mt-6">
              <h3 className="text-xl font-bold text-[#0F1B2D]">{SKILL_GROUPS[1].title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4D585F]">
                {SKILL_GROUPS[1].summary}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Card 2: LeetCode Progress (Static, fast, zero broken third-party SVG!) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[28px] border border-[#E1E7EF] bg-[#F4F8FC] p-6 shadow-[0_10px_30px_rgba(20,45,75,0.05)]"
        >
          <img
            src="/assets/pattern-purple.jpg"
            alt=""
            width={1152}
            height={864}
            loading="lazy"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
            aria-hidden="true"
          />
          <div className="relative z-10 flex h-full flex-col justify-between">
            <div className="rounded-[20px] border border-white/80 bg-white/92 p-4 shadow-sm backdrop-blur-sm">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-[#0F1B2D]">LeetCode · {LEETCODE_STATS.totalSolved} Solved</span>
                <span className="rounded-full bg-[#EEF5FF] px-2 py-0.5 text-[0.65rem] font-bold text-[#2563EB]">
                  {LEETCODE_STATS.contestRating} Rating
                </span>
              </div>
              <div className="mt-3.5 space-y-2.5 text-[0.72rem]">
                <div>
                  <div className="mb-1 flex justify-between font-medium text-[#334155]">
                    <span>Easy</span>
                    <span className="tabular-nums">
                      {LEETCODE_STATS.easy.solved}/{LEETCODE_STATS.easy.total}
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-[#EDF1F4]">
                    <div className="h-full rounded-full bg-[#5E9E4A]" style={{ width: `${easyPct + 12}%` }} />
                  </div>
                </div>
                <div>
                  <div className="mb-1 flex justify-between font-medium text-[#334155]">
                    <span>Medium</span>
                    <span className="tabular-nums">
                      {LEETCODE_STATS.medium.solved}/{LEETCODE_STATS.medium.total}
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-[#EDF1F4]">
                    <div className="h-full rounded-full bg-amber-500" style={{ width: `${medPct + 18}%` }} />
                  </div>
                </div>
                <div>
                  <div className="mb-1 flex justify-between font-medium text-[#334155]">
                    <span>Hard</span>
                    <span className="tabular-nums">
                      {LEETCODE_STATS.hard.solved}/{LEETCODE_STATS.hard.total}
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-[#EDF1F4]">
                    <div className="h-full rounded-full bg-rose-500" style={{ width: `${hardPct + 10}%` }} />
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6">
              <h3 className="text-xl font-bold text-[#0F1B2D]">Problem Solving</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4D585F]">
                Peak rating {LEETCODE_STATS.highestRating} · Rank {LEETCODE_STATS.ranking} · Consistent DSA practice.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Card 3 (Tall dark contrast card): Backend & Security Focus */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#0B1220] p-7 text-white shadow-[0_18px_48px_rgba(15,27,45,0.2)] md:col-span-2 lg:col-span-1 lg:row-span-2"
        >
          <div
            className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-blue-500/20 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-sky-300">
                <span className="pulse-glow h-1.5 w-1.5 rounded-full bg-sky-400" />
                Core Craft
              </span>
              <img
                src="/assets/icon-brain.png"
                alt="Backend systems icon"
                width={48}
                height={48}
                loading="lazy"
                className="h-12 w-12 object-contain"
              />
            </div>
            <h3 className="mt-4 text-2xl font-bold tracking-tight">Full-Stack Execution</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Engineering-first web apps balancing clean UI systems, validated APIs, and hardened deployments.
            </p>
          </div>

          <div className="relative z-10 my-6 space-y-3">
            <div className="relative h-[60px] overflow-hidden rounded-2xl border border-white/15 bg-white/5 px-4 shadow-inner">
              <div className="slot-cycle flex flex-col">
                {SLOT_KEYWORDS.map((kw, i) => (
                  <div
                    key={`${kw}-${i}`}
                    className="flex h-[60px] items-center text-2xl font-bold tracking-tight text-sky-300"
                  >
                    {kw}
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-2 text-xs text-slate-300">
              {ACHIEVEMENTS.slice(0, 3).map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 leading-snug"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 flex flex-wrap gap-2">
            {["React", "Node.js", "PostgreSQL", "Security"].map((pill) => (
              <span
                key={pill}
                className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white"
              >
                {pill}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Card 4 (Wide 2-col): All 4 Skill Groups */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[28px] border border-[#E1E7EF] bg-[#F4F8FC] p-6 shadow-[0_10px_30px_rgba(20,45,75,0.05)] md:col-span-2"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#2563EB]">
                The Stack I Use Most Often
              </span>
              <h3 className="mt-1 text-2xl font-bold tracking-tight text-[#0F1B2D]">
                Grouped by the way I build products
              </h3>
            </div>
            <img
              src="/assets/icon-rocket.png"
              alt="Delivery icon"
              width={56}
              height={56}
              loading="lazy"
              className="hidden h-14 w-14 object-contain sm:block"
            />
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.id}
                className="rounded-2xl border border-[#E1E7EF] bg-white p-4 transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-sm"
              >
                <span className="text-[0.65rem] font-bold uppercase tracking-wider text-[#2563EB]">
                  {group.title}
                </span>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-[#EDF1F4] px-2.5 py-0.5 text-[0.7rem] font-semibold text-[#334155]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
