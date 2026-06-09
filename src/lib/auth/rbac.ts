import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

export const ADMIN_ROLES = ["ADMIN", "STAFF"] as const;
export type AdminRole = (typeof ADMIN_ROLES)[number];

export type AdminUser = {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
  avatarUrl?: string;
  isClerk: boolean;
};

export type AccessContext = {
  user: AdminUser;
  isDev: boolean;
  hasClerk: boolean;
};

function isClerkConfigured(): boolean {
  const pk = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
  const sk = process.env.CLERK_SECRET_KEY;
  if (!pk || !sk) return false;
  if (!pk.startsWith("pk_") || !sk.startsWith("sk_")) return false;
  if (pk.includes("placeholder") || sk.includes("placeholder")) return false;
  return true;
}

async function fetchUserRole(clerkId: string): Promise<AdminRole> {
  try {
    const user = await prisma.user.findUnique({
      where: { clerkId },
      include: { role: true },
    });
    if (!user) return "STAFF";
    const name = user.role.name.toUpperCase();
    if (ADMIN_ROLES.includes(name as AdminRole)) return name as AdminRole;
    return "STAFF";
  } catch {
    return "STAFF";
  }
}

export async function getAdminUser(): Promise<AdminUser | null> {
  const hasClerk = isClerkConfigured();
  if (!hasClerk) {
    return {
      id: "dev-admin",
      email: "dev@expertmind.local",
      name: "Dev Admin",
      role: "ADMIN",
      isClerk: false,
    };
  }
  try {
    const { userId } = await auth();
    if (!userId) return null;
    const user = await currentUser();
    if (!user) return null;

    const role = await fetchUserRole(userId);
    const name =
      [user.firstName, user.lastName].filter(Boolean).join(" ") ||
      user.username ||
      "Admin";

    return {
      id: userId,
      email: user.emailAddresses[0]?.emailAddress ?? "unknown@unknown",
      name,
      role,
      avatarUrl: user.imageUrl,
      isClerk: true,
    };
  } catch {
    return null;
  }
}

export async function hasAdminAccess(): Promise<boolean> {
  if (!isClerkConfigured()) return true;
  const u = await getAdminUser();
  if (!u) return false;
  return ADMIN_ROLES.includes(u.role);
}

export async function requireAdmin(): Promise<AdminUser> {
  const u = await getAdminUser();
  if (!u) redirect("/sign-in");
  if (!ADMIN_ROLES.includes(u.role)) redirect("/");
  return u;
}

export async function requireRole(
  roles: readonly AdminRole[],
): Promise<AdminUser> {
  const u = await requireAdmin();
  if (!roles.includes(u.role)) redirect("/admin");
  return u;
}

export function getAccessContext(user: AdminUser): AccessContext {
  return {
    user,
    isDev: !isClerkConfigured(),
    hasClerk: isClerkConfigured(),
  };
}

export async function logAdminAction(params: {
  userId: string;
  action: string;
  resource: string;
  resourceId?: string;
  details?: Record<string, unknown>;
  ipAddress?: string;
}): Promise<void> {
  if (!isClerkConfigured()) return;
  try {
    const dbUser = await prisma.user.findUnique({
      where: { clerkId: params.userId },
      select: { id: true },
    });
    if (!dbUser) return;
    await prisma.auditLog.create({
      data: {
        userId: dbUser.id,
        action: params.action,
        resource: params.resource,
        resourceId: params.resourceId,
        details: params.details ? (params.details as never) : undefined,
        ipAddress: params.ipAddress,
      },
    });
  } catch (err) {
    console.error("[audit-log] failed to write", err);
  }
}
