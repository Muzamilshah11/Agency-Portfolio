import type { Metadata } from "next";
import { Shield } from "lucide-react";
import { requireAdmin } from "@/lib/auth/rbac";
import { listAuditLogs } from "@/lib/admin/audit";
import { AuditLogTable } from "@/components/admin/audit-log-table";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Audit Log",
  robots: { index: false, follow: false },
};

export default async function AdminAuditLogPage({
  searchParams,
}: {
  searchParams: Promise<{
    action?: string;
    resource?: string;
    page?: string;
  }>;
}) {
  await requireAdmin();
  const sp = await searchParams;
  const result = await listAuditLogs({
    action: sp.action,
    resource: sp.resource,
    page: sp.page ? Number(sp.page) : 1,
    pageSize: 50,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-bold text-foreground">
          <Shield className="h-5 w-5 text-blue-400" /> Audit Log
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Every admin action is recorded here. Use filters to narrow down.
        </p>
      </div>

      <AuditLogTable
        rows={result.rows}
        total={result.total}
        page={result.page}
        pageSize={result.pageSize}
        actions={result.actions}
        resources={result.resources}
      />
    </div>
  );
}
