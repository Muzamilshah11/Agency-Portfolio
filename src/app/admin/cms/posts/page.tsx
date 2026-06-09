import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth/rbac";
import { listAdminPosts } from "@/lib/admin/cms";
import { CmsList } from "@/components/admin/cms-shared";
import { deletePost } from "@/app/actions/cms";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Posts", robots: { index: false, follow: false } };

const STATUS_CLS: Record<string, string> = {
  DRAFT: "bg-slate-500/15 text-foreground border-slate-500/30",
  PUBLISHED: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  ARCHIVED: "bg-red-500/15 text-red-300 border-red-500/30",
};

export default async function AdminPostsPage() {
  await requireAdmin();
  const items = await listAdminPosts();
  return (
    <CmsList
      title="Posts"
      items={items}
      newHref="/admin/cms/posts/new"
      editHref="/admin/cms/posts/"
      onDelete={deletePost}
      columns={[
        {
          header: "Status",
          cell: (p) => (
            <span
              className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${
                STATUS_CLS[p.status] ?? STATUS_CLS.DRAFT
              }`}
            >
              {p.status}
            </span>
          ),
        },
        {
          header: "Tags",
          cell: (p) =>
            p.tags.length === 0 ? (
              <span className="text-muted-foreground">—</span>
            ) : (
              <div className="flex flex-wrap gap-1">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-border bg-muted px-1.5 py-0.5 text-[9px] text-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            ),
        },
        {
          header: "Published",
          cell: (p) =>
            p.publishedAt ? (
              <span className="text-muted-foreground">{new Date(p.publishedAt).toLocaleDateString()}</span>
            ) : (
              <span className="text-muted-foreground">—</span>
            ),
        },
      ]}
    />
  );
}
