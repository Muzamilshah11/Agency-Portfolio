"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin, logAdminAction } from "@/lib/auth/rbac";
import { Prisma } from "@prisma/client";

const updateRoleSchema = z.object({
  userId: z.string().min(1),
  role: z.enum(["ADMIN", "STAFF", "CLIENT"]),
});

const inviteUserSchema = z.object({
  email: z.string().email(),
  firstName: z.string().min(1).max(120),
  lastName: z.string().min(1).max(120).optional(),
  role: z.enum(["ADMIN", "STAFF", "CLIENT"]).default("CLIENT"),
});

const updateProfileSchema = z.object({
  userId: z.string().min(1),
  firstName: z.string().min(1).max(120).optional(),
  lastName: z.string().min(1).max(120).optional(),
  bio: z.string().max(500).optional(),
  phone: z.string().max(40).optional(),
  location: z.string().max(120).optional(),
});

export type ActionResult<T = unknown> = {
  ok: boolean;
  error?: string;
  data?: T;
};

async function ensureRoleId(name: string): Promise<string> {
  const role = await prisma.role.upsert({
    where: { name },
    update: {},
    create: { name, description: `${name} role` },
  });
  return role.id;
}

export async function updateUserRole(
  input: z.infer<typeof updateRoleSchema>,
): Promise<ActionResult> {
  const parsed = updateRoleSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid input" };
  }
  const admin = await requireAdmin();

  try {
    const roleId = await ensureRoleId(parsed.data.role);
    await prisma.user.update({
      where: { id: parsed.data.userId },
      data: { roleId },
    });

    await logAdminAction({
      userId: admin.id,
      action: "user.role.update",
      resource: "user",
      resourceId: parsed.data.userId,
      details: { role: parsed.data.role },
    });

    revalidatePath("/admin/users");
    return { ok: true };
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
      return { ok: false, error: `Database error: ${err.code}` };
    }
    return { ok: false, error: err instanceof Error ? err.message : "Unknown error" };
  }
}

export async function inviteUser(
  input: z.infer<typeof inviteUserSchema>,
): Promise<ActionResult<{ id: string }>> {
  const parsed = inviteUserSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid input" };
  }
  const admin = await requireAdmin();

  try {
    const roleId = await ensureRoleId(parsed.data.role);
    const clerkId = `invite_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const user = await prisma.user.create({
      data: {
        clerkId,
        email: parsed.data.email,
        firstName: parsed.data.firstName,
        lastName: parsed.data.lastName ?? null,
        roleId,
        isActive: true,
      },
    });

    await logAdminAction({
      userId: admin.id,
      action: "user.invite",
      resource: "user",
      resourceId: user.id,
      details: { email: parsed.data.email, role: parsed.data.role },
    });

    revalidatePath("/admin/users");
    return { ok: true, data: { id: user.id } };
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      return { ok: false, error: "A user with this email already exists" };
    }
    return { ok: false, error: err instanceof Error ? err.message : "Unknown error" };
  }
}

export async function updateUserProfile(
  input: z.infer<typeof updateProfileSchema>,
): Promise<ActionResult> {
  const parsed = updateProfileSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Invalid input" };
  }
  const admin = await requireAdmin();

  try {
    const { userId, ...data } = parsed.data;
    await prisma.user.update({
      where: { id: userId },
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        profile: {
          upsert: {
            create: {
              bio: data.bio,
              phone: data.phone,
              location: data.location,
            },
            update: {
              bio: data.bio,
              phone: data.phone,
              location: data.location,
            },
          },
        },
      },
    });

    await logAdminAction({
      userId: admin.id,
      action: "user.profile.update",
      resource: "user",
      resourceId: userId,
    });

    revalidatePath("/admin/users");
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Unknown error" };
  }
}

export async function deleteUser(userId: string): Promise<ActionResult> {
  const admin = await requireAdmin();
  if (userId === admin.id) {
    return { ok: false, error: "You cannot delete yourself" };
  }
  try {
    await prisma.user.delete({ where: { id: userId } });
    await logAdminAction({
      userId: admin.id,
      action: "user.delete",
      resource: "user",
      resourceId: userId,
    });
    revalidatePath("/admin/users");
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Unknown error" };
  }
}
