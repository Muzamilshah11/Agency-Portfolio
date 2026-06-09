import type { Metadata } from "next";
import { Sidebar } from "@/components/layout/sidebar";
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
    <div className="flex min-h-dvh bg-background">
      <Sidebar />
      <div className="flex flex-1 flex-col lg:pl-0">
        <main className="flex-1 overflow-x-hidden p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
