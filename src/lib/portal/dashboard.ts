import { prisma } from "@/lib/prisma";

export type ClientProjectRow = {
  id: string;
  name: string;
  status: string;
  deadline: string | null;
  createdAt: string;
};

export type ClientInvoiceRow = {
  id: string;
  invoiceNumber: string;
  amount: string;
  status: string;
  dueDate: string | null;
  paidAt: string | null;
  fileUrl: string | null;
};

export type ClientMessageRow = {
  id: string;
  content: string;
  read: boolean;
  createdAt: string;
  senderName: string;
};

export type ClientDashboardData = {
  projects: ClientProjectRow[];
  invoices: ClientInvoiceRow[];
  messages: ClientMessageRow[];
  unreadMessages: number;
  totalInvoices: number;
  paidInvoices: number;
  totalProjects: number;
  activeProjects: number;
};

const EMPTY: ClientDashboardData = {
  projects: [],
  invoices: [],
  messages: [],
  unreadMessages: 0,
  totalInvoices: 0,
  paidInvoices: 0,
  totalProjects: 0,
  activeProjects: 0,
};

export async function getClientDashboard(
  dbClientId: string,
): Promise<ClientDashboardData> {
  if (!dbClientId) return EMPTY;
  try {
    const [projects, invoices, messages] = await Promise.all([
      prisma.clientProject.findMany({
        where: { clientId: dbClientId },
        orderBy: [{ deadline: "asc" }, { createdAt: "desc" }],
      }),
      prisma.invoice.findMany({
        where: { clientId: dbClientId },
        orderBy: { createdAt: "desc" },
      }),
      prisma.portalMessage.findMany({
        where: { clientId: dbClientId },
        include: { user: { select: { firstName: true, lastName: true } } },
        orderBy: { createdAt: "desc" },
        take: 20,
      }),
    ]);

    return {
      projects: projects.map((p) => ({
        id: p.id,
        name: p.name,
        status: p.status,
        deadline: p.deadline?.toISOString() ?? null,
        createdAt: p.createdAt.toISOString(),
      })),
      invoices: invoices.map((inv) => ({
        id: inv.id,
        invoiceNumber: inv.invoiceNumber,
        amount: inv.amount.toString(),
        status: inv.status,
        dueDate: inv.dueDate?.toISOString() ?? null,
        paidAt: inv.paidAt?.toISOString() ?? null,
        fileUrl: inv.fileUrl,
      })),
      messages: messages.map((m) => ({
        id: m.id,
        content: m.content,
        read: m.read,
        createdAt: m.createdAt.toISOString(),
        senderName:
          [m.user.firstName, m.user.lastName].filter(Boolean).join(" ") ||
          "Staff",
      })),
      unreadMessages: messages.filter((m) => !m.read).length,
      totalInvoices: invoices.length,
      paidInvoices: invoices.filter((inv) => inv.status === "PAID").length,
      totalProjects: projects.length,
      activeProjects: projects.filter(
        (p) => p.status !== "COMPLETED" && p.status !== "CANCELLED",
      ).length,
    };
  } catch (err) {
    console.error("[portal/dashboard] error", err);
    return EMPTY;
  }
}
