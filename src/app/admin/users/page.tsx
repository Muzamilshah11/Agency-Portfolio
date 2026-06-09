import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth/rbac";
import { listUsers } from "@/lib/admin/users";
import { UsersTable } from "@/components/admin/users-table";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Users",
  robots: { index: false, follow: false },
};

export default async function AdminUsersPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; role?: string; page?: string }>;
}) {
  const admin = await requireAdmin();
  const sp = await searchParams;
  const result = await listUsers({
    search: sp.q,
    role: sp.role,
    page: sp.page ? Number(sp.page) : 1,
    pageSize: 20,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Users</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage user accounts, roles, and access.
        </p>
      </div>

      <UsersTable
        initialRows={result.rows}
        total={result.total}
        page={result.page}
        pageSize={result.pageSize}
        currentUserId={admin.id}
      />
    </div>
  );
}
