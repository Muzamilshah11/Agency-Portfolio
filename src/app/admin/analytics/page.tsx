import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth/rbac";
import { getDashboardData } from "@/lib/admin/dashboard";
import { Sparkline, BarChart, DonutChart } from "@/components/admin/charts";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Analytics",
  robots: { index: false, follow: false },
};

const STATUS_COLORS_BG: Record<string, string> = {
  OPEN: "#f59e0b",
  ASSIGNED: "#3b82f6",
  IN_PROGRESS: "#8b5cf6",
  RESOLVED: "#10b981",
  CLOSED: "#64748b",
  REJECTED: "#ef4444",
};

export default async function AdminAnalyticsPage() {
  await requireAdmin();
  const d = await getDashboardData();

  const totals = [
    { label: "Users", value: d.stats.totalUsers, sub: d.stats.totalClients + " clients" },
    { label: "Tickets", value: d.stats.totalTickets, sub: d.stats.openTickets + " open" },
    { label: "Leads", value: d.stats.totalLeads, sub: d.stats.newLeads + " new (7d)" },
    { label: "Posts", value: d.stats.totalPosts, sub: d.stats.publishedPosts + " published" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
        <p className="mt-1 text-sm text-muted-foreground">Operational trends and breakdowns.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {totals.map((t) => (
          <div key={t.label} className="rounded-2xl border border-border bg-card p-4">
            <p className="text-2xl font-semibold text-foreground">{t.value}</p>
            <p className="text-xs text-muted-foreground">{t.label}</p>
            <p className="mt-2 text-[10px] text-slate-600">{t.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-5">
          <h2 className="mb-3 text-sm font-semibold text-foreground">Leads — last 14 days</h2>
          <Sparkline data={d.leadsByDay} height={140} />
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <h2 className="mb-3 text-sm font-semibold text-foreground">Tickets — last 14 days</h2>
          <Sparkline
            data={d.ticketsByDay}
            height={140}
            strokeClass="stroke-violet-500"
            fillClass="fill-violet-500/10"
          />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-5">
          <h2 className="mb-3 text-sm font-semibold text-foreground">Tickets by status</h2>
          <DonutChart
            data={d.ticketsByStatus.map((s) => ({
              label: s.status.replace("_", " "),
              value: s.count,
              color: STATUS_COLORS_BG[s.status] ?? "#64748b",
            }))}
            size={160}
          />
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <h2 className="mb-3 text-sm font-semibold text-foreground">Leads — last 7 days</h2>
          <div className="h-44">
            <BarChart
              data={d.leadsByDay.slice(-7).map((p) => ({ label: p.date.slice(5), value: p.value }))}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
