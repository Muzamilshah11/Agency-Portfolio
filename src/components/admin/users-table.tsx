"use client";

import { useState, useTransition, useOptimistic } from "react";
import {
  Search,
  UserPlus,
  Trash2,
  Shield,
  Users as UsersIcon,
  Crown,
  Headphones,
} from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { updateUserRole, deleteUser, inviteUser } from "@/app/actions/users";
import type { UserRow } from "@/lib/admin/users";

const ROLE_BADGE: Record<string, { icon: React.ComponentType<{ className?: string }>; cls: string }> = {
  ADMIN: { icon: Crown, cls: "bg-violet-500/15 text-violet-300 border-violet-500/30" },
  STAFF: { icon: Shield, cls: "bg-blue-500/15 text-blue-300 border-blue-500/30" },
  CLIENT: { icon: Headphones, cls: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30" },
};

export function UsersTable({
  initialRows,
  total,
  page,
  pageSize,
  currentUserId,
}: {
  initialRows: UserRow[];
  total: number;
  page: number;
  pageSize: number;
  currentUserId: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [optimisticRoles, setOptimisticRoles] = useOptimistic<Record<string, string>, string>(
    {},
    (state, _key) => state,
  );
  const [search, setSearch] = useState(searchParams.get("q") ?? "");
  const [roleFilter, setRoleFilter] = useState(searchParams.get("role") ?? "");
  const [showInvite, setShowInvite] = useState(false);
  const [showDelete, setShowDelete] = useState<UserRow | null>(null);

  const updateUrl = (next: { q?: string; role?: string; page?: number }) => {
    const params = new URLSearchParams(searchParams.toString());
    if (next.q !== undefined) {
      if (next.q) params.set("q", next.q);
      else params.delete("q");
    }
    if (next.role !== undefined) {
      if (next.role) params.set("role", next.role);
      else params.delete("role");
    }
    if (next.page !== undefined) {
      if (next.page > 1) params.set("page", String(next.page));
      else params.delete("page");
    }
    router.replace(`/admin/users?${params.toString()}`, { scroll: false });
  };

  const onSearch = (value: string) => {
    setSearch(value);
    updateUrl({ q: value, page: 1 });
  };

  const onRoleFilter = (value: string) => {
    setRoleFilter(value);
    updateUrl({ role: value, page: 1 });
  };

  const onChangeRole = (userId: string, role: "ADMIN" | "STAFF" | "CLIENT") => {
    setError(null);
    setBusy(userId);
    setOptimisticRoles(userId);
    startTransition(async () => {
      const r = await updateUserRole({ userId, role });
      setBusy(null);
      if (!r.ok) setError(r.error ?? "Failed");
      else router.refresh();
    });
  };

  const onDelete = (u: UserRow) => {
    setError(null);
    setBusy(u.id);
    startTransition(async () => {
      const r = await deleteUser(u.id);
      setBusy(null);
      setShowDelete(null);
      if (!r.ok) setError(r.error ?? "Failed");
      else router.refresh();
    });
  };

  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center gap-2">
          <div className="relative max-w-sm flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={search}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Search by name or email…"
              className="w-full rounded-xl border border-border bg-card py-2 pl-9 pr-3 text-sm text-foreground placeholder-slate-500 outline-none focus:border-blue-500/50"
            />
          </div>
          <select
            value={roleFilter}
            onChange={(e) => onRoleFilter(e.target.value)}
            className="rounded-xl border border-border bg-card px-3 py-2 text-sm text-foreground outline-none focus:border-blue-500/50"
          >
            <option value="">All roles</option>
            <option value="ADMIN">Admins</option>
            <option value="STAFF">Staff</option>
            <option value="CLIENT">Clients</option>
          </select>
        </div>
        <button
          type="button"
          onClick={() => setShowInvite(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 px-3 py-2 text-sm font-medium text-white shadow-md shadow-blue-500/30 hover:opacity-90"
        >
          <UserPlus className="h-4 w-4" /> Invite user
        </button>
      </div>

      {error ? (
        <div className="rounded-xl border border-red-900/40 bg-red-950/40 px-3 py-2 text-sm text-red-300">
          {error}
        </div>
      ) : null}

      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-[10px] uppercase tracking-wider text-muted-foreground">
                <th className="px-4 py-3 font-semibold">User</th>
                <th className="px-4 py-3 font-semibold">Email</th>
                <th className="px-4 py-3 font-semibold">Role</th>
                <th className="px-4 py-3 font-semibold">Joined</th>
                <th className="px-4 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {initialRows.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center text-sm text-muted-foreground">
                    <UsersIcon className="mx-auto mb-2 h-8 w-8 text-slate-700" />
                    No users found
                  </td>
                </tr>
              ) : (
                initialRows.map((u) => {
                  const badge = ROLE_BADGE[u.role] ?? ROLE_BADGE.CLIENT;
                  const Icon = badge.icon;
                  const isSelf = u.id === currentUserId;
                  const currentRole = optimisticRoles[u.id] ?? u.role;
                  return (
                    <tr key={u.id} className="transition-colors hover:bg-card/60">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold text-foreground">
                            {u.avatarUrl ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={u.avatarUrl} alt="" className="h-9 w-9 rounded-full" />
                            ) : (
                              u.name?.[0]?.toUpperCase() ?? "?"
                            )}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate font-medium text-foreground">
                              {u.name}
                              {isSelf ? (
                                <span className="ml-2 text-[10px] text-muted-foreground">(you)</span>
                              ) : null}
                            </p>
                            {u.bio ? (
                              <p className="truncate text-xs text-muted-foreground">{u.bio}</p>
                            ) : null}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">{u.email}</td>
                      <td className="px-4 py-3">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium",
                            badge.cls,
                          )}
                        >
                          <Icon className="h-3 w-3" />
                          {currentRole}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-muted-foreground">
                        {new Date(u.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1.5">
                          <select
                            value={currentRole}
                            disabled={busy === u.id}
                            onChange={(e) =>
                              onChangeRole(u.id, e.target.value as "ADMIN" | "STAFF" | "CLIENT")
                            }
                            className="rounded-lg border border-border bg-background px-2 py-1 text-xs text-foreground outline-none focus:border-blue-500/50 disabled:opacity-50"
                            aria-label={`Change role for ${u.name}`}
                          >
                            <option value="ADMIN">Admin</option>
                            <option value="STAFF">Staff</option>
                            <option value="CLIENT">Client</option>
                          </select>
                          <button
                            type="button"
                            onClick={() => setShowDelete(u)}
                            disabled={isSelf || busy === u.id}
                            className="rounded-lg p-1.5 text-muted-foreground hover:bg-red-500/10 hover:text-red-400 disabled:opacity-30"
                            aria-label={`Delete ${u.name}`}
                            title={isSelf ? "Cannot delete yourself" : "Delete"}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t border-border bg-background/50 px-4 py-2.5 text-xs text-muted-foreground">
          <span>
            Showing {initialRows.length === 0 ? 0 : (page - 1) * pageSize + 1}-
            {(page - 1) * pageSize + initialRows.length} of {total}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => updateUrl({ page: page - 1 })}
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
              onClick={() => updateUrl({ page: page + 1 })}
              disabled={page >= totalPages}
              className="rounded-lg border border-border bg-card px-2.5 py-1 text-foreground hover:bg-accent disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {showInvite ? (
        <InviteModal
          onClose={() => setShowInvite(false)}
          onInvited={() => {
            setShowInvite(false);
            router.refresh();
          }}
        />
      ) : null}
      {showDelete ? (
        <DeleteModal
          user={showDelete}
          onClose={() => setShowDelete(null)}
          onConfirm={() => onDelete(showDelete)}
        />
      ) : null}
    </div>
  );
}

function InviteModal({
  onClose,
  onInvited,
}: {
  onClose: () => void;
  onInvited: () => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"ADMIN" | "STAFF" | "CLIENT">("CLIENT");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setErr(null);
    const r = await inviteUser({ firstName: name, email, role });
    setBusy(false);
    if (!r.ok) {
      setErr(r.error ?? "Failed");
      return;
    }
    onInvited();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm" onClick={onClose}>
      <form
        onSubmit={submit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-border bg-card p-5"
      >
        <h2 className="text-lg font-semibold text-foreground">Invite user</h2>
        <p className="mt-1 text-xs text-muted-foreground">Create a new account with a role.</p>
        <div className="mt-4 space-y-3">
          <Field label="Name">
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="form-input"
            />
          </Field>
          <Field label="Email">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-input"
            />
          </Field>
          <Field label="Role">
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as "ADMIN" | "STAFF" | "CLIENT")}
              className="form-input"
            >
              <option value="CLIENT">Client</option>
              <option value="STAFF">Staff</option>
              <option value="ADMIN">Admin</option>
            </select>
          </Field>
          {err ? <p className="text-xs text-red-400">{err}</p> : null}
        </div>
        <div className="mt-5 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-border bg-background px-3 py-1.5 text-sm text-foreground hover:bg-accent"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={busy}
            className="rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 px-3 py-1.5 text-sm font-medium text-white shadow-md shadow-blue-500/30 hover:opacity-90 disabled:opacity-50"
          >
            {busy ? "Inviting…" : "Invite"}
          </button>
        </div>
      </form>
    </div>
  );
}

function DeleteModal({
  user,
  onClose,
  onConfirm,
}: {
  user: UserRow;
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-md rounded-2xl border border-border bg-card p-5">
        <h2 className="text-lg font-semibold text-foreground">Delete user?</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Are you sure you want to delete <span className="font-semibold text-foreground">{user.name}</span>?
          This action cannot be undone.
        </p>
        <div className="mt-5 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-border bg-background px-3 py-1.5 text-sm text-foreground hover:bg-accent"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-xl bg-red-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-500"
          >
            Delete user
          </button>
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
