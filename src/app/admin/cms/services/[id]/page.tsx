import { notFound, redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/rbac";
import { getAdminService } from "@/lib/admin/cms";
import { CmsFormShell, Field } from "@/components/admin/cms-shared";
import { updateService } from "@/app/actions/cms";

export const dynamic = "force-dynamic";

export default async function EditServicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const s = await getAdminService(id);
  if (!s) notFound();

  return (
    <CmsFormShell
      title={`Edit service · ${s.title}`}
      onSubmit={async (data) => {
        "use server";
        const r = await updateService(id, {
          title: String(data.title ?? s.title),
          slug: data.slug ? String(data.slug) : undefined,
          description: data.description ? String(data.description) : undefined,
          icon: data.icon ? String(data.icon) : undefined,
          order: Number(data.order ?? 0),
        });
        if (r.ok) redirect("/admin/cms/services");
        return r;
      }}
    >
      <Field label="Title">
        <input name="title" required defaultValue={s.title} className="form-input" />
      </Field>
      <Field label="Slug">
        <input name="slug" defaultValue={s.slug} className="form-input" />
      </Field>
      <Field label="Icon">
        <input name="icon" defaultValue={s.icon ?? ""} className="form-input" />
      </Field>
      <Field label="Order">
        <input name="order" type="number" min={0} defaultValue={s.order} className="form-input" />
      </Field>
      <Field label="Description">
        <textarea
          name="description"
          rows={5}
          defaultValue={s.description ?? ""}
          className="form-input"
        />
      </Field>
    </CmsFormShell>
  );
}
