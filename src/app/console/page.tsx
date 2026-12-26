import type { Metadata } from "next";
import { redirect } from "next/navigation";
import ConsoleWorkspace from "@/components/ConsoleWorkspace";
import { getAuthConfig, getServerSession } from "@/lib/auth";
import { getStorageMode, hasSupabaseWriteKey, readPortfolioContent } from "@/lib/content-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Console",
  robots: { index: false, follow: false, nocache: true },
};

export default async function ConsolePage() {
  const session = await getServerSession();
  if (!session) {
    redirect("/signin?next=/console");
  }

  const content = await readPortfolioContent({ fresh: true });
  const authConfig = getAuthConfig();

  return (
    <ConsoleWorkspace
      initialContent={content}
      adminEmail={session.email}
      storageMode={getStorageMode()}
      supabaseWriteReady={hasSupabaseWriteKey()}
      mfaEnabled={authConfig.mfaEnabled}
    />
  );
}
