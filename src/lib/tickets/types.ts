import type { TicketStatus, TicketPriority } from "./status";

export type Department = {
  id: string;
  name: string;
  description: string | null;
};

export type TicketUpdate = {
  id: string;
  fromStatus: TicketStatus | null;
  toStatus: TicketStatus | null;
  comment: string | null;
  createdAt: string;
  userName: string | null;
};

export type Ticket = {
  id: string;
  ticketId: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  departmentId: string;
  departmentName: string;
  assignedToId: string | null;
  assignedToName: string | null;
  submitterName: string;
  submitterEmail: string;
  submitterPhone: string | null;
  createdAt: string;
  updatedAt: string;
  updates: TicketUpdate[];
};

const FALLBACK_DEPARTMENTS: Department[] = [
  {
    id: "fallback-tech",
    name: "Technical Support",
    description: "Technical issues, bugs, and platform questions",
  },
  {
    id: "fallback-billing",
    name: "Billing",
    description: "Invoices, payments, and subscription questions",
  },
  {
    id: "fallback-general",
    name: "General Inquiry",
    description: "General questions about services or partnerships",
  },
  {
    id: "fallback-escalation",
    name: "Escalation",
    description: "Escalated complaints requiring urgent attention",
  },
];

export async function getDepartments(): Promise<Department[]> {
  try {
    const { prisma } = await import("@/lib/prisma");
    const rows = await prisma.department.findMany({ orderBy: { name: "asc" } });
    if (rows.length > 0) {
      return rows.map((r) => ({
        id: r.id,
        name: r.name,
        description: r.description,
      }));
    }
  } catch (error) {
    console.warn(
      "[tickets] Prisma unavailable, returning fallback departments",
      error instanceof Error ? error.message : "unknown",
    );
  }
  return FALLBACK_DEPARTMENTS;
}
