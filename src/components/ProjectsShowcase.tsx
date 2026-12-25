"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import type { ProjectItem } from "@/data/site";

export default function ProjectsShowcase({ projects }: { projects: ProjectItem[] }) {
  const showcaseItems = projects.slice(0, 4);

  return (
    <section className="cv-auto mx-auto max-w-[1200px] px-4 py-16 sm:py-20">
      <div className="sky-panel-gradient relative overflow-hidden rounded-[30px] border border-[#DCE8F6] p-6 sm:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.15fr]">
          <div className="rounded-[24px] bg-white p-7 shadow-[0_14px_40px_rgba(15,35,65,0.08)] sm:p-9">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#2563EB]">
              Selected Work
            </span>
            <h2 className="mt-2.5 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0F1B2D] sm:text-[40px]">
              Projects that show what I shipped and how I built it.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4D585F] sm:text-base">
              Each project breaks down the architecture, stack, and outcomes across AI tools, full-stack web platforms, and responsive UI systems.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="cta-halo-dark">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
                >
                  All Projects <FiArrowRight size={14} aria-hidden="true" />
                </Link>
              </span>
              <Link
                href="/experience"
                className="inline-flex items-center rounded-full border border-[#E1E7EF] bg-[#F4F8FC] px-5 py-2.5 text-sm font-semibold text-[#0F1B2D] transition hover:bg-white"
              >
                Experience
              </Link>
            </div>
          </div>

          <div className="glass-panel rounded-[24px] p-4 sm:p-5">
            <div className="overflow-hidden rounded-[18px] border border-white/80 bg-white shadow-[0_18px_48px_rgba(15,35,65,0.1)]">
              <div
                className="flex items-center gap-1.5 border-b border-[#E1E7EF] bg-[#F4F8FC] px-4 py-2.5"
                aria-hidden="true"
              >
                <span className="h-2 w-2 rounded-full bg-rose-400" />
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span className="ml-2 text-[0.7rem] font-medium text-[#5B6672]">
                  kavyathakur.com.np / projects
                </span>
              </div>

              <div className="grid gap-3 p-4 sm:grid-cols-2">
                {showcaseItems.map((project, i) => {
                  const href = project.liveUrl || `/projects#${project.id}`;
                  const isExternal = Boolean(project.liveUrl);
                  return (
                    <motion.a
                      key={project.id}
                      href={href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      initial={{ opacity: 0, y: 18, scale: 0.96 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.45, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                      className={`group flex flex-col justify-between rounded-[18px] bg-gradient-to-br p-4 transition hover:-translate-y-1 hover:shadow-md ${project.tintClass}`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`truncate whitespace-nowrap rounded-full px-2.5 py-0.5 text-[0.6rem] font-bold uppercase tracking-wider ${project.badgeClass}`}
                        >
                          {project.category} · {project.year}
                        </span>
                        <FiArrowUpRight
                          size={14}
                          className="shrink-0 text-[#0F1B2D]/70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="mt-5">
                        <strong className="block text-base font-bold text-[#0F1B2D]">
                          {project.title}
                        </strong>
                        <span className="mt-0.5 block text-xs text-[#334155]">
                          {project.stack.slice(0, 3).join(" · ")}
                        </span>
                      </div>
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
