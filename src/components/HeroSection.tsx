"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { FiArrowRight, FiArrowUpRight, FiCode, FiPause, FiPlay } from "react-icons/fi";
import Navbar from "./Navbar";
import { HERO, PROFILE, SKILL_GROUPS, type ProjectItem } from "@/data/site";

export default function HeroSection({ projects }: { projects: ProjectItem[] }) {
  const slides = projects.filter((p) => p.featured).slice(0, 3);
  const reelSlides = slides.length > 0 ? slides : projects.slice(0, 3);

  const heroRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const hillsY = useTransform(scrollYProgress, [0, 1], [0, 68]);
  const mockupY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const cloudDriftScroll = useTransform(scrollYProgress, [0, 1], [0, 42]);

  const [reelIndex, setReelIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing || reelSlides.length <= 1) return;
    const id = window.setInterval(() => {
      setReelIndex((prev) => (prev + 1) % reelSlides.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, [playing, reelSlides.length]);

  const currentSlide = reelSlides[reelIndex % Math.max(1, reelSlides.length)];

  return (
    <div ref={heroRef} className="relative overflow-hidden pb-16 sm:pb-24">
      {/* Sky backdrop & 3 drifting clouds */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[1080px] sm:h-[1160px]"
        aria-hidden="true"
      >
        <img
          src="/assets/hero-sky.jpg"
          alt=""
          width={1344}
          height={756}
          fetchPriority="high"
          className="h-full w-full object-cover object-top"
        />
        <motion.div style={{ y: cloudDriftScroll }} className="absolute inset-0">
          <img
            src="/assets/cloud-1.png"
            alt=""
            width={800}
            height={449}
            className="cloud-loop-1 absolute -left-[8%] top-[110px] w-[340px] opacity-90 sm:top-[130px] sm:w-[520px]"
          />
          <img
            src="/assets/cloud-2.png"
            alt=""
            width={800}
            height={288}
            className="cloud-loop-2 absolute left-[28%] top-[64px] w-[300px] opacity-80 sm:w-[440px]"
          />
          <img
            src="/assets/cloud-3.png"
            alt=""
            width={800}
            height={600}
            className="cloud-loop-3 absolute -right-[6%] top-[120px] w-[280px] opacity-90 sm:w-[440px]"
          />
        </motion.div>
        <div className="hero-floor-fade absolute inset-x-0 bottom-0 h-[260px]" />
      </div>

      <Navbar />

      {/* Centered Hero Copy */}
      <section className="relative z-10 mx-auto max-w-[1200px] px-4 pt-32 text-center sm:pt-40">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/80 px-4 py-1.5 text-xs font-semibold text-[#0F1B2D] shadow-sm backdrop-blur-md"
        >
          <span className="h-2 w-2 rounded-full bg-[#5E9E4A]" aria-hidden="true" />
          {HERO.eyebrow}
        </motion.span>

        <h1 className="mx-auto mt-6 max-w-4xl text-[44px] font-bold leading-[1.03] tracking-[-0.04em] text-[#0F1B2D] sm:text-[68px] lg:text-[82px]">
          <motion.span
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block"
          >
            Kavya
          </motion.span>{" "}
          <motion.span
            initial={{ opacity: 0, scale: 0.82, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, rotate: -4 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.34, 1.2, 0.64, 1] }}
            className="mx-1 inline-flex h-12 w-12 -translate-y-1 items-center justify-center overflow-hidden rounded-2xl border-2 border-white bg-white align-middle shadow-[0_12px_28px_rgba(37,99,235,0.22)] sm:h-16 sm:w-16 sm:-translate-y-2 sm:rounded-[20px]"
          >
            <img
              src={PROFILE.photo}
              alt={PROFILE.name}
              width={64}
              height={64}
              className="h-full w-full object-cover object-top"
            />
          </motion.span>{" "}
          <motion.span
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block"
          >
            Kumar
          </motion.span>{" "}
          <br className="hidden sm:block" />
          <motion.span
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block text-[#2563EB]"
          >
            Thakur.
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-6 max-w-2xl text-base font-medium leading-relaxed text-[#2C3E52] sm:text-lg"
        >
          {HERO.subheadline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <span className="cta-halo">
            <Link
              href="/projects"
              className="cta-blue-gloss inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-[0.95rem] font-semibold text-white transition"
            >
              <span>{HERO.primaryCta}</span>
              <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-[#2563EB]">
                <FiArrowRight size={13} aria-hidden="true" />
              </span>
            </Link>
          </span>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/85 px-6 py-3.5 text-[0.95rem] font-semibold text-[#0F1B2D] shadow-[0_10px_28px_rgba(15,27,45,0.08)] backdrop-blur-md transition hover:bg-white"
          >
            {HERO.secondaryCta}
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.44 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-[#1E3148] sm:text-sm"
        >
          <span>3 Internships</span>
          <span className="hidden h-3.5 w-px bg-[#0F1B2D]/20 sm:inline-block" aria-hidden="true" />
          <span>20 Test Suites</span>
          <span className="hidden h-3.5 w-px bg-[#0F1B2D]/20 sm:inline-block" aria-hidden="true" />
          <span>8.25 CGPA · 100% Scholarship</span>
        </motion.div>
      </section>

      {/* Browser Frame Rising from Rolling Hills */}
      <div className="relative mt-12 sm:mt-16">
        <motion.div
          style={{ y: hillsY }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[320px] sm:h-[430px]"
          aria-hidden="true"
        >
          <img
            src="/assets/hills.png"
            alt=""
            width={1120}
            height={630}
            className="h-full w-full object-cover object-top"
          />
          <div className="hero-floor-fade absolute inset-x-0 bottom-0 h-32 sm:h-40" />
        </motion.div>

        <motion.div
          style={{ y: mockupY }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto max-w-[1120px] px-4"
        >
          <div className="overflow-hidden rounded-[24px] border border-white/80 bg-white/95 shadow-[0_32px_90px_rgba(15,35,65,0.2)] backdrop-blur-xl">
            <div className="flex items-center justify-between gap-3 border-b border-[#E1E7EF] bg-[#F4F8FC] px-4 py-3 sm:px-5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
              </div>
              <div className="hidden rounded-full border border-[#E1E7EF] bg-white px-4 py-1 text-xs font-medium text-[#4D585F] sm:block">
                {HERO.showcaseLabel}
              </div>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause showcase reel" : "Play showcase reel"}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E1E7EF] bg-white px-3 py-1 text-xs font-semibold text-[#0F1B2D] transition hover:bg-[#EDF1F4]"
              >
                {playing ? (
                  <FiPause size={11} aria-hidden="true" />
                ) : (
                  <FiPlay size={11} aria-hidden="true" />
                )}
                <span>{playing ? "Pause" : "Play"}</span>
              </button>
            </div>

            {currentSlide && (
              <div className="relative min-h-[340px] overflow-hidden p-5 sm:min-h-[400px] sm:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide.id}
                    initial={{ opacity: 0, y: 14, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -12, scale: 0.99 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className={`grid min-h-[290px] items-center gap-6 rounded-[20px] bg-gradient-to-br p-6 sm:min-h-[340px] sm:p-10 lg:grid-cols-[1.15fr_0.85fr] ${currentSlide.tintClass}`}
                  >
                    <div className="text-left">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.12em] ${currentSlide.badgeClass}`}
                      >
                        {currentSlide.category} · {currentSlide.year}
                      </span>
                      <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-[#0F1B2D] sm:text-5xl">
                        {currentSlide.title}
                      </h2>
                      <p className="mt-2 text-xs font-semibold text-[#334155]">
                        {currentSlide.roleLabel}
                      </p>
                      <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#2C3E52] sm:text-base">
                        {currentSlide.summary}
                      </p>
                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        {currentSlide.liveUrl ? (
                          <a
                            href={currentSlide.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#0F1B2D] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#2563EB]"
                          >
                            Live Demo
                            <FiArrowUpRight size={13} aria-hidden="true" />
                          </a>
                        ) : currentSlide.codeUrl ? (
                          <a
                            href={currentSlide.codeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#0F1B2D] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#2563EB]"
                          >
                            <FiCode size={13} aria-hidden="true" />
                            View Code
                          </a>
                        ) : null}
                        <Link
                          href={`/projects#${currentSlide.id}`}
                          className="rounded-full bg-white/85 px-4 py-2.5 text-xs font-semibold text-[#0F1B2D] backdrop-blur-sm transition hover:bg-white"
                        >
                          View details
                        </Link>
                      </div>
                    </div>

                    {/* Side card: Clean developer profile JSON (never overlaps portrait!) */}
                    <div className="overflow-hidden rounded-[20px] border border-white/85 bg-[#0B1220] p-5 text-left text-slate-100 shadow-[0_18px_48px_rgba(15,27,45,0.16)]">
                      <div className="flex items-center justify-between border-b border-white/10 pb-3">
                        <span className="font-mono text-xs font-semibold text-sky-300">
                          developer.json
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[0.66rem] font-semibold text-emerald-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                          Active
                        </span>
                      </div>
                      <pre className="mt-4 overflow-x-auto font-mono text-[11px] leading-relaxed text-slate-200 sm:text-xs">
                        {HERO.developerJson}
                      </pre>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {currentSlide.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[0.68rem] font-medium text-white"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-4 grid grid-cols-3 gap-2.5">
                  {reelSlides.map((slide, idx) => {
                    const isActive = idx === reelIndex % reelSlides.length;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => setReelIndex(idx)}
                        className="cursor-pointer rounded-xl px-2 py-2 text-left transition hover:bg-[#F4F8FC]"
                      >
                        <span
                          className={`block truncate text-xs font-semibold ${
                            isActive ? "text-[#0F1B2D]" : "text-[#6B7A8C]"
                          }`}
                        >
                          {slide.title}
                        </span>
                        <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-[#E1E7EF]">
                          {isActive && (
                            <div
                              key={`${slide.id}-${playing}`}
                              className={`h-full rounded-full bg-[#2563EB] ${
                                playing ? "reel-progress-bar" : "w-1/2"
                              }`}
                            />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Four Floating Bobbing Skill Group Cards */}
      <section className="relative z-10 mx-auto mt-16 max-w-[1200px] px-4 sm:mt-20">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((g, i) => (
            <Link
              key={g.id}
              href={g.href}
              className={`card-elevated bob-card-${i + 1} group flex flex-col justify-between p-5 transition hover:border-blue-200`}
            >
              <div>
                <div className={`flex h-24 items-center justify-between rounded-[18px] px-4 ${g.surfaceTint}`}>
                  <img
                    src={g.iconSrc}
                    alt={`${g.shortTitle} icon`}
                    width={64}
                    height={64}
                    className="h-16 w-16 object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="font-mono text-xs font-bold text-[#4D585F]/75">{g.number}</span>
                </div>
                <h3 className="mt-4 text-lg font-bold tracking-[-0.02em] text-[#0F1B2D]">
                  {g.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4D585F]">{g.summary}</p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {g.items.slice(0, 4).map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-[#EDF1F4] px-2.5 py-1 text-[0.7rem] font-semibold text-[#334155]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
