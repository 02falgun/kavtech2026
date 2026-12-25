import Link from "next/link";
import { FiArrowRight, FiAward, FiBookOpen, FiBriefcase } from "react-icons/fi";
import { EDUCATION, PROFILE, type ExperienceItem } from "@/data/site";

export default function ExperienceAndEducation({
  experience,
}: {
  experience: ExperienceItem[];
}) {
  const leadRole = experience[0];

  return (
    <section className="cv-auto mx-auto max-w-[1200px] px-4 py-16 sm:py-20">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Experience preview card */}
        <article className="flex flex-col justify-between rounded-[28px] border border-[#E1E7EF] bg-[#F4F8FC] p-7 shadow-[0_10px_30px_rgba(20,45,75,0.05)] sm:p-9">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-[#2563EB] shadow-xs">
              <FiBriefcase size={13} aria-hidden="true" />
              Latest Experience
            </span>
            {leadRole ? (
              <>
                <h2 className="mt-5 text-2xl font-bold leading-tight tracking-[-0.03em] text-[#0F1B2D] sm:text-3xl">
                  {leadRole.role}
                </h2>
                <p className="mt-1.5 text-sm font-semibold text-[#2563EB]">
                  {leadRole.company} · {leadRole.period}
                </p>
                {leadRole.focusLine && (
                  <p className="mt-3 text-sm leading-relaxed text-[#4D585F] sm:text-base">
                    {leadRole.focusLine}
                  </p>
                )}
                <ul className="mt-5 space-y-2 text-sm text-[#334155]">
                  {leadRole.bullets.slice(0, 3).map((b, i) => (
                    <li
                      key={`${leadRole.id}-p-${i}`}
                      className="rounded-xl border border-[#E1E7EF] bg-white px-3.5 py-2.5 text-xs leading-relaxed sm:text-[13px]"
                    >
                      {b}
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="mt-4 text-sm text-[#4D585F]">No experience entries added yet.</p>
            )}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/experience"
              className="inline-flex items-center gap-2 rounded-full bg-[#0F1B2D] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2563EB]"
            >
              View Full Experience
              <FiArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </article>

        {/* Education & Bio card */}
        <article className="card-elevated flex flex-col justify-between p-7 sm:p-9">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EDF1F4] px-3.5 py-1 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-[#4D585F]">
              <FiBookOpen size={12} aria-hidden="true" />
              Education &amp; Profile
            </span>
            <div className="mt-5 flex items-center gap-4">
              <img
                src={PROFILE.photo}
                alt={PROFILE.name}
                width={64}
                height={64}
                loading="lazy"
                className="h-16 w-16 rounded-2xl border border-[#E1E7EF] object-cover object-top shadow-sm"
              />
              <div>
                <h2 className="text-xl font-bold tracking-[-0.02em] text-[#0F1B2D] sm:text-2xl">
                  {EDUCATION.institution}
                </h2>
                <p className="text-xs font-semibold text-[#2563EB]">
                  {EDUCATION.degree} · {EDUCATION.period}
                </p>
              </div>
            </div>
            <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#4D585F] sm:text-base">
              {EDUCATION.details.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#EEF9F1] px-3.5 py-1.5 text-xs font-semibold text-[#3C6E2E]">
                <FiAward size={14} aria-hidden="true" />
                CGPA {EDUCATION.cgpa}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#EEF5FF] px-3.5 py-1.5 text-xs font-semibold text-[#2563EB]">
                100% EdCIL Gov. Scholarship
              </span>
            </div>
          </div>

          <div className="mt-7">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border border-[#E1E7EF] bg-[#F4F8FC] px-5 py-2.5 text-sm font-semibold text-[#0F1B2D] transition hover:bg-[#EDF1F4]"
            >
              About &amp; Certifications
              <FiArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
