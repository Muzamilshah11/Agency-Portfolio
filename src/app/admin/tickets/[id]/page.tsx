import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, User as UserIcon, Calendar, Tag } from "lucide-react";
import { requireAdmin } from "@/lib/auth/rbac";
import { getTicketDetail, listStaff } from "@/lib/admin/tickets";
import { assignTicket, updateTicketStatus } from "@/app/actions/tickets";
import type { TicketStatus } from "@/lib/tickets/status";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Ticket detail",
  robots: { index: false, follow: false },
};

const STATUS_LIST: TicketStatus[] = ["OPEN", "ASSIGNED", "IN_PROGRESS", "RESOLVED", "CLOSED", "REJECTED"];

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString();
}

export default async function AdminTicketDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const [ticket, staff] = await Promise.all([getTicketDetail(id), listStaff()]);
  if (!ticket) notFound();

  async function changeStatus(formData: FormData) {
    "use server";
    const status = formData.get("status") as TicketStatus;
    const comment = formData.get("comment") as string | null;
    await updateTicketStatus({
      ticketRef: ticket!.ticketId,
      status,
      comment: comment ?? undefined,
    });
  }

  async function assignTo(formData: FormData) {
    "use server";
    const userId = formData.get("userId") as string;
    if (!userId) return;
    await assignTicket({ ticketRef: ticket!.ticketId, userId });
  }

  return (
    <div className="space-y-6">
      <Link
        href="/admin/tickets"
        className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-slate-200"
      >
        <ArrowLeft className="h-3 w-3" /> Back to tickets
      </Link>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-xs text-blue-400">{ticket.ticketId}</p>
                <h1 className="mt-1 text-xl font-semibold text-slate-100">{ticket.title}</h1>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <UserIcon className="h-3 w-3" />
                    {ticket.submitterName} &lt;{ticket.submitterEmail}&gt;
                  </span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Tag className="h-3 w-3" /> {ticket.department}
                  </span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {formatDate(ticket.createdAt)}
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1.5">
                <span className="rounded-full border border-slate-700 bg-slate-800 px-2 py-0.5 text-[10px] font-medium text-slate-300">
                  {ticket.status.replace("_", " ")}
                </span>
                <span className="text-[10px] text-slate-500">Priority: {ticket.priority}</span>
              </div>
            </div>
            <div className="mt-4 whitespace-pre-wrap rounded-xl border border-slate-800 bg-slate-950/50 p-4 text-sm text-slate-300">
              {ticket.description}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <h2 className="text-sm font-semibold text-slate-200">Activity</h2>
            <ol className="mt-3 space-y-3">
              {ticket.updates.length === 0 ? (
                <p className="text-xs text-slate-500">No activity yet</p>
              ) : (
                ticket.updates.map((u) => (
                  <li
                    key={u.id}
                    className="flex gap-3 rounded-xl border border-slate-800 bg-slate-950/50 p-3 text-xs"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-500/15 text-[10px] font-semibold text-blue-300">
                      {u.userId === "system" ? "S" : (u.userId[0]?.toUpperCase() ?? "?")}
                    </span>
                    <div className="flex-1">
                      <p className="text-slate-200">
                        {u.fromStatus ? `${u.fromStatus} → ${u.toStatus}` : `Created (${u.toStatus})`}
                      </p>
                      {u.comment ? (
                        <p className="mt-1 text-slate-400">{u.comment}</p>
                      ) : null}
                      <p className="mt-1 text-[10px] text-slate-500">{formatDate(u.createdAt)}</p>
                    </div>
                  </li>
                ))
              )}
            </ol>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <h2 className="text-sm font-semibold text-slate-200">Update status</h2>
            <form action={changeStatus} className="mt-3 space-y-2">
              <select name="status" defaultValue={ticket.status} className="form-input w-full">
                {STATUS_LIST.map((s) => (
                  <option key={s} value={s}>{s.replace("_", " ")}</option>
                ))}
              </select>
              <textarea
                name="comment"
                rows={3}
                placeholder="Optional comment for audit log"
                className="form-input w-full"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 px-3 py-1.5 text-sm font-medium text-white shadow-md shadow-blue-500/30 hover:opacity-90"
              >
                Save status
              </button>
            </form>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <h2 className="text-sm font-semibold text-slate-200">Assign</h2>
            <form action={assignTo} className="mt-3 space-y-2">
              <select
                name="userId"
                defaultValue={ticket.assignedTo?.id ?? ""}
                className="form-input w-full"
              >
                <option value="">— Unassigned —</option>
                {staff.map((u) => (
                  <option key={u.id} value={u.id}>{u.name} &lt;{u.email}&gt;</option>
                ))}
              </select>
              <button
                type="submit"
                className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-1.5 text-sm font-medium text-slate-200 hover:bg-slate-800"
              >
                Assign
              </button>
              {ticket.assignedTo ? (
                <p className="mt-1 text-[10px] text-slate-500">
                  Currently assigned to {ticket.assignedTo.name}
                </p>
              ) : null}
            </form>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <h2 className="text-sm font-semibold text-slate-200">Submitter</h2>
            <dl className="mt-3 space-y-1.5 text-xs">
              <div>
                <dt className="text-slate-500">Name</dt>
                <dd className="text-slate-200">{ticket.submitterName}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Email</dt>
                <dd className="text-slate-200">{ticket.submitterEmail}</dd>
              </div>
              {ticket.submitterPhone ? (
                <div>
                  <dt className="text-slate-500">Phone</dt>
                  <dd className="text-slate-200">{ticket.submitterPhone}</dd>
                </div>
              ) : null}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
