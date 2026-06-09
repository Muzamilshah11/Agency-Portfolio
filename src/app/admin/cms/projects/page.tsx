import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth/rbac";
import { listAdminProjects } from "@/lib/admin/cms";
import { CmsList } from "@/components/admin/cms-shared";
import { deleteProject } from "@/app/actions/cms";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Projects", robots: { index: false, follow: false } };

export default async function AdminProjectsPage() {
  await requireAdmin();
  const items = await listAdminProjects();
  return (
    <CmsList
      title="Projects"
      items={items}
      newHref="/admin/cms/projects/new"
      editHref="/admin/cms/projects/"
      onDelete={deleteProject}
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
