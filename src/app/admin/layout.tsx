import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: {
    default: "Admin Dashboard",
    template: `%s | Admin | ${SITE_CONFIG.name}`,
  },
  description: "Admin dashboard for ExpertMind OS — manage users, tickets, content, and analytics.",
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-background">
      <main className="p-4 sm:p-6 lg:p-8">{children}</main>
    </div>
  );
}
