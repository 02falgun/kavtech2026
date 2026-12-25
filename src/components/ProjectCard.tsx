import { FiArrowUpRight, FiCheckCircle, FiCode, FiCpu, FiGlobe, FiSmartphone } from "react-icons/fi";
import type { ProjectItem } from "@/data/site";

function CategoryIcon({ category }: { category: ProjectItem["category"] }) {
  if (category === "AI") return <FiCpu size={18} aria-hidden="true" />;
  if (category === "Mobile") return <FiSmartphone size={18} aria-hidden="true" />;
  return <FiGlobe size={18} aria-hidden="true" />;
}

export default function ProjectCard({
  project,
  compact = false,
}: {
  project: ProjectItem;
  compact?: boolean;
}) {
  return (
    <article
      id={compact ? undefined : project.id}
      className="card-elevated scroll-mt-24 flex h-full flex-col overflow-hidden transition hover:-translate-y-0.5"
    >
      <div
        className={`flex flex-col justify-between bg-gradient-to-br ${project.tintClass} ${
          compact ? "min-h-[126px] p-5" : "min-h-[176px] p-6 sm:p-7"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex rounded-full px-3 py-1 text-[0.66rem] font-bold uppercase tracking-[0.12em] ${project.badgeClass}`}
          >
            {project.category}
          </span>
          <div className="flex items-center gap-1.5">
            {project.featured && (
              <span className="rounded-full bg-white/85 px-2.5 py-0.5 text-[0.64rem] font-bold text-[#2563EB]">
                Featured
              </span>
            )}
            <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-[0.68rem] font-semibold text-[#0F1B2D]">
              {project.year}
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <span className="block truncate text-xs font-semibold text-[#334155]">
              {project.roleLabel}
            </span>
            <h3
              className={`mt-1 font-bold tracking-[-0.03em] text-[#0F1B2D] ${
                compact ? "text-xl" : "text-2xl sm:text-[28px]"
              }`}
            >
              {project.title || "Untitled Project"}
            </h3>
          </div>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-white/85 text-[#0F1B2D] shadow-xs">
            <CategoryIcon category={project.category} />
          </span>
        </div>
      </div>

      <div className={`flex flex-1 flex-col justify-between ${compact ? "p-5" : "p-6 sm:p-7"}`}>
        <div>
          <p className="text-sm font-medium leading-relaxed text-[#0F1B2D] sm:text-[15px]">
            {project.summary || "Add a clear summary of what you built and the problem it solves."}
          </p>

          {project.highlights.length > 0 && (
            <ul className="mt-4 space-y-2">
              {project.highlights.map((bullet, idx) => (
                <li
                  key={`${project.id}-h-${idx}`}
                  className="flex items-start gap-2 text-xs leading-relaxed text-[#4D585F] sm:text-[13px]"
                >
                  <FiCheckCircle
                    size={14}
                    className="mt-0.5 shrink-0 text-[#5E9E4A]"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E1E7EF] pt-4">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={`${project.id}-${tech}`}
                className="rounded-full bg-[#EDF1F4] px-2.5 py-1 text-[0.7rem] font-semibold text-[#334155]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {project.codeUrl && (
              <a
                href={project.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E1E7EF] bg-[#F4F8FC] px-3.5 py-1.5 text-xs font-semibold text-[#0F1B2D] transition hover:bg-[#EDF1F4]"
              >
                <FiCode size={13} aria-hidden="true" />
                Code
              </a>
            )}
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0F1B2D] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#2563EB]"
              >
                Live Demo
                <FiArrowUpRight size={13} aria-hidden="true" />
              </a>
            ) : (
              <span className="rounded-full bg-[#EDF1F4] px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-wide text-[#5B6672]">
                Demo not public
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
