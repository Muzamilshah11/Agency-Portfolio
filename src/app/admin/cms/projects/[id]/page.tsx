import { notFound, redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/rbac";
import { getAdminProject } from "@/lib/admin/cms";
import { CmsFormShell, Field } from "@/components/admin/cms-shared";
import { updateProject } from "@/app/actions/cms";

export const dynamic = "force-dynamic";

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const p = await getAdminProject(id);
  if (!p) notFound();

  return (
    <CmsFormShell
      title={`Edit project · ${p.title}`}
      onSubmit={async (data) => {
        "use server";
        const r = await updateProject(id, {
          title: String(data.title ?? p.title),
          slug: data.slug ? String(data.slug) : undefined,
          description: data.description ? String(data.description) : undefined,
          content: data.content ? String(data.content) : undefined,
          technologies: String(data.technologies ?? "")
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          imageUrl: data.imageUrl ? String(data.imageUrl) : "",
          liveUrl: data.liveUrl ? String(data.liveUrl) : "",
          githubUrl: data.githubUrl ? String(data.githubUrl) : "",
          featured: data.featured === "on",
          order: Number(data.order ?? 0),
        });
        if (r.ok) redirect("/admin/cms/projects");
        return r;
      }}
    >
      <Field label="Title">
        <input name="title" required defaultValue={p.title} className="form-input" />
      </Field>
      <Field label="Slug">
        <input name="slug" defaultValue={p.slug} className="form-input" />
      </Field>
      <Field label="Description">
        <textarea name="description" rows={3} defaultValue={p.description ?? ""} className="form-input" />
      </Field>
      <Field label="Technologies (comma separated)">
        <input
          name="technologies"
          defaultValue={p.technologies.join(", ")}
          className="form-input"
        />
      </Field>
      <Field label="Image URL">
        <input name="imageUrl" type="url" defaultValue={p.imageUrl ?? ""} className="form-input" />
      </Field>
      <Field label="Live URL">
        <input name="liveUrl" type="url" defaultValue={p.liveUrl ?? ""} className="form-input" />
      </Field>
      <Field label="GitHub URL">
        <input name="githubUrl" type="url" defaultValue={p.githubUrl ?? ""} className="form-input" />
      </Field>
      <Field label="Order">
        <input name="order" type="number" min={0} defaultValue={p.order} className="form-input" />
      </Field>
      <label className="flex items-center gap-2 text-sm text-slate-300">
        <input name="featured" type="checkbox" defaultChecked={p.featured} /> Featured project
      </label>
      <Field label="Content (Markdown)">
        <textarea
          name="content"
          rows={12}
          defaultValue={p.content ?? ""}
          className="form-input font-mono text-xs"
        />
      </Field>
    </CmsFormShell>
  );
}
