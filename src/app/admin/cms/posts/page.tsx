import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth/rbac";
import { listAdminPosts } from "@/lib/admin/cms";
import { PostsList } from "@/components/admin/cms-shared";
import { deletePost } from "@/app/actions/cms";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Posts", robots: { index: false, follow: false } };

export default async function AdminPostsPage() {
  await requireAdmin();
  const items = await listAdminPosts();
  return (
    <PostsList
      title="Posts"
      items={items}
      newHref="/admin/cms/posts/new"
      editHref="/admin/cms/posts/"
      onDelete={deletePost}
    />
  );
}
