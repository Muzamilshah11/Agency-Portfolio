import { CmsFormShell, Field } from "@/components/admin/cms-shared";
import { createPost } from "@/app/actions/cms";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default function NewPostPage() {
  return (
    <CmsFormShell
      title="New post"
      submitLabel="Create post"
      onSubmit={async (data) => {
        "use server";
        const tags = (data.tagNames as string[] | undefined) ?? [];
        const r = await createPost({
          title: String(data.title ?? ""),
          slug: data.slug ? String(data.slug) : undefined,
          excerpt: data.excerpt ? String(data.excerpt) : undefined,
          content: String(data.content ?? ""),
          featuredImage: data.featuredImage ? String(data.featuredImage) : "",
          status: (data.status as "DRAFT" | "PUBLISHED" | "ARCHIVED") ?? "DRAFT",
          tagNames: tags,
        });
        if (r.ok) redirect("/admin/cms/posts");
        return r;
      }}
    >
      <Field label="Title">
        <input name="title" required minLength={3} className="form-input" />
      </Field>
      <Field label="Slug" hint="Optional, generated from title if empty">
        <input name="slug" className="form-input" />
      </Field>
      <Field label="Excerpt">
        <textarea name="excerpt" rows={2} className="form-input" />
      </Field>
      <Field label="Cover image URL">
        <input name="featuredImage" type="url" className="form-input" />
      </Field>
      <Field label="Status">
        <select name="status" defaultValue="DRAFT" className="form-input">
          <option value="DRAFT">Draft</option>
          <option value="PUBLISHED">Published</option>
          <option value="ARCHIVED">Archived</option>
        </select>
      </Field>
      <Field label="Tags (comma separated)">
        <input name="tagNames" className="form-input" placeholder="ai, agents, rag" />
      </Field>
      <Field label="Content (Markdown / MDX)">
        <textarea name="content" required rows={16} className="form-input font-mono text-xs" />
      </Field>
    </CmsFormShell>
  );
}
