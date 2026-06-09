import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth/rbac";
import { listTickets, listStaff } from "@/lib/admin/tickets";
import { TicketsTable } from "@/components/admin/tickets-table";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Tickets",
  robots: { index: false, follow: false },
};

export default async function AdminTicketsPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    status?: string;
    priority?: string;
    page?: string;
  }>;
}) {
  await requireAdmin();
  const sp = await searchParams;
  const [result, staff] = await Promise.all([
    listTickets({
      search: sp.q,
      status: sp.status,
      priority: sp.priority,
      page: sp.page ? Number(sp.page) : 1,
      pageSize: 25,
    }),
    listStaff(),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Tickets</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Triage, assign, and resolve customer complaints.
        </p>
      </div>

      <TicketsTable
        initialRows={result.rows}
        total={result.total}
        page={result.page}
        pageSize={result.pageSize}
        staff={staff}
      />
    </div>
  );
}
