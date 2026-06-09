import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";

export type UserRow = {
  id: string;
  email: string;
  name: string;
  firstName: string;
  lastName: string | null;
  avatarUrl: string | null;
  role: string;
  isActive: boolean;
  bio: string | null;
  createdAt: string;
  lastActive: string | null;
};

export type UsersFilter = {
  search?: string;
  role?: string;
  page?: number;
  pageSize?: number;
};

export type UsersResult = {
  rows: UserRow[];
  total: number;
  page: number;
  pageSize: number;
};

const ROLE_PRIORITY: Record<string, number> = { ADMIN: 0, STAFF: 1, CLIENT: 2 };

function fullName(firstName: string, lastName: string | null): string {
  return [firstName, lastName].filter(Boolean).join(" ") || "(no name)";
}

export async function listUsers(filter: UsersFilter = {}): Promise<UsersResult> {
  if (!prisma) return { rows: [], total: 0, page: 1, pageSize: 20 };

  const page = Math.max(1, filter.page ?? 1);
  const pageSize = Math.min(100, Math.max(1, filter.pageSize ?? 20));
  const skip = (page - 1) * pageSize;

  const where: Prisma.UserWhereInput = {};
  if (filter.search) {
    where.OR = [
      { firstName: { contains: filter.search, mode: "insensitive" } },
      { lastName: { contains: filter.search, mode: "insensitive" } },
      { email: { contains: filter.search, mode: "insensitive" } },
    ];
  }
  if (filter.role) {
    where.role = { name: filter.role };
  }

  try {
    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        include: { role: true, profile: true },
        orderBy: [{ createdAt: "desc" }],
        skip,
        take: pageSize,
      }),
      prisma.user.count({ where }),
    ]);

    const rows: UserRow[] = users
      .map((u) => ({
        id: u.id,
        email: u.email,
        name: "",
        firstName: u.firstName ?? "",
        lastName: u.lastName,
        avatarUrl: u.avatarUrl,
        role: u.role.name,
        isActive: u.isActive,
        bio: u.profile?.bio ?? null,
        createdAt: u.createdAt.toISOString(),
        lastActive: u.updatedAt.toISOString(),
      }))
      .map((r) => ({ ...r, name: fullName(r.firstName, r.lastName) }))
      .sort((a, b) => (ROLE_PRIORITY[a.role] ?? 9) - (ROLE_PRIORITY[b.role] ?? 9));

    return { rows, total, page, pageSize };
  } catch {
    return { rows: [], total: 0, page, pageSize };
  }
}

export async function getAllRoles(): Promise<Array<{ id: string; name: string }>> {
  if (!prisma) {
    return [
      { id: "r_admin", name: "ADMIN" },
      { id: "r_staff", name: "STAFF" },
      { id: "r_client", name: "CLIENT" },
    ];
  }
  try {
    const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
    return roles.map((r) => ({ id: r.id, name: r.name }));
  } catch {
    return [
      { id: "r_admin", name: "ADMIN" },
      { id: "r_staff", name: "STAFF" },
      { id: "r_client", name: "CLIENT" },
    ];
  }
}
