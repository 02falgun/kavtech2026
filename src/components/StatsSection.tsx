"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { STATS } from "@/data/site";

function CountUpValue({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(target);
      return;
    }

    const duration = 950;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  return (
    <section className="mx-auto max-w-[1200px] px-4 py-10 sm:py-14">
      <div className="grid gap-5 sm:grid-cols-3">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className="card-elevated flex flex-col items-center justify-center px-6 py-10 text-center"
          >
            <strong className="text-5xl font-bold tracking-[-0.04em] text-[#0F1B2D] sm:text-6xl">
              <CountUpValue target={stat.value} suffix={stat.suffix} />
            </strong>
            <span className="mt-2 text-sm font-semibold text-[#4D585F]">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
