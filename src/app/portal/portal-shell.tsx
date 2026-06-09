"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  FolderKanban,
  Receipt,
  MessageSquare,
  Menu,
  X,
  ChevronRight,
  Brain,
} from "lucide-react";
import { cn } from "@/lib/utils";

const PORTAL_NAV = [
  { href: "/portal", label: "Dashboard", icon: LayoutDashboard },
  { href: "/portal/projects", label: "Projects", icon: FolderKanban },
  { href: "/portal/invoices", label: "Invoices", icon: Receipt },
  { href: "/portal/messages", label: "Messages", icon: MessageSquare },
] as const;

export function PortalShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobile, setMobile] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setMobile(true)}
        className="fixed left-4 top-3 z-40 rounded-xl border border-border bg-card p-2 text-foreground shadow-lg lg:hidden"
        aria-label="Open portal menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      <AnimatePresence>
        {mobile ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobile(false)}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm lg:hidden"
          />
        ) : null}
      </AnimatePresence>

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-border bg-card transition-transform lg:sticky lg:top-0 lg:h-dvh lg:translate-x-0",
          mobile ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-border px-4">
          <Link href="/portal" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700">
              <Brain className="h-4 w-4 text-white" />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-foreground">Portal</p>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                ExpertMind OS
              </p>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setMobile(false)}
            className="rounded-xl p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground lg:hidden"
            aria-label="Close menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 scrollbar-thin" aria-label="Portal navigation">
          <ul className="space-y-1">
            {PORTAL_NAV.map((item) => {
              const Icon = item.icon;
              const active =
                pathname === item.href ||
                (item.href !== "/portal" && pathname.startsWith(item.href));
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobile(false)}
                    className={cn(
                      "group flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                      active
                        ? "bg-emerald-600/15 text-emerald-400"
                        : "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
                    )}
                    aria-current={active ? "page" : undefined}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </span>
                    {active ? <ChevronRight className="h-3.5 w-3.5" /> : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="border-t border-border p-3">
          <div className="rounded-xl border border-border bg-background/50 p-3">
            <Link
              href="/"
              className="block text-center text-[10px] text-muted-foreground hover:text-foreground"
            >
              Back to site
            </Link>
          </div>
        </div>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="sticky top-0 z-30 hidden h-16 items-center justify-between border-b border-border bg-card/80 px-6 backdrop-blur-md lg:flex">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Portal</span>
            <span aria-hidden="true">/</span>
            <span className="text-foreground">
              {PORTAL_NAV.find((n) => pathname === n.href || (n.href !== "/portal" && pathname.startsWith(n.href)))?.label ?? "Dashboard"}
            </span>
          </div>
        </header>
        <main className="flex-1 overflow-x-hidden p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </>
  );
}
