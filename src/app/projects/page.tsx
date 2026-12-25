import type { Metadata } from "next";
import InnerHero from "@/components/InnerHero";
import ProjectsFilter from "@/components/ProjectsFilter";
import Footer from "@/components/Footer";
import { readPortfolioContent } from "@/lib/content-store";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects shipped by Kavya Kumar Thakur across AI tools, full-stack web platforms, and responsive UI systems.",
};

export default async function ProjectsPage() {
  const content = await readPortfolioContent();

  return (
    <main className="bg-white text-[#0F1B2D]">
      <InnerHero
        eyebrow="Projects"
        title="Projects that show what I shipped and how I built it."
        subtitle="Each project includes the stack, highlights, and links to explore how it works under the hood."
      />

      <div className="mx-auto max-w-[1200px] px-4 py-14">
        <ProjectsFilter projects={content.projects} />
      </div>

      <Footer />
    </main>
  );
}
