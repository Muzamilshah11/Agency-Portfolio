"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Search,
  ChevronDown,
  ChevronRight,
  Save,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { updateTicketStatus, assignTicket } from "@/app/actions/tickets";
import type { AdminTicketRow } from "@/lib/admin/tickets";
import type { TicketStatus } from "@/lib/tickets/status";

const STATUS_OPTIONS: Array<{ value: TicketStatus; label: string; cls: string }> = [
  { value: "OPEN", label: "Open", cls: "bg-amber-500/15 text-amber-300 border-amber-500/30" },
  { value: "ASSIGNED", label: "Assigned", cls: "bg-blue-500/15 text-blue-300 border-blue-500/30" },
  { value: "IN_PROGRESS", label: "In Progress", cls: "bg-violet-500/15 text-violet-300 border-violet-500/30" },
  { value: "RESOLVED", label: "Resolved", cls: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30" },
  { value: "CLOSED", label: "Closed", cls: "bg-slate-500/15 text-foreground border-slate-500/30" },
  { value: "REJECTED", label: "Rejected", cls: "bg-red-500/15 text-red-300 border-red-500/30" },
];

const PRIORITY_OPTIONS = [
  { value: "LOW", label: "Low", cls: "text-muted-foreground" },
  { value: "MEDIUM", label: "Medium", cls: "text-blue-300" },
  { value: "HIGH", label: "High", cls: "text-amber-300" },
  { value: "URGENT", label: "Urgent", cls: "text-red-400" },
];

function statusBadge(s: TicketStatus) {
  return STATUS_OPTIONS.find((o) => o.value === s) ?? STATUS_OPTIONS[0];
}

export function TicketsTable({
  initialRows,
  total,
  page,
  pageSize,
  staff,
}: {
  initialRows: AdminTicketRow[];
  total: number;
  page: number;
  pageSize: number;
  staff: Array<{ id: string; name: string; email: string }>;
}) {
  const router = useRouter();
  const sp = useSearchParams();
  const [, startTransition] = useTransition();
  const [busy, setBusy] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [comment, setComment] = useState("");
  const [assignee, setAssignee] = useState<string>("");
  const [nextStatus, setNextStatus] = useState<TicketStatus | "">("");

  const updateUrl = (next: Record<string, string | undefined>) => {
    const params = new URLSearchParams(sp.toString());
    for (const [k, v] of Object.entries(next)) {
      if (v) params.set(k, v);
      else params.delete(k);
    }
    params.delete("page");
    router.replace(`/admin/tickets?${params.toString()}`, { scroll: false });
  };

  const onAction = async (ticket: AdminTicketRow) => {
    setBusy(ticket.id);
    const tasks: Array<Promise<{ success: boolean; message: string }>> = [];
    if (assignee && assignee !== ticket.assignedToId) {
      tasks.push(assignTicket({ ticketRef: ticket.ticketId, userId: assignee, actorId: "admin" }));
    }
    if (nextStatus && nextStatus !== ticket.status) {
      tasks.push(updateTicketStatus({ ticketRef: ticket.ticketId, status: nextStatus, comment: comment || undefined, actorId: "admin" }));
    }
    const results = await Promise.all(tasks);
    setBusy(null);
    setOpenId(null);
    setComment("");
    setAssignee("");
    setNextStatus("");
    if (results.some((r) => !r.success)) {
      console.error("ticket update failed", results);
    }
    startTransition(() => router.refresh());
  };

  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative max-w-sm flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            defaultValue={sp.get("q") ?? ""}
            onChange={(e) => updateUrl({ q: e.target.value })}
            placeholder="Search ticket id, name, email…"
            className="w-full rounded-xl border border-border bg-card py-2 pl-9 pr-3 text-sm text-foreground placeholder-slate-500 outline-none focus:border-blue-500/50"
          />
        </div>
        <select
          defaultValue={sp.get("status") ?? ""}
          onChange={(e) => updateUrl({ status: e.target.value })}
          className="rounded-xl border border-border bg-card px-3 py-2 text-sm text-foreground"
        >
          <option value="">All statuses</option>
          {STATUS_OPTIONS.map((s) => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>
        <select
          defaultValue={sp.get("priority") ?? ""}
          onChange={(e) => updateUrl({ priority: e.target.value })}
          className="rounded-xl border border-border bg-card px-3 py-2 text-sm text-foreground"
        >
          <option value="">All priorities</option>
          {PRIORITY_OPTIONS.map((p) => (
            <option key={p.value} value={p.value}>{p.label}</option>
          ))}
        </select>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-[10px] uppercase tracking-wider text-muted-foreground">
                <th className="px-4 py-3 font-semibold">Ticket</th>
                <th className="px-4 py-3 font-semibold">Submitter</th>
                <th className="px-4 py-3 font-semibold">Department</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Priority</th>
                <th className="px-4 py-3 font-semibold">Assignee</th>
                <th className="px-4 py-3 text-right font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {initialRows.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-sm text-muted-foreground">
                    No tickets match your filters
                  </td>
                </tr>
              ) : (
                initialRows.map((t) => {
                  const sb = statusBadge(t.status);
                  const isOpen = openId === t.id;
                  return (
                    <tr key={t.id} className="align-top">
                      <td className="px-4 py-3">
                        <Link
                          href={`/admin/tickets/${t.id}`}
                          className="font-mono text-xs text-blue-400 hover:underline"
                        >
                          {t.ticketId}
                        </Link>
                        <p className="mt-0.5 line-clamp-2 text-sm text-foreground">
                          {t.title}
                        </p>
                        <p className="mt-0.5 text-[10px] text-muted-foreground">
                          {new Date(t.createdAt).toLocaleString()}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-xs">
                        <p className="text-foreground">{t.submitterName}</p>
                        <p className="text-muted-foreground">{t.submitterEmail}</p>
                      </td>
                      <td className="px-4 py-3 text-xs text-foreground">{t.department}</td>
                      <td className="px-4 py-3">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium",
                            sb.cls,
                          )}
                        >
                          {sb.label}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs">
                        <span
                          className={cn(
                            "font-semibold",
                            PRIORITY_OPTIONS.find((p) => p.value === t.priority)?.cls,
                          )}
                        >
                          {t.priority}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-foreground">
                        {t.assignedToName ?? (
                          <span className="text-muted-foreground">Unassigned</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            setOpenId(isOpen ? null : t.id);
                            setAssignee(t.assignedToId ?? "");
                            setNextStatus("");
                            setComment("");
                          }}
                          className={cn(
                            "inline-flex items-center gap-1 rounded-lg border border-border bg-background px-2 py-1 text-xs text-foreground hover:bg-accent",
                            isOpen && "border-blue-500/50 bg-blue-500/10 text-blue-300",
                          )}
                        >
                          {isOpen ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
                          {isOpen ? "Close" : "Manage"}
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {openId
          ? (() => {
              const t = initialRows.find((x) => x.id === openId);
              if (!t) return null;
              return (
                <div className="border-t border-border bg-background/60 p-4">
                  <div className="grid gap-3 sm:grid-cols-3">
                    <Field label="Status">
                      <select
                        value={nextStatus || t.status}
                        onChange={(e) => setNextStatus(e.target.value as TicketStatus)}
                        className="form-input"
                      >
                        {STATUS_OPTIONS.map((s) => (
                          <option key={s.value} value={s.value}>{s.label}</option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Assign to">
                      <select
                        value={assignee}
                        onChange={(e) => setAssignee(e.target.value)}
                        className="form-input"
                      >
                        <option value="">— Unassigned —</option>
                        {staff.map((u) => (
                          <option key={u.id} value={u.id}>{u.name} &lt;{u.email}&gt;</option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Comment">
                      <input
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Optional note for audit log"
                        className="form-input"
                      />
                    </Field>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setOpenId(null)}
                      className="rounded-xl border border-border bg-card px-3 py-1.5 text-xs text-foreground hover:bg-accent"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => onAction(t)}
                      disabled={busy === t.id}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 px-3 py-1.5 text-xs font-medium text-white shadow-md shadow-blue-500/30 hover:opacity-90 disabled:opacity-50"
                    >
                      {busy === t.id ? <Loader2 className="h-3 w-3 animate-spin" /> : <Save className="h-3 w-3" />}
                      Save changes
                    </button>
                  </div>
                </div>
              );
            })()
          : null}

        <div className="flex items-center justify-between border-t border-border bg-background/50 px-4 py-2.5 text-xs text-muted-foreground">
          <span>{total} total tickets</span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                const params = new URLSearchParams(sp.toString());
                if (page > 1) params.set("page", String(page - 1));
                else params.delete("page");
                router.replace(`/admin/tickets?${params.toString()}`, { scroll: false });
              }}
              disabled={page <= 1}
              className="rounded-lg border border-border bg-card px-2.5 py-1 text-foreground hover:bg-accent disabled:opacity-40"
            >
              Previous
            </button>
            <span className="px-2">{page} / {totalPages}</span>
            <button
              type="button"
              onClick={() => {
                const params = new URLSearchParams(sp.toString());
                params.set("page", String(page + 1));
                router.replace(`/admin/tickets?${params.toString()}`, { scroll: false });
              }}
              disabled={page >= totalPages}
              className="rounded-lg border border-border bg-card px-2.5 py-1 text-foreground hover:bg-accent disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block text-xs">
      <span className="mb-1 block font-medium uppercase tracking-wider text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}
