import type { Metadata } from "next";
import InnerHero from "@/components/InnerHero";
import ContactForm from "@/components/ContactForm";
import ContactDetailsCard from "@/components/ContactDetailsCard";
import FaqAccordion from "@/components/FaqAccordion";
import Footer from "@/components/Footer";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Kavya Kumar Thakur for software engineering roles, collaborations, or project inquiries.",
};

export default function ContactPage() {
  return (
    <main className="bg-white text-[#0F1B2D]">
      <InnerHero
        eyebrow="Contact"
        title="Reach me directly."
        subtitle="Protected with server-side rate limiting, a signed human check, and strict input validation."
      />

      <section className="mx-auto max-w-[1200px] px-4 py-14">
        <div className="grid gap-7 lg:grid-cols-[1.28fr_0.72fr] lg:items-start">
          <ContactForm />
          <ContactDetailsCard />
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-4 py-14">
        <div className="mb-8 text-center">
          <span className="inline-flex rounded-full bg-[#EDF1F4] px-3.5 py-1 text-xs font-semibold text-[#4D585F]">
            Before You Reach Out
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#0F1B2D]">
            Frequently Asked Questions
          </h2>
        </div>
        <FaqAccordion />
      </section>

      <Footer />
    </main>
  );
}
