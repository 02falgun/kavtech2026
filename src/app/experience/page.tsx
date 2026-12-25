import type { Metadata } from "next";
import { FiAward, FiBookOpen } from "react-icons/fi";
import InnerHero from "@/components/InnerHero";
import ExperienceCard from "@/components/ExperienceCard";
import Footer from "@/components/Footer";
import { EDUCATION } from "@/data/site";
import { readPortfolioContent } from "@/lib/content-store";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Software engineering internship experience and shipped product work by Kavya Kumar Thakur.",
};

export default async function ExperiencePage() {
  const content = await readPortfolioContent();

  return (
    <main className="bg-white text-[#0F1B2D]">
      <InnerHero
        eyebrow="Experience"
        title="Three internships. Shipped SaaS and CRM work."
        subtitle="Building React/Next.js frontends, multi-tenant PostgreSQL RLS architectures, PRD/SRS specs, and performance optimizations."
      />

      <section className="mx-auto max-w-[1000px] space-y-6 px-4 py-14">
        {content.experience.length === 0 ? (
          <div className="rounded-[24px] border border-dashed border-[#CBD5E1] bg-[#F4F8FC] p-12 text-center text-sm text-[#4D585F]">
            No experience entries published yet.
          </div>
        ) : (
          content.experience.map((item) => <ExperienceCard key={item.id} item={item} />)
        )}
      </section>

      <section className="mx-auto max-w-[1000px] px-4 py-6">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-[24px] border border-[#E1E7EF] bg-[#EEF5FF] p-7">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#2563EB]">
              <FiBookOpen size={13} aria-hidden="true" />
              Education
            </span>
            <h2 className="mt-3 text-xl font-bold text-[#0F1B2D]">{EDUCATION.degree}</h2>
            <p className="mt-1 text-sm font-semibold text-[#334155]">
              {EDUCATION.institution} · {EDUCATION.period}
            </p>
            <p className="mt-2.5 text-xs leading-relaxed text-[#4D585F]">
              {EDUCATION.details[0]}
            </p>
          </div>

          <div className="rounded-[24px] border border-[#E1E7EF] bg-[#EEF9F1] p-7">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#3C6E2E]">
              <FiAward size={13} aria-hidden="true" />
              Engineering Approach
            </span>
            <h2 className="mt-3 text-xl font-bold text-[#0F1B2D]">
              Clean structure, reliable shipping.
            </h2>
            <p className="mt-2.5 text-xs leading-relaxed text-[#4D585F]">
              {EDUCATION.details[1]}
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
