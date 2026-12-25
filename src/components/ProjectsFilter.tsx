"use client";

import { useState } from "react";
import ProjectCard from "./ProjectCard";
import type { ProjectItem } from "@/data/site";

const FILTERS = ["All", "AI", "Web", "Mobile"] as const;
type FilterOption = (typeof FILTERS)[number];

export default function ProjectsFilter({ projects }: { projects: ProjectItem[] }) {
  const [active, setActive] = useState<FilterOption>("All");

  const visibleProjects =
    active === "All" ? projects : projects.filter((project) => project.category === active);

  return (
    <div>
      <div
        className="mb-10 flex flex-wrap justify-center gap-2"
        role="group"
        aria-label="Filter projects by category"
      >
        {FILTERS.map((filter) => {
          const isSelected = active === filter;
          const count =
            filter === "All"
              ? projects.length
              : projects.filter((p) => p.category === filter).length;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActive(filter)}
              aria-pressed={isSelected}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                isSelected
                  ? "border-[#0F1B2D] bg-[#0F1B2D] text-white"
                  : "border-[#E1E7EF] bg-white text-[#334155] hover:border-blue-300"
              }`}
            >
              <span>{filter}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[0.65rem] ${
                  isSelected ? "bg-white/20 text-white" : "bg-[#EDF1F4] text-[#4D585F]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {visibleProjects.length === 0 ? (
        <div className="rounded-[24px] border border-dashed border-[#CBD5E1] bg-[#F4F8FC] px-6 py-16 text-center">
          <p className="text-base font-semibold text-[#0F1B2D]">
            No projects in the &ldquo;{active}&rdquo; category yet.
          </p>
          <p className="mt-1.5 text-sm text-[#4D585F]">
            Check back soon or switch filters to view all shipped work.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          {visibleProjects.map((project, index) => (
            <div
              key={project.id}
              className={
                visibleProjects.length === 1 ||
                (visibleProjects.length % 2 === 1 && index === visibleProjects.length - 1)
                  ? "lg:col-span-2"
                  : ""
              }
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
