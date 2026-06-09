"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin, logAdminAction } from "@/lib/auth/rbac";
import { generateSlug } from "@/lib/utils";

export type CmsResult<T = unknown> = { ok: boolean; error?: string; data?: T };

const postSchema = z.object({
  title: z.string().min(3).max(200),
  slug: z.string().min(3).max(200).optional(),
  excerpt: z.string().max(500).optional().nullable(),
  content: z.string().min(1),
  featuredImage: z.string().url().optional().or(z.literal("")),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).default("DRAFT"),
  tagNames: z.array(z.string().min(1)).default([]),
});

const projectSchema = z.object({
  title: z.string().min(3).max(200),
  slug: z.string().min(3).max(200).optional(),
  description: z.string().min(1).max(2000).optional().nullable(),
  content: z.string().optional().nullable(),
  technologies: z.array(z.string()).default([]),
  imageUrl: z.string().url().optional().or(z.literal("")),
  liveUrl: z.string().url().optional().or(z.literal("")),
  githubUrl: z.string().url().optional().or(z.literal("")),
  featured: z.boolean().default(false),
  order: z.number().int().min(0).default(0),
});

const serviceSchema = z.object({
  title: z.string().min(3).max(120),
  slug: z.string().min(3).max(120).optional(),
  description: z.string().min(1).max(1000).optional().nullable(),
  icon: z.string().max(40).optional(),
  order: z.number().int().min(0).default(0),
});

async function ensureUniqueSlug(
  base: string,
  exists: (slug: string) => Promise<boolean>,
): Promise<string> {
  let candidate = base;
  let i = 1;
  while (await exists(candidate)) {
    i += 1;
    candidate = `${base}-${i}`;
  }
  return candidate;
}

