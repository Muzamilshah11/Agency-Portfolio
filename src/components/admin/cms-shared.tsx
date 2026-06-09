"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Plus, Trash2, Save, X, Edit } from "lucide-react";

export function CmsList<T extends { id: string; title: string; slug: string }>({
  items,
  title,
  columns,
  newHref,
  editHref,
  onDelete,
}: {
  items: T[];
  title: string;
  newHref: string;
  editHref: string;
  columns: Array<{
    header: string;
    cell: (item: T) => React.ReactNode;
    className?: string;
  }>;
  onDelete: (id: string) => Promise<{ ok: boolean; error?: string }>;
}) {
  const router = useRouter();
  const [, startTransition] = useTransition();
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this item? This cannot be undone.")) return;
    setBusy(id);
    setError(null);
    const r = await onDelete(id);
    setBusy(null);
    if (!r.ok) {
      setError(r.error ?? "Delete failed");
      return;
    }
    startTransition(() => router.refresh());
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">{title}</h1>
        <Link
          href={newHref}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 px-3 py-2 text-sm font-medium text-white shadow-md shadow-blue-500/30 hover:opacity-90"
        >
          <Plus className="h-4 w-4" /> New
        </Link>
      </div>
      {error ? (
        <div className="rounded-xl border border-red-900/40 bg-red-950/40 px-3 py-2 text-sm text-red-300">
          {error}
        </div>
      ) : null}
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left text-[10px] uppercase tracking-wider text-muted-foreground">
              <th className="px-4 py-3 font-semibold">Title</th>
              {columns.map((c, i) => (
                <th key={i} className={`px-4 py-3 font-semibold ${c.className ?? ""}`}>
                  {c.header}
                </th>
              ))}
              <th className="px-4 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {items.length === 0 ? (
              <tr>
                <td colSpan={columns.length + 2} className="px-4 py-12 text-center text-sm text-muted-foreground">
                  No items yet
                </td>
              </tr>
            ) : (
              items.map((item) => (
                <tr key={item.id} className="transition-colors hover:bg-card/60">
                  <td className="px-4 py-3">
                    <p className="font-medium text-foreground">{item.title}</p>
                    <p className="font-mono text-[10px] text-muted-foreground">/{item.slug}</p>
                  </td>
                  {columns.map((c, i) => (
                    <td key={i} className={`px-4 py-3 text-xs ${c.className ?? ""}`}>
                      {c.cell(item)}
                    </td>
                  ))}
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <Link
                        href={`${editHref}${item.id}`}
                        className="rounded-lg p-1.5 text-muted-foreground hover:bg-blue-500/10 hover:text-blue-400"
                        aria-label={`Edit ${item.title}`}
                      >
                        <Edit className="h-3.5 w-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        disabled={busy === item.id}
                        className="rounded-lg p-1.5 text-muted-foreground hover:bg-red-500/10 hover:text-red-400 disabled:opacity-30"
                        aria-label={`Delete ${item.title}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function CmsFormShell({
  title,
  children,
  onSubmit,
  submitLabel = "Save",
}: {
  title: string;
  children: React.ReactNode;
  onSubmit: (data: Record<string, unknown>) => Promise<{ ok: boolean; error?: string }>;
  submitLabel?: string;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handle = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    const fd = new FormData(e.currentTarget);
    const obj: Record<string, unknown> = {};
    for (const [k, v] of fd.entries()) {
      if (typeof v === "string") {
        if (k.endsWith("[]")) {
          const base = k.slice(0, -2);
          const arr = (obj[base] as string[] | undefined) ?? [];
          arr.push(v);
          obj[base] = arr;
        } else {
          obj[k] = v;
        }
      }
    }
    const r = await onSubmit(obj);
    setBusy(false);
    if (!r.ok) setError(r.error ?? "Save failed");
  };

  return (
    <form onSubmit={handle} className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">{title}</h1>
        <div className="flex items-center gap-2">
          <Link
            href="../"
            className="inline-flex items-center gap-1 rounded-xl border border-border bg-card px-3 py-1.5 text-sm text-foreground hover:bg-accent"
          >
            <X className="h-3.5 w-3.5" /> Cancel
          </Link>
          <button
            type="submit"
            disabled={busy}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 px-3 py-1.5 text-sm font-medium text-white shadow-md shadow-blue-500/30 hover:opacity-90 disabled:opacity-50"
          >
            <Save className="h-3.5 w-3.5" /> {busy ? "Saving…" : submitLabel}
          </button>
        </div>
      </div>
      {error ? (
        <div className="rounded-xl border border-red-900/40 bg-red-950/40 px-3 py-2 text-sm text-red-300">
          {error}
        </div>
      ) : null}
      <div className="space-y-4 rounded-2xl border border-border bg-card p-5">
        {children}
      </div>
    </form>
  );
}

/* ─── Posts ─────────────────────────── */
type PostItem = { id: string; title: string; slug: string; status: string; publishedAt: string | null; tags: string[] };

const STATUS_CLS: Record<string, string> = {
  DRAFT: "bg-slate-500/15 text-foreground border-slate-500/30",
  PUBLISHED: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  ARCHIVED: "bg-red-500/15 text-red-300 border-red-500/30",
};

export function PostsList(props: Omit<Parameters<typeof CmsList<PostItem>>[0], "columns">) {
  return (
    <CmsList<PostItem>
      {...props}
      columns={[
        {
          header: "Status",
          cell: (p) => (
            <span
              className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${
                STATUS_CLS[p.status] ?? STATUS_CLS.DRAFT
              }`}
            >
              {p.status}
            </span>
          ),
        },
        {
          header: "Tags",
          cell: (p) =>
            p.tags.length === 0 ? (
              <span className="text-muted-foreground">—</span>
            ) : (
              <div className="flex flex-wrap gap-1">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-border bg-muted px-1.5 py-0.5 text-[9px] text-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            ),
        },
        {
          header: "Published",
          cell: (p) =>
            p.publishedAt ? (
              <span className="text-muted-foreground">
                {new Date(p.publishedAt).toLocaleDateString()}
              </span>
            ) : (
              <span className="text-muted-foreground">—</span>
            ),
        },
      ]}
    />
  );
}

