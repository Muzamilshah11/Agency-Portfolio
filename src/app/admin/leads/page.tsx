import type { Metadata } from "next";
import { Target } from "lucide-react";
import { requireAdmin } from "@/lib/auth/rbac";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Leads",
  robots: { index: false, follow: false },
};

type LeadRow = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  serviceInterest: string | null;
  message: string | null;
  status: string;
  createdAt: string;
};

export default async function AdminLeadsPage() {
  await requireAdmin();
  let rows: LeadRow[] = [];
  try {
    const leads = await prisma.lead.findMany({ orderBy: { createdAt: "desc" }, take: 100 });
    rows = leads.map((l) => ({
      id: l.id,
      name: l.name,
      email: l.email,
      phone: l.phone,
      serviceInterest: l.serviceInterest,
      message: l.message,
      status: l.status,
      createdAt: l.createdAt.toISOString(),
    }));
  } catch (err) {
    console.warn("[admin/leads] prisma unavailable", err);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Leads</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Inquiries submitted through the website ({rows.length} total).
        </p>
      </div>
      {rows.length === 0 ? (
        <div className="rounded-2xl border border-border bg-card p-12 text-center">
          <Target className="mx-auto mb-3 h-10 w-10 text-slate-700" />
          <p className="text-sm text-muted-foreground">No leads yet</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-[10px] uppercase tracking-wider text-muted-foreground">
                <th className="px-4 py-3 font-semibold">Name</th>
                <th className="px-4 py-3 font-semibold">Service</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Submitted</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {rows.map((l) => (
                <tr key={l.id} className="hover:bg-card/60">
                  <td className="px-4 py-2.5 text-xs">
                    <p className="text-foreground">{l.name}</p>
                    <p className="text-muted-foreground">{l.email}</p>
                  </td>
                  <td className="px-4 py-2.5 text-xs text-foreground">
                    {l.serviceInterest ?? "—"}
                  </td>
                  <td className="px-4 py-2.5 text-xs">
                    <span className="rounded-full border border-border bg-muted px-2 py-0.5 text-[10px] text-foreground">
                      {l.status}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-xs text-muted-foreground">
                    {new Date(l.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
