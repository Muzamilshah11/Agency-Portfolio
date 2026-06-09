import { prisma } from "@/lib/prisma";
import type { Ticket, TicketUpdate, Department } from "./types";
import type { TicketStatus, TicketPriority } from "./status";

type DbTicket = {
  id: string;
  ticketId: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  departmentId: string;
  department: { name: string };
  assignedToId: string | null;
  assignedTo: { firstName: string | null; lastName: string | null; email: string } | null;
  submitterName: string;
  submitterEmail: string;
  submitterPhone: string | null;
  createdAt: Date;
  updatedAt: Date;
  updates: Array<{
    id: string;
    fromStatus: TicketStatus | null;
    toStatus: TicketStatus | null;
    comment: string | null;
    createdAt: Date;
    user: { firstName: string | null; lastName: string | null; email: string } | null;
  }>;
};

function toTicket(t: DbTicket): Ticket {
  return {
    id: t.id,
    ticketId: t.ticketId,
    title: t.title,
    description: t.description,
    status: t.status,
    priority: t.priority,
    departmentId: t.departmentId,
    departmentName: t.department.name,
    assignedToId: t.assignedToId,
    assignedToName: t.assignedTo
      ? [t.assignedTo.firstName, t.assignedTo.lastName].filter(Boolean).join(" ") ||
        t.assignedTo.email
      : null,
    submitterName: t.submitterName,
    submitterEmail: t.submitterEmail,
    submitterPhone: t.submitterPhone,
    createdAt: t.createdAt.toISOString(),
    updatedAt: t.updatedAt.toISOString(),
    updates: t.updates.map<TicketUpdate>((u) => ({
      id: u.id,
      fromStatus: u.fromStatus,
      toStatus: u.toStatus,
      comment: u.comment,
      createdAt: u.createdAt.toISOString(),
      userName: u.user
        ? [u.user.firstName, u.user.lastName].filter(Boolean).join(" ") || u.user.email
        : null,
    })),
  };
}

export async function getTicketByRef(ref: string): Promise<Ticket | null> {
  try {
    const t = await prisma.ticket.findUnique({
      where: { ticketId: ref },
      include: {
        department: { select: { name: true } },
        assignedTo: { select: { firstName: true, lastName: true, email: true } },
        updates: {
          orderBy: { createdAt: "asc" },
          include: {
            user: { select: { firstName: true, lastName: true, email: true } },
          },
        },
      },
    });
    if (!t) return null;
    return toTicket(t as unknown as DbTicket);
  } catch (error) {
    console.warn(
      "[tickets] Prisma unavailable, returning null",
      error instanceof Error ? error.message : "unknown",
    );
    return null;
  }
}

export async function getRecentTickets(limit = 10): Promise<Ticket[]> {
  try {
    const rows = await prisma.ticket.findMany({
      orderBy: { createdAt: "desc" },
      take: limit,
      include: {
        department: { select: { name: true } },
        assignedTo: { select: { firstName: true, lastName: true, email: true } },
        updates: {
          orderBy: { createdAt: "asc" },
          include: {
            user: { select: { firstName: true, lastName: true, email: true } },
          },
        },
      },
    });
    return rows.map((t) => toTicket(t as unknown as DbTicket));
  } catch (error) {
    console.warn(
      "[tickets] Prisma unavailable, returning empty list",
      error instanceof Error ? error.message : "unknown",
    );
    return [];
  }
}

export async function getDepartmentById(
  id: string,
): Promise<Department | null> {
  try {
    const d = await prisma.department.findUnique({ where: { id } });
    if (!d) return null;
    return { id: d.id, name: d.name, description: d.description };
  } catch (error) {
    console.warn(
      "[tickets] Prisma department lookup failed",
      error instanceof Error ? error.message : "unknown",
    );
    return null;
  }
}
