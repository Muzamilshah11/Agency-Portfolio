import { prisma } from "@/lib/prisma";
import type { Prisma, TicketStatus, TicketPriority } from "@prisma/client";

export type AdminTicketRow = {
  id: string;
  ticketId: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  department: string;
  submitterName: string;
  submitterEmail: string;
  submitterPhone: string | null;
  assignedToId: string | null;
  assignedToName: string | null;
  createdAt: string;
  updatedAt: string;
};

export type TicketsFilter = {
  search?: string;
  status?: string;
  priority?: string;
  departmentId?: string;
  assignedToId?: string;
  page?: number;
  pageSize?: number;
};

export type TicketsResult = {
  rows: AdminTicketRow[];
  total: number;
  page: number;
  pageSize: number;
};

export async function listTickets(filter: TicketsFilter = {}): Promise<TicketsResult> {
  if (!prisma) return { rows: [], total: 0, page: 1, pageSize: 25 };

  const page = Math.max(1, filter.page ?? 1);
  const pageSize = Math.min(100, Math.max(1, filter.pageSize ?? 25));
  const skip = (page - 1) * pageSize;

  const where: Prisma.TicketWhereInput = {};
  if (filter.search) {
    where.OR = [
      { title: { contains: filter.search, mode: "insensitive" } },
      { ticketId: { contains: filter.search, mode: "insensitive" } },
      { submitterName: { contains: filter.search, mode: "insensitive" } },
      { submitterEmail: { contains: filter.search, mode: "insensitive" } },
    ];
  }
  if (filter.status) where.status = filter.status as TicketStatus;
  if (filter.priority) where.priority = filter.priority as TicketPriority;
  if (filter.departmentId) where.departmentId = filter.departmentId;
  if (filter.assignedToId) where.assignedToId = filter.assignedToId;

  try {
    const [tickets, total] = await Promise.all([
      prisma.ticket.findMany({
        where,
        include: {
          department: { select: { name: true } },
          assignedTo: { select: { id: true, name: true } },
        },
        orderBy: [{ createdAt: "desc" }],
        skip,
        take: pageSize,
      }),
      prisma.ticket.count({ where }),
    ]);

    const rows: AdminTicketRow[] = tickets.map((t) => ({
      id: t.id,
      ticketId: t.ticketId,
      title: t.title,
      description: t.description,
      status: t.status,
      priority: t.priority,
      department: t.department.name,
      submitterName: t.submitterName,
      submitterEmail: t.submitterEmail,
      submitterPhone: t.submitterPhone,
      assignedToId: t.assignedToId,
      assignedToName: t.assignedTo?.name ?? null,
      createdAt: t.createdAt.toISOString(),
      updatedAt: t.updatedAt.toISOString(),
    }));

    return { rows, total, page, pageSize };
  } catch {
    return { rows: [], total: 0, page, pageSize };
  }
}

export async function getTicketDetail(id: string) {
  if (!prisma) return null;
  try {
    const t = await prisma.ticket.findUnique({
      where: { id },
      include: {
        department: true,
        assignedTo: { select: { id: true, firstName: true, lastName: true, email: true } },
        updates: { orderBy: { createdAt: "asc" } },
      },
    });
    if (!t) return null;
    const assignedTo = t.assignedTo
      ? {
          id: t.assignedTo.id,
          name: [t.assignedTo.firstName, t.assignedTo.lastName]
            .filter(Boolean)
            .join(" ") || t.assignedTo.email,
          email: t.assignedTo.email,
        }
      : null;
    return {
      id: t.id,
      ticketId: t.ticketId,
      title: t.title,
      description: t.description,
      status: t.status,
      priority: t.priority,
      department: t.department.name,
      submitterName: t.submitterName,
      submitterEmail: t.submitterEmail,
      submitterPhone: t.submitterPhone,
      assignedTo,
      createdAt: t.createdAt.toISOString(),
      updatedAt: t.updatedAt.toISOString(),
      updates: t.updates.map((u) => ({
        id: u.id,
        fromStatus: u.fromStatus,
        toStatus: u.toStatus,
        comment: u.comment,
        userId: u.userId,
        createdAt: u.createdAt.toISOString(),
      })),
    };
  } catch {
    return null;
  }
}

export async function listDepartments() {
  if (!prisma) return [];
  try {
    const depts = await prisma.department.findMany({ orderBy: { name: "asc" } });
    return depts.map((d) => ({ id: d.id, name: d.name }));
  } catch {
    return [];
  }
}

export async function listStaff() {
  if (!prisma) return [];
  try {
    const users = await prisma.user.findMany({
      where: { role: { name: { in: ["ADMIN", "STAFF"] } } },
      select: { id: true, firstName: true, lastName: true, email: true },
      orderBy: { firstName: "asc" },
    });
    return users.map((u) => ({
      id: u.id,
      name: [u.firstName, u.lastName].filter(Boolean).join(" ") || u.email,
      email: u.email,
    }));
  } catch {
    return [];
  }
}
