"use client";

import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ChatbotWidget } from "@/components/layout/chatbot-widget";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  return (
    <div className="flex min-h-dvh flex-col">
      {!isAdmin && <Navbar />}
      <main className={cn("flex-1", isAdmin ? "" : "pt-16")}>{children}</main>
      {!isAdmin && <Footer />}
      {!isAdmin && <ChatbotWidget />}
    </div>
  );
}
