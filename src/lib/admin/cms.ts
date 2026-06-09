import { prisma } from "@/lib/prisma";

export type PostListItem = {
  id: string;
  title: string;
  slug: string;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  publishedAt: string | null;
  createdAt: string;
  tags: string[];
};

export type ProjectListItem = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  technologies: string[];
  featured: boolean;
  order: number;
  createdAt: string;
};

export type ServiceListItem = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  icon: string | null;
  order: number;
  createdAt: string;
};

export async function listAdminPosts(): Promise<PostListItem[]> {
  if (!prisma) return [];
  try {
    const rows = await prisma.post.findMany({
      include: { tags: { include: { tag: true } } },
      orderBy: [{ createdAt: "desc" }],
    });
    return rows.map((p) => ({
      id: p.id,
      title: p.title,
      slug: p.slug,
      status: p.status,
      publishedAt: p.publishedAt?.toISOString() ?? null,
      createdAt: p.createdAt.toISOString(),
      tags: p.tags.map((t) => t.tag.name),
    }));
  } catch {
    return [];
  }
}

export async function getAdminPost(id: string) {
  if (!prisma) return null;
  try {
    const p = await prisma.post.findUnique({
      where: { id },
      include: { tags: { include: { tag: true } } },
    });
    if (!p) return null;
    return {
      id: p.id,
      title: p.title,
      slug: p.slug,
      excerpt: p.excerpt,
      content: p.content,
      featuredImage: p.featuredImage,
      status: p.status,
      tagNames: p.tags.map((t) => t.tag.name),
    };
  } catch {
    return null;
  }
}

export async function listAdminProjects(): Promise<ProjectListItem[]> {
  if (!prisma) return [];
  try {
    const rows = await prisma.project.findMany({
      orderBy: [{ order: "asc" }, { createdAt: "desc" }],
    });
    return rows.map((p) => ({
      id: p.id,
      title: p.title,
      slug: p.slug,
      description: p.description,
      technologies: p.technologies,
      featured: p.featured,
      order: p.order,
      createdAt: p.createdAt.toISOString(),
    }));
  } catch {
    return [];
  }
}

export async function getAdminProject(id: string) {
  if (!prisma) return null;
  try {
    const p = await prisma.project.findUnique({ where: { id } });
    if (!p) return null;
    return {
      id: p.id,
      title: p.title,
      slug: p.slug,
      description: p.description,
      content: p.content,
      technologies: p.technologies,
      imageUrl: p.imageUrl,
      liveUrl: p.liveUrl,
      githubUrl: p.githubUrl,
      featured: p.featured,
      order: p.order,
    };
  } catch {
    return null;
  }
}

export async function listAdminServices(): Promise<ServiceListItem[]> {
  if (!prisma) return [];
  try {
    const rows = await prisma.service.findMany({
      orderBy: [{ order: "asc" }, { createdAt: "desc" }],
    });
    return rows.map((s) => ({
      id: s.id,
      title: s.title,
      slug: s.slug,
      description: s.description,
      icon: s.icon,
      order: s.order,
      createdAt: s.createdAt.toISOString(),
    }));
  } catch {
    return [];
  }
}

export async function getAdminService(id: string) {
  if (!prisma) return null;
  try {
    const s = await prisma.service.findUnique({ where: { id } });
    if (!s) return null;
    return {
      id: s.id,
      title: s.title,
      slug: s.slug,
      description: s.description,
      icon: s.icon,
      order: s.order,
    };
  } catch {
    return null;
  }
}
