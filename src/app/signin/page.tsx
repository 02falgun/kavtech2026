import type { Metadata } from "next";
import { redirect } from "next/navigation";
import SigninForm from "@/components/SigninForm";
import { getAuthConfig, getServerSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Sign In",
  robots: { index: false, follow: false, nocache: true },
};

export default async function SignInPage() {
  const session = await getServerSession();
  if (session) {
    redirect("/console");
  }

  const config = getAuthConfig();

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F4F8FC] px-4 py-12">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src="/assets/hero-sky.jpg"
          alt=""
          width={1344}
          height={756}
          className="h-full w-full object-cover object-top opacity-75"
        />
        <div className="absolute inset-0 bg-white/45 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <SigninForm configured={config.configured} mfaEnabled={config.mfaEnabled} />
      </div>
    </main>
  );
}
