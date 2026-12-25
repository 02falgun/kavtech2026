import type { Metadata } from "next";
import { FiArrowUpRight, FiAward, FiBookOpen, FiCode, FiMapPin } from "react-icons/fi";
import InnerHero from "@/components/InnerHero";
import StatsSection from "@/components/StatsSection";
import Footer from "@/components/Footer";
import {
  ABOUT_COPY,
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  LEETCODE_STATS,
  PROFILE,
} from "@/data/site";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "About",
  description:
    "About Kavya Kumar Thakur — software engineering undergraduate, education, certifications, and coding stats.",
};

export default function AboutPage() {
  return (
    <main className="bg-white text-[#0F1B2D]">
      <InnerHero
        eyebrow="About Me"
        title={ABOUT_COPY.heading}
        subtitle={`${PROFILE.roleLine} · ${PROFILE.location}`}
      />

      {/* Profile Split */}
      <section className="mx-auto max-w-[1100px] px-4 py-10">
        <div className="card-elevated overflow-hidden">
          <div className="grid items-center md:grid-cols-[320px_1fr]">
            <div className="relative aspect-square w-full overflow-hidden bg-[#F4F8FC] md:aspect-auto md:h-full">
              <img
                src={PROFILE.photo}
                alt={PROFILE.name}
                width={640}
                height={640}
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="p-7 sm:p-10">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF5FF] px-3 py-1 text-xs font-semibold text-[#2563EB]">
                <FiMapPin size={12} aria-hidden="true" />
                {PROFILE.location}
              </span>
              <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#0F1B2D] sm:text-3xl">
                {PROFILE.name}
              </h2>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#4D585F] sm:text-base">
                {ABOUT_COPY.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E1E7EF] bg-[#F4F8FC] px-5 py-2.5 text-xs font-semibold text-[#0F1B2D] transition hover:bg-[#EDF1F4]"
                >
                  {PROFILE.email}
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0F1B2D] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#2563EB]"
                >
                  LinkedIn <FiArrowUpRight size={13} aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.leetcodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E1E7EF] bg-[#F4F8FC] px-5 py-2.5 text-xs font-semibold text-[#0F1B2D] transition hover:bg-[#EDF1F4]"
                >
                  LeetCode Profile <FiArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <StatsSection />

      {/* Education & Achievements */}
      <section className="mx-auto max-w-[1100px] px-4 py-10">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[26px] border border-[#E1E7EF] bg-[#EEF5FF] p-7 sm:p-8">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#2563EB]">
              <FiBookOpen size={13} aria-hidden="true" />
              Education
            </span>
            <h3 className="mt-3 text-2xl font-bold text-[#0F1B2D]">{EDUCATION.degree}</h3>
            <p className="mt-1 text-sm font-semibold text-[#334155]">
              {EDUCATION.institution} · {EDUCATION.period}
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[#334155]">
              {EDUCATION.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-[26px] border border-[#E1E7EF] bg-[#EEF9F1] p-7 sm:p-8">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#3C6E2E]">
              <FiCode size={13} aria-hidden="true" />
              Highlights &amp; LeetCode
            </span>
            <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold">
              <span className="rounded-full bg-white px-3 py-1 text-[#0F1B2D]">
                {LEETCODE_STATS.totalSolved} Solved
              </span>
              <span className="rounded-full bg-white px-3 py-1 text-[#0F1B2D]">
                Rating {LEETCODE_STATS.contestRating} (Max {LEETCODE_STATS.highestRating})
              </span>
              <span className="rounded-full bg-white px-3 py-1 text-[#0F1B2D]">
                Rank {LEETCODE_STATS.ranking}
              </span>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-[#334155]">
              {ACHIEVEMENTS.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="mx-auto max-w-[1100px] px-4 py-10">
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EDF1F4] px-3.5 py-1 text-xs font-semibold text-[#4D585F]">
            <FiAward size={13} aria-hidden="true" />
            Certifications
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#0F1B2D]">
            Verified credentials.
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert) => (
            <article key={cert.id} className="card-elevated flex flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                  <span className="text-[#2563EB]">{cert.issuer}</span>
                  <span className="rounded-full bg-[#EDF1F4] px-2.5 py-0.5 text-[#4D585F]">
                    {cert.issued}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold leading-snug text-[#0F1B2D]">
                  {cert.title}
                </h3>
                {cert.credentialId && (
                  <p className="mt-2 font-mono text-[11px] text-[#5B6672] break-all">
                    ID: {cert.credentialId}
                  </p>
                )}
              </div>

              <div className="mt-5">
                {cert.url ? (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:underline"
                  >
                    View certificate <FiArrowUpRight size={13} aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-xs font-medium text-[#6B7A8C]">
                    Verified via credential ID
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
