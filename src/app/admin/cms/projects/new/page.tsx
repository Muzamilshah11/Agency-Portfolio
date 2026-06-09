import { CmsFormShell, Field } from "@/components/admin/cms-shared";
import { createProject } from "@/app/actions/cms";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default function NewProjectPage() {
  return (
    <CmsFormShell
      title="New project"
      submitLabel="Create project"
      onSubmit={async (data) => {
        "use server";
        const r = await createProject({
          title: String(data.title ?? ""),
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
        <input name="title" required minLength={3} className="form-input" />
      </Field>
      <Field label="Slug" hint="Optional, generated from title">
        <input name="slug" className="form-input" />
      </Field>
      <Field label="Description">
        <textarea name="description" rows={3} className="form-input" />
      </Field>
      <Field label="Technologies (comma separated)">
        <input name="technologies" className="form-input" placeholder="next, react, postgres" />
      </Field>
      <Field label="Image URL">
        <input name="imageUrl" type="url" className="form-input" />
      </Field>
      <Field label="Live URL">
        <input name="liveUrl" type="url" className="form-input" />
      </Field>
      <Field label="GitHub URL">
        <input name="githubUrl" type="url" className="form-input" />
      </Field>
      <Field label="Order">
        <input name="order" type="number" min={0} defaultValue={0} className="form-input" />
      </Field>
      <label className="flex items-center gap-2 text-sm text-foreground">
        <input name="featured" type="checkbox" /> Featured project
      </label>
      <Field label="Content (Markdown)">
        <textarea name="content" rows={12} className="form-input font-mono text-xs" />
      </Field>
    </CmsFormShell>
  );
}
