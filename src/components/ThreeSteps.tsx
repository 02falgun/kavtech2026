"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiCheckCircle } from "react-icons/fi";
import { PROCESS_STEPS } from "@/data/site";

const STEP_DURATION_MS = 5500;

export default function ThreeSteps() {
  const [active, setActive] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, STEP_DURATION_MS);
    return () => window.clearInterval(id);
  }, [active, autoPlay]);

  const handleSelect = (idx: number) => {
    setActive(idx);
    setAutoPlay(false);
  };

  const step = PROCESS_STEPS[active]!;

  return (
    <section className="cv-auto mx-auto max-w-[1200px] px-4 py-16 sm:py-24">
      <div className="mb-10 text-center">
        <span className="inline-flex rounded-full bg-[#EDF1F4] px-3.5 py-1 text-xs font-semibold text-[#4D585F]">
          How I Engineer
        </span>
        <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#0F1B2D] sm:text-[48px]">
          Structured Underneath. Simple on Top.
        </h2>

        <div
          role="tablist"
          aria-label="Engineering process steps"
          className="mx-auto mt-7 inline-flex max-w-full flex-wrap justify-center gap-2 rounded-full border border-[#E1E7EF] bg-[#F4F8FC] p-1.5"
        >
          {PROCESS_STEPS.map((s, idx) => {
            const isSelected = idx === active;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelect(idx)}
                className={`relative cursor-pointer overflow-hidden rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  isSelected
                    ? "bg-white text-[#0F1B2D] shadow-sm"
                    : "text-[#4D585F] hover:text-[#0F1B2D]"
                }`}
              >
                <span className="relative z-10">
                  {s.stepNumber} — {s.title}
                </span>
                {isSelected && (
                  <motion.span
                    key={`progress-${active}-${autoPlay}`}
                    initial={{ scaleX: autoPlay ? 0 : 1 }}
                    animate={{ scaleX: 1 }}
                    transition={
                      autoPlay
                        ? { duration: STEP_DURATION_MS / 1000, ease: "linear" }
                        : { duration: 0.2 }
                    }
                    style={{ transformOrigin: "left center" }}
                    className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-[#5E9E4A]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-[30px] border border-[#E1E7EF] p-5 shadow-[0_18px_56px_rgba(15,35,65,0.08)] sm:p-8">
        <img
          src="/assets/meadow.jpg"
          alt=""
          width={1344}
          height={756}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          aria-hidden="true"
          loading="lazy"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/75 via-white/45 to-white/25 backdrop-blur-[2px]"
          aria-hidden="true"
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={step.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 grid gap-6 rounded-[24px] bg-white/92 p-6 backdrop-blur-md sm:p-9 lg:grid-cols-[1.05fr_0.95fr]"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#5E9E4A]">
                Step {step.stepNumber}
              </span>
              <h3 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-[#0F1B2D]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-base leading-relaxed text-[#4D585F]">{step.subtitle}</p>
              <ul className="mt-6 space-y-3">
                {step.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm font-medium text-[#0F1B2D]">
                    <FiCheckCircle
                      size={17}
                      className="mt-0.5 shrink-0 text-[#5E9E4A]"
                      aria-hidden="true"
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-3 self-center">
              {step.cards.map((c) => (
                <div
                  key={c.label}
                  className={`flex flex-col justify-between rounded-[20px] p-4 ${c.tint} border border-white/90 shadow-xs`}
                >
                  <span className="inline-flex w-fit items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 text-[0.66rem] font-semibold text-[#5E9E4A]">
                    <FiCheckCircle size={11} aria-hidden="true" />
                    {c.status}
                  </span>
                  <strong className="mt-6 block text-sm font-bold text-[#0F1B2D]">
                    {c.label}
                  </strong>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
