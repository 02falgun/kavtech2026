"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { STATEMENT_TEXT } from "@/data/site";

function ScrollWord({
  word,
  progress,
  range,
  highlight,
}: {
  word: string;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  range: [number, number];
  highlight?: boolean;
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);

  if (highlight) {
    return (
      <span className="relative mx-1 inline-block px-2">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-0.5 -inset-y-0.5 rounded-lg border-2 border-[#2563EB]/80 bg-[#2563EB]/5"
        >
          <span className="absolute -left-1 -top-1 h-2 w-2 rounded-[2px] border border-[#2563EB] bg-white" />
          <span className="absolute -right-1 -top-1 h-2 w-2 rounded-[2px] border border-[#2563EB] bg-white" />
          <span className="absolute -bottom-1 -left-1 h-2 w-2 rounded-[2px] border border-[#2563EB] bg-white" />
          <span className="absolute -bottom-1 -right-1 h-2 w-2 rounded-[2px] border border-[#2563EB] bg-white" />
        </span>
        <motion.span style={{ opacity }} className="relative bg-gradient-to-r from-[#2563EB] to-[#5E9E4A] bg-clip-text text-transparent">
          {word}
        </motion.span>
      </span>
    );
  }

  return (
    <motion.span style={{ opacity }} className="mr-[0.26em] inline-block text-[#0F1B2D]">
      {word}
    </motion.span>
  );
}

export default function ScrollStatement() {
  const containerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 85%", "end 45%"],
  });

  const words = STATEMENT_TEXT.split(" ");

  return (
    <section ref={containerRef} className="mx-auto max-w-[1100px] px-4 py-20 text-center sm:py-28">
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
        Built for Real Problems
      </p>
      <h2 className="mx-auto max-w-4xl text-[32px] font-semibold leading-[1.16] tracking-[-0.035em] sm:text-[48px] lg:text-[56px]">
        {words.map((word, i) => {
          const start = i / words.length;
          const end = start + 1 / words.length;
          return (
            <ScrollWord
              key={`${word}-${i}`}
              word={word}
              progress={scrollYProgress}
              range={[start, end]}
              highlight={word === "Digital"}
            />
          );
        })}
      </h2>
    </section>
  );
}
