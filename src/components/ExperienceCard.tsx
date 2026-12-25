import { FiBriefcase, FiCalendar, FiCheckCircle } from "react-icons/fi";
import type { ExperienceItem } from "@/data/site";

export default function ExperienceCard({
  item,
  compact = false,
}: {
  item: ExperienceItem;
  compact?: boolean;
}) {
  return (
    <article
      id={compact ? undefined : item.id}
      className={`card-elevated scroll-mt-24 overflow-hidden ${compact ? "p-5" : "p-6 sm:p-8"}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <span
            className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${
              item.isCurrent ? "bg-[#EEF5FF] text-[#2563EB]" : "bg-[#EEF9F1] text-[#5E9E4A]"
            }`}
          >
            <FiBriefcase size={18} aria-hidden="true" />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3
                className={`font-bold tracking-[-0.02em] text-[#0F1B2D] ${
                  compact ? "text-lg" : "text-xl sm:text-2xl"
                }`}
              >
                {item.role || "Role Title"}
              </h3>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider ${
                  item.isCurrent
                    ? "bg-[#EEF5FF] text-[#2563EB]"
                    : "bg-[#EDF1F4] text-[#4D585F]"
                }`}
              >
                {item.isCurrent ? "Present" : "Completed"}
              </span>
            </div>
            <p className="mt-1 text-sm font-semibold text-[#2563EB]">
              {item.company || "Company Name"}
            </p>
            {item.projectLabel && (
              <p className="mt-0.5 text-xs font-medium text-[#5B6672]">{item.projectLabel}</p>
            )}
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E1E7EF] bg-[#F4F8FC] px-3 py-1.5 text-xs font-semibold text-[#334155]">
          <FiCalendar size={12} aria-hidden="true" />
          {item.period || "Dates"}
        </span>
      </div>

      {item.focusLine && (
        <p className="mt-4 rounded-2xl border border-[#DCE8F6] bg-[#EEF5FF]/70 px-4 py-3 text-xs font-medium leading-relaxed text-[#1E3A5F] sm:text-sm">
          {item.focusLine}
        </p>
      )}

      {item.bullets.length > 0 && (
        <ul className="mt-5 space-y-2.5">
          {item.bullets.map((bullet, idx) => (
            <li
              key={`${item.id}-b-${idx}`}
              className="flex items-start gap-2.5 text-xs leading-relaxed text-[#334155] sm:text-sm"
            >
              <FiCheckCircle
                size={15}
                className="mt-0.5 shrink-0 text-[#5E9E4A]"
                aria-hidden="true"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      )}

      {item.tech.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#E1E7EF] pt-4">
          {item.tech.map((t) => (
            <span
              key={`${item.id}-${t}`}
              className="rounded-full bg-[#EDF1F4] px-3 py-1 text-[0.7rem] font-semibold text-[#334155]"
            >
              {t}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
