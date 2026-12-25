"use client";

import { motion } from "framer-motion";
import Navbar from "./Navbar";

export default function InnerHero({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="relative overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-32">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src="/assets/hero-sky.jpg"
          alt=""
          width={1344}
          height={756}
          fetchPriority="high"
          className="h-full w-full object-cover object-top"
        />
        <img
          src="/assets/cloud-1.png"
          alt=""
          width={800}
          height={449}
          className="cloud-loop-1 pointer-events-none absolute -left-[6%] top-12 w-[320px] opacity-90 sm:w-[420px]"
        />
        <img
          src="/assets/cloud-3.png"
          alt=""
          width={800}
          height={600}
          className="cloud-loop-2 pointer-events-none absolute -right-[4%] top-8 w-[260px] opacity-85 sm:w-[380px]"
        />
        <div className="hero-floor-fade absolute inset-x-0 bottom-0 h-28" />
      </div>

      <Navbar />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex rounded-full border border-white/80 bg-white/75 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB] shadow-sm backdrop-blur-md"
        >
          {eyebrow}
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 text-4xl font-bold leading-[1.06] tracking-[-0.035em] text-[#0F1B2D] sm:text-6xl"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#334155] sm:text-lg"
        >
          {subtitle}
        </motion.p>
      </div>
    </div>
  );
}
