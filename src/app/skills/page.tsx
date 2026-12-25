import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import InnerHero from "@/components/InnerHero";
import ChipMarquee from "@/components/ChipMarquee";
import ThreeSteps from "@/components/ThreeSteps";
import Footer from "@/components/Footer";
import { SKILL_GROUPS } from "@/data/site";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Technical stack and engineering capabilities of Kavya Kumar Thakur across React, Next.js, Node.js, PostgreSQL, and security.",
};

export default function SkillsPage() {
  return (
    <main className="bg-white text-[#0F1B2D]">
      <InnerHero
        eyebrow="Skills"
        title="The stack I use most often."
        subtitle="Grouped by the way I build: languages, frontend systems, backend & data, and delivery tooling."
      />

      <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-14">
        {SKILL_GROUPS.map((group) => (
          <section
            key={group.id}
            id={group.id}
            className="card-elevated scroll-mt-24 overflow-hidden"
          >
            <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
              <div className="p-7 sm:p-10">
                <div className="flex items-center gap-3">
                  <span className={`grid h-14 w-14 place-items-center rounded-2xl ${group.surfaceTint}`}>
                    <img
                      src={group.iconSrc}
                      alt={group.shortTitle}
                      width={40}
                      height={40}
                      loading="lazy"
                      className="h-10 w-10 object-contain"
                    />
                  </span>
                  <span className="font-mono text-xs font-bold text-[#5B6672]">
                    GROUP {group.number}
                  </span>
                </div>
                <h2 className="mt-5 text-3xl font-bold tracking-[-0.03em] text-[#0F1B2D]">
                  {group.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#4D585F]">{group.summary}</p>
                <Link
                  href="/projects"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0F1B2D] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2563EB]"
                >
                  See in Projects <FiArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>

              <div className={`flex flex-col justify-center p-7 sm:p-10 ${group.surfaceTint}`}>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 rounded-2xl border border-white/80 bg-white/90 px-4 py-3 text-sm font-semibold text-[#0F1B2D]"
                    >
                      <FiCheck size={15} className="shrink-0 text-[#5E9E4A]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        ))}
      </div>

      <ChipMarquee />
      <ThreeSteps />
      <Footer />
    </main>
  );
}
