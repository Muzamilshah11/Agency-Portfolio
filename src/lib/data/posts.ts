import { prisma } from "@/lib/prisma";
import {
  STATIC_POSTS,
  toPostSummary,
  toPostFull,
  type PostSummary,
  type PostFull,
} from "@/data/posts";

export type PostsQuery = {
  q?: string;
  category?: string;
  tag?: string;
  page?: number;
  pageSize?: number;
};

export type PostsResult = {
  posts: PostSummary[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  categories: { name: string; slug: string; count: number }[];
  tags: { name: string; slug: string; count: number }[];
  source: "prisma" | "static";
};

const DEFAULT_PAGE_SIZE = 6;

function searchStatic(
  q: string | undefined,
  category: string | undefined,
  tag: string | undefined,
): PostSummary[] {
  const needle = q?.trim().toLowerCase() ?? "";
  return STATIC_POSTS.map(toPostSummary).filter((p) => {
    if (category && !p.categories.some((c) => c.slug === category)) return false;
    if (tag && !p.tags.some((t) => t.slug === tag)) return false;
    if (!needle) return true;
    return (
      p.title.toLowerCase().includes(needle) ||
      p.excerpt.toLowerCase().includes(needle) ||
      p.tags.some((t) => t.name.toLowerCase().includes(needle)) ||
      p.categories.some((c) => c.name.toLowerCase().includes(needle))
    );
  });
}

function paginate<T>(items: T[], page: number, pageSize: number): T[] {
  const start = (page - 1) * pageSize;
  return items.slice(start, start + pageSize);
}

function aggregateFacets(
  posts: { categories: { name: string; slug: string }[]; tags: { name: string; slug: string }[] }[],
): { categories: { name: string; slug: string; count: number }[]; tags: { name: string; slug: string; count: number }[] } {
  const catMap = new Map<string, { name: string; slug: string; count: number }>();
  const tagMap = new Map<string, { name: string; slug: string; count: number }>();
  for (const p of posts) {
    for (const c of p.categories) {
      const existing = catMap.get(c.slug);
      if (existing) existing.count++;
      else catMap.set(c.slug, { ...c, count: 1 });
    }
    for (const t of p.tags) {
      const existing = tagMap.get(t.slug);
      if (existing) existing.count++;
      else tagMap.set(t.slug, { ...t, count: 1 });
    }
  }
  return {
    categories: [...catMap.values()].sort((a, b) => b.count - a.count),
    tags: [...tagMap.values()].sort((a, b) => b.count - a.count),
  };
}

export async function getPosts(query: PostsQuery = {}): Promise<PostsResult> {
  const page = Math.max(1, query.page ?? 1);
  const pageSize = Math.min(50, Math.max(1, query.pageSize ?? DEFAULT_PAGE_SIZE));
  const q = query.q?.trim();
  const category = query.category;
  const tag = query.tag;

  try {
    const dbPosts = await prisma.post.findMany({
      where: { status: "PUBLISHED" },
      orderBy: { publishedAt: "desc" },
      include: {
        categories: { include: { category: true } },
        tags: { include: { tag: true } },
      },
    });

    if (dbPosts.length > 0) {
      let filtered = dbPosts;
      if (q) {
        const needle = q.toLowerCase();
        filtered = filtered.filter(
          (p) =>
            p.title.toLowerCase().includes(needle) ||
            (p.excerpt ?? "").toLowerCase().includes(needle) ||
            p.content.toLowerCase().includes(needle),
        );
      }
      if (category) {
        filtered = filtered.filter((p) =>
          p.categories.some((pc) => pc.category.slug === category),
        );
      }
      if (tag) {
        filtered = filtered.filter((p) =>
          p.tags.some((pt) => pt.tag.slug === tag),
        );
      }

      const summaries: PostSummary[] = filtered.map((p) => ({
        id: p.id,
        slug: p.slug,
        title: p.title,
        excerpt: p.excerpt ?? "",
        publishedAt: (p.publishedAt ?? p.createdAt).toISOString(),
        readingTime: p.readingTime ?? estimateReadingTime(p.content),
        featuredImage: p.featuredImage,
        categories: p.categories.map((pc) => ({
          name: pc.category.name,
          slug: pc.category.slug,
        })),
        tags: p.tags.map((pt) => ({ name: pt.tag.name, slug: pt.tag.slug })),
      }));

      const facets = aggregateFacets(summaries);
      const total = summaries.length;
      const totalPages = Math.max(1, Math.ceil(total / pageSize));
      const safePage = Math.min(page, totalPages);
      return {
        posts: paginate(summaries, safePage, pageSize),
        total,
        page: safePage,
        pageSize,
        totalPages,
        categories: facets.categories,
        tags: facets.tags,
        source: "prisma",
      };
    }
  } catch (error) {
    console.warn(
      "[posts] Prisma unavailable, falling back to static posts",
      error instanceof Error ? error.message : "unknown",
    );
  }

  const all = searchStatic(q, category, tag);
  const facets = aggregateFacets(all);
  const total = all.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(page, totalPages);
  return {
    posts: paginate(all, safePage, pageSize),
    total,
    page: safePage,
    pageSize,
    totalPages,
    categories: facets.categories,
    tags: facets.tags,
    source: "static",
  };
}

export async function getPostBySlug(slug: string): Promise<PostFull | null> {
  try {
    const p = await prisma.post.findUnique({
      where: { slug },
      include: {
        categories: { include: { category: true } },
        tags: { include: { tag: true } },
      },
    });
    if (p && p.status === "PUBLISHED") {
      return {
        id: p.id,
        slug: p.slug,
        title: p.title,
        excerpt: p.excerpt ?? "",
        content: p.content,
        publishedAt: (p.publishedAt ?? p.createdAt).toISOString(),
        readingTime: p.readingTime ?? estimateReadingTime(p.content),
        featuredImage: p.featuredImage,
        categories: p.categories.map((pc) => ({
          name: pc.category.name,
          slug: pc.category.slug,
        })),
        tags: p.tags.map((pt) => ({ name: pt.tag.name, slug: pt.tag.slug })),
      };
    }
  } catch (error) {
    console.warn(
      "[posts] Prisma lookup failed, falling back",
      error instanceof Error ? error.message : "unknown",
    );
  }

  const staticPost = STATIC_POSTS.find((p) => p.slug === slug);
  return staticPost ? toPostFull(staticPost) : null;
}

export async function getAllPostSlugs(): Promise<string[]> {
  try {
    const rows = await prisma.post.findMany({
      where: { status: "PUBLISHED" },
      select: { slug: true },
    });
    if (rows.length > 0) return rows.map((r) => r.slug);
  } catch {
    // ignore
  }
  return STATIC_POSTS.map((p) => p.slug);
}

function estimateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / wordsPerMinute));
}
