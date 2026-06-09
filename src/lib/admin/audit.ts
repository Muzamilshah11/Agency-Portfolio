import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";

export type AuditLogRow = {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  action: string;
  resource: string;
  resourceId: string | null;
  details: unknown;
  ipAddress: string | null;
  createdAt: string;
};

export type AuditLogFilter = {
  action?: string;
  resource?: string;
  userId?: string;
  page?: number;
  pageSize?: number;
};

export type AuditLogResult = {
  rows: AuditLogRow[];
  total: number;
  page: number;
  pageSize: number;
  actions: string[];
  resources: string[];
};

export async function listAuditLogs(
  filter: AuditLogFilter = {},
): Promise<AuditLogResult> {
  if (!prisma) return { rows: [], total: 0, page: 1, pageSize: 50, actions: [], resources: [] };

  const page = Math.max(1, filter.page ?? 1);
  const pageSize = Math.min(100, Math.max(1, filter.pageSize ?? 50));
  const skip = (page - 1) * pageSize;

  const where: Prisma.AuditLogWhereInput = {};
  if (filter.action) where.action = { contains: filter.action, mode: "insensitive" };
  if (filter.resource) where.resource = filter.resource;
  if (filter.userId) where.userId = filter.userId;

  try {
    const [logs, total, distinctActions, distinctResources] = await Promise.all([
      prisma.auditLog.findMany({
        where,
        include: { user: { select: { name: true, email: true } } },
        orderBy: { createdAt: "desc" },
        skip,
        take: pageSize,
      }),
      prisma.auditLog.count({ where }),
      prisma.auditLog.findMany({
        select: { action: true },
        distinct: ["action"],
        take: 50,
      }),
      prisma.auditLog.findMany({
        select: { resource: true },
        distinct: ["resource"],
        take: 50,
      }),
    ]);

    const rows: AuditLogRow[] = logs.map((l) => ({
      id: l.id,
      userId: l.userId,
      userName: l.user.name,
      userEmail: l.user.email,
      action: l.action,
      resource: l.resource,
      resourceId: l.resourceId,
      details: l.details,
      ipAddress: l.ipAddress,
      createdAt: l.createdAt.toISOString(),
    }));

    return {
      rows,
      total,
      page,
      pageSize,
      actions: distinctActions.map((a) => a.action).sort(),
      resources: distinctResources.map((r) => r.resource).sort(),
    };
  } catch {
    return { rows: [], total: 0, page, pageSize, actions: [], resources: [] };
  }
}
