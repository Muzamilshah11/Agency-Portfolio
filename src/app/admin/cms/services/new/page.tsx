import { CmsFormShell, Field } from "@/components/admin/cms-shared";
import { createService } from "@/app/actions/cms";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default function NewServicePage() {
  return (
    <CmsFormShell
      title="New service"
      submitLabel="Create service"
      onSubmit={async (data) => {
        "use server";
        const r = await createService({
          title: String(data.title ?? ""),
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
        <input name="title" required minLength={3} className="form-input" />
      </Field>
      <Field label="Slug" hint="Optional, generated from title">
        <input name="slug" className="form-input" />
      </Field>
      <Field label="Icon" hint="Lucide icon name, e.g. Brain, Sparkles, Code">
        <input name="icon" className="form-input" />
      </Field>
      <Field label="Order">
        <input name="order" type="number" min={0} defaultValue={0} className="form-input" />
      </Field>
      <Field label="Description">
        <textarea name="description" rows={5} className="form-input" />
      </Field>
    </CmsFormShell>
  );
}
