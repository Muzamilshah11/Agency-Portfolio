import type { Metadata } from "next";
import Link from "next/link";
import {
  FolderKanban,
  Receipt,
  MessageSquare,
  ArrowRight,
  CheckCircle2,
  Clock,
  AlertCircle,
} from "lucide-react";
import { requirePortalUser } from "@/lib/auth/client";
import { getClientDashboard } from "@/lib/portal/dashboard";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

const STATUS_CLS: Record<string, string> = {
  ACTIVE: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  IN_PROGRESS: "bg-blue-500/15 text-blue-300 border-blue-500/30",
  PENDING: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  COMPLETED: "bg-slate-500/15 text-foreground border-slate-500/30",
  CANCELLED: "bg-red-500/15 text-red-300 border-red-500/30",
};

function statusBadge(status: string) {
  const cls = STATUS_CLS[status] ?? STATUS_CLS.PENDING;
  return (
    <span className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${cls}`}>
      {status.replace("_", " ")}
    </span>
  );
}

export default async function PortalDashboardPage() {
  const client = await requirePortalUser();
  const data = await getClientDashboard(client.dbClientId ?? "");

  const isOnboarded = Boolean(client.dbClientId);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">
          Welcome, {client.name}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {client.company
            ? `${client.company}`
            : "Your client portal"}
          {!isOnboarded ? (
            <span className="ml-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-semibold text-amber-300">
              Pending setup
            </span>
          ) : null}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-4">
          <FolderKanban className="mb-2 h-5 w-5 text-emerald-400" />
          <p className="text-2xl font-semibold text-foreground">
            {data.totalProjects}
          </p>
          <p className="text-xs text-muted-foreground">Projects</p>
          <p className="mt-2 text-[10px] text-slate-600">
            {data.activeProjects} active
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4">
          <Receipt className="mb-2 h-5 w-5 text-blue-400" />
          <p className="text-2xl font-semibold text-foreground">
            {data.totalInvoices}
          </p>
          <p className="text-xs text-muted-foreground">Invoices</p>
          <p className="mt-2 text-[10px] text-slate-600">
            {data.paidInvoices} paid
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4">
          <MessageSquare className="mb-2 h-5 w-5 text-violet-400" />
          <p className="text-2xl font-semibold text-foreground">
            {data.unreadMessages}
          </p>
          <p className="text-xs text-muted-foreground">Unread messages</p>
          <p className="mt-2 text-[10px] text-slate-600">
            {data.messages.length} total
          </p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-foreground">Projects</h2>
            <Link
              href="/portal/projects"
              className="flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300"
            >
              All <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          {data.projects.length === 0 ? (
            <p className="rounded-xl border border-dashed border-border bg-background/50 p-6 text-center text-xs text-muted-foreground">
              {isOnboarded
                ? "No projects assigned yet"
                : "Your profile is pending setup"}
            </p>
          ) : (
            <ul className="divide-y divide-slate-800">
              {data.projects.slice(0, 5).map((p) => (
                <li
                  key={p.id}
                  className="flex items-center justify-between gap-3 py-2.5"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm text-foreground">{p.name}</p>
                    <p className="flex items-center gap-1 text-[10px] text-muted-foreground">
                      <Clock className="h-2.5 w-2.5" />
                      {p.deadline
                        ? new Date(p.deadline).toLocaleDateString()
                        : "No deadline"}
                    </p>
                  </div>
                  {statusBadge(p.status)}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-foreground">Invoices</h2>
            <Link
              href="/portal/invoices"
              className="flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300"
            >
              All <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          {data.invoices.length === 0 ? (
            <p className="rounded-xl border border-dashed border-border bg-background/50 p-6 text-center text-xs text-muted-foreground">
              No invoices yet
            </p>
          ) : (
            <ul className="divide-y divide-slate-800">
              {data.invoices.slice(0, 5).map((inv) => (
                <li
                  key={inv.id}
                  className="flex items-center justify-between gap-3 py-2.5"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-mono text-foreground">
                      {inv.invoiceNumber}
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      ${inv.amount}
                      {inv.dueDate
                        ? ` · Due ${new Date(inv.dueDate).toLocaleDateString()}`
                        : ""}
                    </p>
                  </div>
                  {inv.status === "PAID" ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                      <CheckCircle2 className="h-2.5 w-2.5" /> Paid
                    </span>
                  ) : inv.status === "OVERDUE" ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-red-500/30 bg-red-500/15 px-2 py-0.5 text-[10px] font-medium text-red-300">
                      <AlertCircle className="h-2.5 w-2.5" /> Overdue
                    </span>
                  ) : (
                    statusBadge(inv.status)
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-5">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-foreground">
            Recent messages
          </h2>
          <Link
            href="/portal/messages"
            className="flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300"
          >
            All <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        {data.messages.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border bg-background/50 p-6 text-center text-xs text-muted-foreground">
            No messages
          </p>
        ) : (
          <ul className="divide-y divide-slate-800">
            {data.messages.slice(0, 5).map((m) => (
              <li
                key={m.id}
                className="flex items-start gap-3 py-2.5"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-[10px] font-semibold text-emerald-300">
                  {m.senderName[0]?.toUpperCase() ?? "?"}
                </span>
                <div className="min-w-0 flex-1">
                  <p
                    className={`line-clamp-2 text-xs ${
                      !m.read ? "font-semibold text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {m.content}
                  </p>
                  <p className="mt-0.5 text-[10px] text-muted-foreground">
                    {m.senderName} · {new Date(m.createdAt).toLocaleDateString()}
                    {!m.read ? (
                      <span className="ml-2 inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    ) : null}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {!isOnboarded ? (
        <div className="rounded-2xl border border-amber-900/40 bg-amber-950/20 p-5 text-xs text-amber-300">
          <p className="font-semibold">Account pending setup</p>
          <p className="mt-1 text-amber-400/80">
            Your client account has been created but a portal profile has not yet
            been linked. Data will appear here once an admin assigns projects or
            invoices to your account.
          </p>
        </div>
      ) : null}
    </div>
  );
}
