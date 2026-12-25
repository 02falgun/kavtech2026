import HeroSection from "@/components/HeroSection";
import ScrollStatement from "@/components/ScrollStatement";
import BentoSection from "@/components/BentoSection";
import ChipMarquee from "@/components/ChipMarquee";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import ThreeSteps from "@/components/ThreeSteps";
import HubDiagram from "@/components/HubDiagram";
import StatsSection from "@/components/StatsSection";
import ExperienceAndEducation from "@/components/ExperienceAndEducation";
import FaqAccordion from "@/components/FaqAccordion";
import Footer from "@/components/Footer";
import { readPortfolioContent } from "@/lib/content-store";

export const revalidate = 3600;

export default async function HomePage() {
  const content = await readPortfolioContent();

  return (
    <main className="bg-white text-[#0F1B2D]">
      <HeroSection projects={content.projects} />

      <ScrollStatement />

      <BentoSection />

      <ChipMarquee />

      <ProjectsShowcase projects={content.projects} />

      <ThreeSteps />

      <HubDiagram />

      <StatsSection />

      <ExperienceAndEducation experience={content.experience} />

      <section className="cv-auto mx-auto max-w-[1200px] px-4 py-16 sm:py-24">
        <div className="mb-10 text-center">
          <span className="inline-flex rounded-full bg-[#EDF1F4] px-3.5 py-1 text-xs font-semibold text-[#4D585F]">
            Frequently Asked Questions
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#0F1B2D] sm:text-[46px]">
            Quick answers before we connect.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-[#4D585F]">
            Background, availability, and how I approach engineering and security.
          </p>
        </div>
        <FaqAccordion />
      </section>

      <Footer />
    </main>
  );
}
