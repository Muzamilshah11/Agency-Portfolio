import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth/rbac";
import { listAdminProjects } from "@/lib/admin/cms";
import { ProjectsList } from "@/components/admin/cms-shared";
import { deleteProject } from "@/app/actions/cms";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Projects", robots: { index: false, follow: false } };

export default async function AdminProjectsPage() {
  await requireAdmin();
  const items = await listAdminProjects();
  return (
    <ProjectsList
      title="Projects"
      items={items}
      newHref="/admin/cms/projects/new"
      editHref="/admin/cms/projects/"
      onDelete={deleteProject}
    />
  );
}
