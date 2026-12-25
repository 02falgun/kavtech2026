import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "@/styles/globals.css";
import MotionProvider from "@/components/MotionProvider";
import { PROFILE } from "@/data/site";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.siteUrl),
  title: {
    default: `${PROFILE.name} | Software Engineering Portfolio`,
    template: `%s | ${PROFILE.name}`,
  },
  description:
    "Kavya Kumar Thakur portfolio: secure, scalable, high-performance software engineering projects and experience across React, Next.js, Node.js, and PostgreSQL.",
  keywords: [
    "Kavya Kumar Thakur",
    "software engineer",
    "React",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "portfolio",
  ],
  authors: [{ name: PROFILE.name }],
  openGraph: {
    title: `${PROFILE.name} | Software Engineering Portfolio`,
    description:
      "Secure, scalable, and responsive web products built with React, Node.js, and PostgreSQL.",
    type: "website",
    url: PROFILE.siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} | Software Engineering Portfolio`,
    description:
      "Secure, scalable, and high-performance software engineering portfolio.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className="min-h-screen bg-white text-[#0F1B2D] antialiased">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
