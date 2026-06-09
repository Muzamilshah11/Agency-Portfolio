import Link from "next/link";
import {
  Users,
  Ticket,
  Target,
  FileText,
  Briefcase,
  Sparkles,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { requireAdmin, getAccessContext } from "@/lib/auth/rbac";
import { getDashboardData } from "@/lib/admin/dashboard";
import { Sparkline, BarChart, DonutChart } from "@/components/admin/charts";

export const dynamic = "force-dynamic";

function formatRelative(iso: string): string {
  try {
    const d = new Date(iso);
    const diff = Date.now() - d.getTime();
    const sec = Math.floor(diff / 1000);
    if (sec < 60) return `${sec}s ago`;
    const min = Math.floor(sec / 60);
    if (min < 60) return `${min}m ago`;
    const hr = Math.floor(min / 60);
    if (hr < 24) return `${hr}h ago`;
    const days = Math.floor(hr / 24);
    if (days < 30) return `${days}d ago`;
    return d.toLocaleDateString();
  } catch {
    return "—";
  }
}

const STATUS_COLORS: Record<string, string> = {
  OPEN: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  ASSIGNED: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  IN_PROGRESS: "bg-violet-500/20 text-violet-300 border-violet-500/30",
  RESOLVED: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  CLOSED: "bg-slate-500/20 text-foreground border-slate-500/30",
  REJECTED: "bg-red-500/20 text-red-300 border-red-500/30",
};

const PRIORITY_COLORS: Record<string, string> = {
  LOW: "text-muted-foreground",
  NORMAL: "text-blue-300",
  HIGH: "text-amber-300",
  URGENT: "text-red-400",
};

export default async function AdminDashboardPage() {
  const admin = await requireAdmin();
  const ctx = getAccessContext(admin);
  const data = await getDashboardData();

  const statCards = [
    {
      label: "Total Users",
      value: data.stats.totalUsers,
      sub: `${data.stats.totalClients} clients · ${data.stats.totalStaff} staff`,
      icon: Users,
      trend: "+12%",
      trendUp: true,
      href: "/admin/users",
    },
    {
      label: "Open Tickets",
      value: data.stats.openTickets + data.stats.inProgressTickets,
      sub: `${data.stats.resolvedTickets} resolved`,
      icon: Ticket,
      trend: "-3%",
      trendUp: false,
      href: "/admin/tickets",
    },
    {
      label: "New Leads (7d)",
      value: data.stats.newLeads,
      sub: `${data.stats.totalLeads} total`,
      icon: Target,
      trend: "+18%",
      trendUp: true,
      href: "/admin/leads",
    },
    {
      label: "Published Posts",
      value: data.stats.publishedPosts,
      sub: `${data.stats.draftPosts} drafts`,
      icon: FileText,
      trend: "—",
      trendUp: true,
      href: "/admin/cms/posts",
    },
  ];

  const donutData = data.ticketsByStatus.map((s) => ({
    label: s.status.replace("_", " "),
    value: s.count,
    color: STATUS_COLORS[s.status]?.includes("amber")
      ? "#f59e0b"
      : STATUS_COLORS[s.status]?.includes("blue")
        ? "#3b82f6"
        : STATUS_COLORS[s.status]?.includes("violet")
          ? "#8b5cf6"
          : STATUS_COLORS[s.status]?.includes("emerald")
            ? "#10b981"
            : "#64748b",
  }));

  const leadBar = data.leadsByDay.slice(-7).map((p) => ({
    label: p.date.slice(5),
    value: p.value,
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Operational overview &middot; welcome back, <span className="text-foreground">{admin.name}</span>
            {ctx.isDev ? (
              <span className="ml-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-semibold text-amber-300">
                DEV MODE
              </span>
            ) : null}
          </p>
        </div>
        <p className="text-xs text-muted-foreground">
          Last updated: {new Date().toLocaleString()}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((c) => {
          const Icon = c.icon;
          return (
            <Link
              key={c.label}
              href={c.href}
              className="group rounded-2xl border border-border bg-card p-4 transition-colors hover:border-border"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-xl bg-muted p-2">
                  <Icon className="h-4 w-4 text-blue-400" />
                </span>
                <span
                  className={`flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-medium ${
                    c.trendUp
                      ? "bg-emerald-500/10 text-emerald-400"
                      : "bg-red-500/10 text-red-400"
                  }`}
                >
                  {c.trendUp ? (
                    <TrendingUp className="h-2.5 w-2.5" />
                  ) : (
                    <TrendingDown className="h-2.5 w-2.5" />
                  )}
                  {c.trend}
                </span>
              </div>
              <p className="mt-3 text-2xl font-semibold text-foreground">{c.value}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{c.label}</p>
              <p className="mt-2 text-[10px] text-slate-600">{c.sub}</p>
            </Link>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-5 lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-foreground">Leads (last 14 days)</h2>
              <p className="text-xs text-muted-foreground">New leads from /get-quote and contact forms</p>
            </div>
            <Link
              href="/admin/leads"
              className="flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300"
            >
              View all <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <Sparkline
            data={data.leadsByDay}
            height={120}
            strokeClass="stroke-blue-500"
            fillClass="fill-blue-500/10"
          />
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <h2 className="mb-3 text-sm font-semibold text-foreground">Tickets by status</h2>
          <DonutChart data={donutData} size={140} />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-5 lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-foreground">Recent tickets</h2>
            <Link
              href="/admin/tickets"
              className="flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300"
            >
              All tickets <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          {data.recentTickets.length === 0 ? (
            <p className="rounded-xl border border-dashed border-border bg-background/50 p-6 text-center text-xs text-muted-foreground">
              No tickets yet
            </p>
          ) : (
            <ul className="divide-y divide-slate-800">
                {data.recentTickets.map((t) => (
                <li key={t.id} className="flex items-center gap-3 py-2.5 text-sm">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted">
                    <Ticket className="h-3.5 w-3.5 text-muted-foreground" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/admin/tickets/${t.id}`}
                      className="block truncate text-sm text-foreground hover:text-blue-300"
                    >
                      {t.title}
                    </Link>
                    <p className="flex items-center gap-2 text-[10px] text-muted-foreground">
                      <span>{t.department ?? "—"}</span>
                      <span>·</span>
                      <span className={PRIORITY_COLORS[t.priority] ?? "text-muted-foreground"}>
                        {t.priority}
                      </span>
                      <span>·</span>
                      <Clock className="h-2.5 w-2.5" />
                      {formatRelative(t.createdAt)}
                    </p>
                  </div>
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${
                      STATUS_COLORS[t.status] ?? STATUS_COLORS.OPEN
                    }`}
                  >
                    {t.status.replace("_", " ")}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <h2 className="mb-3 text-sm font-semibold text-foreground">Leads last 7 days</h2>
          <div className="h-40">
            <BarChart data={leadBar} />
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <QuickStat
          icon={Briefcase}
          label="Services"
          value={data.stats.totalServices}
          href="/admin/cms/services"
        />
        <QuickStat
          icon={Sparkles}
          label="Projects"
          value={data.stats.totalProjects}
          href="/admin/cms/projects"
        />
        <QuickStat
          icon={FileText}
          label="Research Papers"
          value={data.stats.totalResearchPapers}
          href="/admin/cms/posts"
        />
        <QuickStat
          icon={CheckCircle2}
          label="Tickets (all)"
          value={data.stats.totalTickets}
          href="/admin/tickets"
        />
      </div>
    </div>
  );
}

function QuickStat({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: number;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-border"
    >
      <span className="rounded-xl bg-muted p-2">
        <Icon className="h-4 w-4 text-blue-400" />
      </span>
      <div className="flex-1">
        <p className="text-lg font-semibold text-foreground">{value}</p>
        <p className="text-xs text-muted-foreground">{label}</p>
      </div>
      <ArrowRight className="h-3.5 w-3.5 text-slate-600" />
    </Link>
  );
}