/* ─── Projects ─────────────────────────── */
type ProjectItem = { id: string; title: string; slug: string; technologies: string[]; featured: boolean; order: number };

export function ProjectsList(props: Omit<Parameters<typeof CmsList<ProjectItem>>[0], "columns">) {
  return (
    <CmsList<ProjectItem>
      {...props}
      columns={[
        {
          header: "Tech",
          cell: (p) => (
            <div className="flex flex-wrap gap-1">
              {p.technologies.slice(0, 3).map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-border bg-muted px-1.5 py-0.5 text-[9px] text-foreground"
                >
                  {t}
                </span>
              ))}
              {p.technologies.length > 3 ? (
                <span className="text-[9px] text-muted-foreground">+{p.technologies.length - 3}</span>
              ) : null}
            </div>
          ),
        },
        {
          header: "Featured",
          cell: (p) =>
            p.featured ? (
              <span className="rounded-full border border-amber-500/30 bg-amber-500/15 px-2 py-0.5 text-[10px] text-amber-300">
                Featured
              </span>
            ) : (
              <span className="text-muted-foreground">—</span>
            ),
        },
        {
          header: "Order",
          cell: (p) => <span className="font-mono text-muted-foreground">{p.order}</span>,
        },
      ]}
    />
  );
}

/* ─── Services ─────────────────────────── */
type ServiceItem = { id: string; title: string; slug: string; icon: string | null; order: number };

export function ServicesList(props: Omit<Parameters<typeof CmsList<ServiceItem>>[0], "columns">) {
  return (
    <CmsList<ServiceItem>
      {...props}
      columns={[
        {
          header: "Icon",
          cell: (s) => (
            <span className="font-mono text-[10px] text-muted-foreground">{s.icon ?? "—"}</span>
          ),
        },
        {
          header: "Order",
          cell: (s) => <span className="font-mono text-muted-foreground">{s.order}</span>,
        },
      ]}
    />
  );
}

export function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      {children}
      {hint ? <span className="mt-1 block text-[10px] text-muted-foreground">{hint}</span> : null}
    </label>
  );
}
