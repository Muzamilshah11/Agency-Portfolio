import { notFound, redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/rbac";
import { getAdminPost } from "@/lib/admin/cms";
import { CmsFormShell, Field } from "@/components/admin/cms-shared";
import { updatePost } from "@/app/actions/cms";

export const dynamic = "force-dynamic";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const post = await getAdminPost(id);
  if (!post) notFound();

  return (
    <CmsFormShell
      title={`Edit post · ${post.title}`}
      onSubmit={async (data) => {
        "use server";
        const tags = ((data.tagNames as string | string[] | undefined) ?? "")
          .toString()
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
        const r = await updatePost(id, {
          title: String(data.title ?? post.title),
          slug: data.slug ? String(data.slug) : undefined,
          excerpt: data.excerpt ? String(data.excerpt) : undefined,
          content: String(data.content ?? post.content),
          featuredImage: data.featuredImage ? String(data.featuredImage) : "",
          status: (data.status as "DRAFT" | "PUBLISHED" | "ARCHIVED") ?? post.status,
          tagNames: tags,
        });
        if (r.ok) redirect("/admin/cms/posts");
        return r;
      }}
    >
      <Field label="Title">
        <input name="title" required defaultValue={post.title} className="form-input" />
      </Field>
      <Field label="Slug">
        <input name="slug" defaultValue={post.slug} className="form-input" />
      </Field>
      <Field label="Excerpt">
        <textarea name="excerpt" rows={2} defaultValue={post.excerpt ?? ""} className="form-input" />
      </Field>
      <Field label="Cover image URL">
        <input
          name="featuredImage"
          type="url"
          defaultValue={post.featuredImage ?? ""}
          className="form-input"
        />
      </Field>
      <Field label="Status">
        <select name="status" defaultValue={post.status} className="form-input">
          <option value="DRAFT">Draft</option>
          <option value="PUBLISHED">Published</option>
          <option value="ARCHIVED">Archived</option>
        </select>
      </Field>
      <Field label="Tags (comma separated)">
        <input name="tagNames" defaultValue={post.tagNames.join(", ")} className="form-input" />
      </Field>
      <Field label="Content (Markdown / MDX)">
        <textarea
          name="content"
          required
          rows={20}
          defaultValue={post.content}
          className="form-input font-mono text-xs"
        />
      </Field>
    </CmsFormShell>
  );
}
