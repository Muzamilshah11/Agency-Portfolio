"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, Eye, X } from "lucide-react";
import type { AuditLogRow } from "@/lib/admin/audit";

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString();
}

const ACTION_CLS: Record<string, string> = {
  "user.create": "bg-emerald-500/15 text-emerald-300",
  "user.invite": "bg-blue-500/15 text-blue-300",
  "user.delete": "bg-red-500/15 text-red-300",
  "user.role.update": "bg-amber-500/15 text-amber-300",
  "user.profile.update": "bg-slate-500/15 text-foreground",
  "post.create": "bg-emerald-500/15 text-emerald-300",
  "post.update": "bg-blue-500/15 text-blue-300",
  "post.delete": "bg-red-500/15 text-red-300",
  "project.create": "bg-emerald-500/15 text-emerald-300",
  "project.update": "bg-blue-500/15 text-blue-300",
  "project.delete": "bg-red-500/15 text-red-300",
  "service.create": "bg-emerald-500/15 text-emerald-300",
  "service.update": "bg-blue-500/15 text-blue-300",
  "service.delete": "bg-red-500/15 text-red-300",
};

function actionClass(action: string): string {
  if (ACTION_CLS[action]) return ACTION_CLS[action];
  if (action.endsWith(".create") || action.endsWith(".invite")) {
    return "bg-emerald-500/15 text-emerald-300";
  }
  if (action.endsWith(".delete")) return "bg-red-500/15 text-red-300";
  if (action.endsWith(".update")) return "bg-blue-500/15 text-blue-300";
  return "bg-slate-500/15 text-foreground";
}

export function AuditLogTable({
  rows,
  total,
  page,
  pageSize,
  actions: _actions,
  resources,
}: {
  rows: AuditLogRow[];
  total: number;
  page: number;
  pageSize: number;
  actions: string[];
  resources: string[];
}) {
  const router = useRouter();
  const sp = useSearchParams();
  const [search, setSearch] = useState(sp.get("action") ?? "");
  const [open, setOpen] = useState<AuditLogRow | null>(null);

  const updateUrl = (next: Record<string, string | undefined>) => {
    const params = new URLSearchParams(sp.toString());
    for (const [k, v] of Object.entries(next)) {
      if (v) params.set(k, v);
      else params.delete(k);
    }
    params.delete("page");
    router.replace(`/admin/audit-log?${params.toString()}`, { scroll: false });
  };

  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative max-w-sm flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              updateUrl({ action: e.target.value });
            }}
            placeholder="Filter by action…"
            className="w-full rounded-xl border border-border bg-card py-2 pl-9 pr-3 text-sm text-foreground placeholder-slate-500 outline-none focus:border-blue-500/50"
          />
        </div>
        <select
          defaultValue={sp.get("resource") ?? ""}
          onChange={(e) => updateUrl({ resource: e.target.value })}
          className="rounded-xl border border-border bg-card px-3 py-2 text-sm text-foreground"
        >
          <option value="">All resources</option>
          {resources.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left text-[10px] uppercase tracking-wider text-muted-foreground">
              <th className="px-4 py-3 font-semibold">When</th>
              <th className="px-4 py-3 font-semibold">Actor</th>
              <th className="px-4 py-3 font-semibold">Action</th>
              <th className="px-4 py-3 font-semibold">Resource</th>
              <th className="px-4 py-3 font-semibold">Resource ID</th>
              <th className="px-4 py-3 text-right font-semibold">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center text-sm text-muted-foreground">
                  No audit log entries match the filter
                </td>
              </tr>
            ) : (
              rows.map((r) => (
                <tr key={r.id} className="transition-colors hover:bg-card/60">
                  <td className="whitespace-nowrap px-4 py-2.5 text-xs text-foreground">
                    {formatDate(r.createdAt)}
                  </td>
                  <td className="px-4 py-2.5 text-xs">
                    <p className="text-foreground">{r.userName}</p>
                    <p className="text-muted-foreground">{r.userEmail}</p>
                  </td>
                  <td className="px-4 py-2.5">
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 font-mono text-[10px] font-medium ${actionClass(
                        r.action,
                      )}`}
                    >
                      {r.action}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-xs text-foreground">{r.resource}</td>
                  <td className="px-4 py-2.5 font-mono text-[10px] text-muted-foreground">
                    {r.resourceId ?? "—"}
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    {r.details ? (
                      <button
                        type="button"
                        onClick={() => setOpen(r)}
                        className="rounded-lg p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground"
                        aria-label="View details"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </button>
                    ) : null}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        <div className="flex items-center justify-between border-t border-border bg-background/50 px-4 py-2.5 text-xs text-muted-foreground">
          <span>{total} entries</span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                const params = new URLSearchParams(sp.toString());
                if (page > 1) params.set("page", String(page - 1));
                else params.delete("page");
                router.replace(`/admin/audit-log?${params.toString()}`, { scroll: false });
              }}
              disabled={page <= 1}
              className="rounded-lg border border-border bg-card px-2.5 py-1 text-foreground hover:bg-accent disabled:opacity-40"
            >
              Previous
            </button>
            <span className="px-2">
              {page} / {totalPages}
            </span>
            <button
              type="button"
              onClick={() => {
                const params = new URLSearchParams(sp.toString());
                params.set("page", String(page + 1));
                router.replace(`/admin/audit-log?${params.toString()}`, { scroll: false });
              }}
              disabled={page >= totalPages}
              className="rounded-lg border border-border bg-card px-2.5 py-1 text-foreground hover:bg-accent disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm"
          onClick={() => setOpen(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl border border-border bg-card p-5"
          >
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-foreground">Audit entry details</h2>
              <button
                type="button"
                onClick={() => setOpen(null)}
                className="rounded-lg p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <dl className="space-y-2 text-xs">
              <Row k="When">{formatDate(open.createdAt)}</Row>
              <Row k="Actor">
                {open.userName} &lt;{open.userEmail}&gt;
              </Row>
              <Row k="Action">
                <span className="font-mono">{open.action}</span>
              </Row>
              <Row k="Resource">
                {open.resource}
                {open.resourceId ? <span className="text-muted-foreground"> · {open.resourceId}</span> : null}
              </Row>
              {open.ipAddress ? <Row k="IP address">{open.ipAddress}</Row> : null}
              <Row k="Details">
                <pre className="overflow-x-auto rounded-lg border border-border bg-background/50 p-3 font-mono text-[10px] text-foreground">
                  {JSON.stringify(open.details, null, 2)}
                </pre>
              </Row>
            </dl>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function Row({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-3 gap-3 border-b border-border/60 pb-2 last:border-0">
      <dt className="text-muted-foreground">{k}</dt>
      <dd className="col-span-2 text-foreground">{children}</dd>
    </div>
  );
}
