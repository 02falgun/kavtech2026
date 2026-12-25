import type { Metadata } from "next";
import InnerHero from "@/components/InnerHero";
import Footer from "@/components/Footer";
import { PROFILE } from "@/data/site";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${PROFILE.name}'s portfolio website.`,
};

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-white text-[#0F1B2D]">
      <InnerHero
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle={`How ${PROFILE.name} handles messages and requests on this website.`}
      />

      <article className="mx-auto max-w-3xl space-y-8 px-4 py-14 text-base leading-relaxed text-[#334155]">
        <section>
          <h2 className="text-2xl font-bold tracking-tight text-[#0F1B2D]">
            Information collected
          </h2>
          <p className="mt-3">
            When you submit a message through the Contact page, you provide your name, email
            address, optional subject line, and message content. No advertising trackers, analytics
            pixels, or third-party profiling scripts are loaded on this site.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold tracking-tight text-[#0F1B2D]">How it is used</h2>
          <p className="mt-3">
            Inquiry details are used solely to review your message and reply to you directly. They
            are never sold, rented, or shared with third-party marketers.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold tracking-tight text-[#0F1B2D]">Security &amp; retention</h2>
          <p className="mt-3">
            Submissions are validated server-side and rate-limited by IP address to prevent abuse.
            Temporary rate-limit counters expire automatically within minutes.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold tracking-tight text-[#0F1B2D]">Contact</h2>
          <p className="mt-3">
            For any questions about this policy, email{" "}
            <a
              href={`mailto:${PROFILE.email}`}
              className="font-semibold text-[#2563EB] underline"
            >
              {PROFILE.email}
            </a>
            .
          </p>
        </section>
      </article>

      <Footer />
    </main>
  );
}
