import type { Metadata } from "next";
import { PortalShell } from "./portal-shell";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: {
    default: "Client Portal",
    template: "%s | Portal | ExpertMind OS",
  },
  description: "Client portal for ExpertMind OS — manage projects, invoices, and messages.",
  robots: { index: false, follow: false },
};

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-dvh bg-background">
      <PortalShell>{children}</PortalShell>
    </div>
  );
}
