import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth/rbac";
import { listAdminServices } from "@/lib/admin/cms";
import { ServicesList } from "@/components/admin/cms-shared";
import { deleteService } from "@/app/actions/cms";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Services", robots: { index: false, follow: false } };

export default async function AdminServicesPage() {
  await requireAdmin();
  const items = await listAdminServices();
  return (
    <ServicesList
      title="Services"
      items={items}
      newHref="/admin/cms/services/new"
      editHref="/admin/cms/services/"
      onDelete={deleteService}
    />
  );
}