async function resolveAuthorId(): Promise<string> {
  const admin = await requireAdmin();
  if (admin.id !== "dev-admin") {
    const found = await prisma.user.findUnique({
      where: { clerkId: admin.id },
      select: { id: true },
    });
    if (found) return found.id;
  }
  const fallback = await prisma.user.findFirst({
    select: { id: true },
    orderBy: { createdAt: "asc" },
  });
  if (fallback) return fallback.id;
  const role = await prisma.role.upsert({
    where: { name: "ADMIN" },
    update: {},
    create: { name: "ADMIN", description: "System" },
  });
  const created = await prisma.user.create({
    data: {
      clerkId: `system_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      email: "system@expertmind.local",
      firstName: "System",
      roleId: role.id,
      isActive: true,
    },
  });
  return created.id;
}

export async function createPost(input: z.infer<typeof postSchema>): Promise<CmsResult<{ id: string; slug: string }>> {
  const parsed = postSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }
  const admin = await requireAdmin();
  const slug = parsed.data.slug ?? generateSlug(parsed.data.title);
  try {
    const authorId = await resolveAuthorId();
    const uniqueSlug = await ensureUniqueSlug(slug, async (s) => {
      const found = await prisma.post.findUnique({ where: { slug: s } });
      return Boolean(found);
    });
    const post = await prisma.post.create({
      data: {
        slug: uniqueSlug,
        title: parsed.data.title,
        excerpt: parsed.data.excerpt ?? null,
        content: parsed.data.content,
        featuredImage: parsed.data.featuredImage || null,
        status: parsed.data.status,
        publishedAt: parsed.data.status === "PUBLISHED" ? new Date() : null,
        authorId,
        tags: {
          create: await Promise.all(
            parsed.data.tagNames.map(async (name) => {
              const tag = await prisma.tag.upsert({
                where: { slug: generateSlug(name) },
                update: {},
                create: { name, slug: generateSlug(name) },
              });
              return { tagId: tag.id };
            }),
          ),
        },
      },
    });
    await logAdminAction({
      userId: admin.id,
      action: "post.create",
      resource: "post",
      resourceId: post.id,
    });
    revalidatePath("/admin/cms/posts");
    revalidatePath("/media");
    return { ok: true, data: { id: post.id, slug: post.slug } };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Unknown error" };
  }
}

export async function updatePost(id: string, input: Partial<z.infer<typeof postSchema>>): Promise<CmsResult> {
  const admin = await requireAdmin();
  try {
    await prisma.$transaction(async (tx) => {
      const existing = await tx.post.findUnique({ where: { id }, select: { status: true, publishedAt: true } });
      const nextStatus = input.status ?? existing?.status;
      await tx.post.update({
        where: { id },
        data: {
          title: input.title,
          excerpt: input.excerpt,
          content: input.content,
          featuredImage: input.featuredImage || null,
          status: nextStatus,
          publishedAt:
            nextStatus === "PUBLISHED" && !existing?.publishedAt ? new Date() : existing?.publishedAt ?? null,
        },
      });
      if (input.tagNames) {
        await tx.postTag.deleteMany({ where: { postId: id } });
        for (const name of input.tagNames) {
          const tag = await tx.tag.upsert({
            where: { slug: generateSlug(name) },
            update: {},
            create: { name, slug: generateSlug(name) },
          });
          await tx.postTag.create({ data: { postId: id, tagId: tag.id } });
        }
      }
    });
    await logAdminAction({ userId: admin.id, action: "post.update", resource: "post", resourceId: id });
    revalidatePath("/admin/cms/posts");
    revalidatePath("/media");
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Unknown error" };
  }
}

export async function deletePost(id: string): Promise<CmsResult> {
  const admin = await requireAdmin();
  try {
    await prisma.postTag.deleteMany({ where: { postId: id } });
    await prisma.post.delete({ where: { id } });
    await logAdminAction({ userId: admin.id, action: "post.delete", resource: "post", resourceId: id });
    revalidatePath("/admin/cms/posts");
    revalidatePath("/media");
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Unknown error" };
  }
}

export async function createProject(input: z.infer<typeof projectSchema>): Promise<CmsResult<{ id: string }>> {
  const parsed = projectSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }
  const admin = await requireAdmin();
  const slug = parsed.data.slug ?? generateSlug(parsed.data.title);
  try {
    const authorId = await resolveAuthorId();
    const uniqueSlug = await ensureUniqueSlug(slug, async (s) => {
      const found = await prisma.project.findUnique({ where: { slug: s } });
      return Boolean(found);
    });
    const p = await prisma.project.create({
      data: {
        slug: uniqueSlug,
        title: parsed.data.title,
        description: parsed.data.description ?? null,
        content: parsed.data.content ?? null,
        technologies: parsed.data.technologies,
        imageUrl: parsed.data.imageUrl || null,
        liveUrl: parsed.data.liveUrl || null,
        githubUrl: parsed.data.githubUrl || null,
        featured: parsed.data.featured,
        order: parsed.data.order,
        authorId,
      },
    });
    await logAdminAction({ userId: admin.id, action: "project.create", resource: "project", resourceId: p.id });
    revalidatePath("/admin/cms/projects");
    revalidatePath("/projects");
    return { ok: true, data: { id: p.id } };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Unknown error" };
  }
}

export async function updateProject(id: string, input: Partial<z.infer<typeof projectSchema>>): Promise<CmsResult> {
  const admin = await requireAdmin();
  try {
    await prisma.project.update({
      where: { id },
      data: {
        title: input.title,
        description: input.description,
        content: input.content,
        technologies: input.technologies,
        imageUrl: input.imageUrl || null,
        liveUrl: input.liveUrl || null,
        githubUrl: input.githubUrl || null,
        featured: input.featured,
        order: input.order,
      },
    });
    await logAdminAction({ userId: admin.id, action: "project.update", resource: "project", resourceId: id });
    revalidatePath("/admin/cms/projects");
    revalidatePath("/projects");
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Unknown error" };
  }
}

export async function deleteProject(id: string): Promise<CmsResult> {
  const admin = await requireAdmin();
  try {
    await prisma.project.delete({ where: { id } });
    await logAdminAction({ userId: admin.id, action: "project.delete", resource: "project", resourceId: id });
    revalidatePath("/admin/cms/projects");
    revalidatePath("/projects");
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Unknown error" };
  }
}

export async function createService(input: z.infer<typeof serviceSchema>): Promise<CmsResult<{ id: string }>> {
  const parsed = serviceSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }
  const admin = await requireAdmin();
  const slug = parsed.data.slug ?? generateSlug(parsed.data.title);
  try {
    const authorId = await resolveAuthorId();
    const uniqueSlug = await ensureUniqueSlug(slug, async (s) => {
      const found = await prisma.service.findUnique({ where: { slug: s } });
      return Boolean(found);
    });
    const s = await prisma.service.create({
      data: {
        slug: uniqueSlug,
        title: parsed.data.title,
        description: parsed.data.description ?? null,
        icon: parsed.data.icon ?? null,
        order: parsed.data.order,
        authorId,
      },
    });
    await logAdminAction({ userId: admin.id, action: "service.create", resource: "service", resourceId: s.id });
    revalidatePath("/admin/cms/services");
    revalidatePath("/services");
    return { ok: true, data: { id: s.id } };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Unknown error" };
  }
}

export async function updateService(id: string, input: Partial<z.infer<typeof serviceSchema>>): Promise<CmsResult> {
  const admin = await requireAdmin();
  try {
    await prisma.service.update({
      where: { id },
      data: {
        title: input.title,
        description: input.description,
        icon: input.icon,
        order: input.order,
      },
    });
    await logAdminAction({ userId: admin.id, action: "service.update", resource: "service", resourceId: id });
    revalidatePath("/admin/cms/services");
    revalidatePath("/services");
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Unknown error" };
  }
}

export async function deleteService(id: string): Promise<CmsResult> {
  const admin = await requireAdmin();
  try {
    await prisma.service.delete({ where: { id } });
    await logAdminAction({ userId: admin.id, action: "service.delete", resource: "service", resourceId: id });
    revalidatePath("/admin/cms/services");
    revalidatePath("/services");
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Unknown error" };
  }
}
