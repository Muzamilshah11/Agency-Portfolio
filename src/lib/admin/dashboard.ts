import { prisma, withDb } from "@/lib/prisma";
import { STATS } from "@/data/owner";

export type DashboardStats = {
  totalUsers: number;
  totalClients: number;
  totalStaff: number;
  activeUsers: number;
  openTickets: number;
  inProgressTickets: number;
  resolvedTickets: number;
  totalTickets: number;
  newLeads: number;
  totalLeads: number;
  publishedPosts: number;
  draftPosts: number;
  totalPosts: number;
  totalServices: number;
  totalProjects: number;
  totalResearchPapers: number;
  totalDownloads: number;
  unreadContacts: number;
};

export type TimePoint = { date: string; value: number };

export type DashboardData = {
  stats: DashboardStats;
  recentTickets: Array<{
    id: string;
    title: string;
    status: string;
    priority: string;
    createdAt: string;
    department: string | null;
  }>;
  recentLeads: Array<{
    id: string;
    name: string;
    email: string;
    serviceInterest: string;
    createdAt: string;
  }>;
  ticketsByStatus: Array<{ status: string; count: number }>;
  leadsByDay: TimePoint[];
  ticketsByDay: TimePoint[];
};

const FALLBACK: DashboardData = {
  stats: {
    totalUsers: 0,
    totalClients: 0,
    totalStaff: 0,
    activeUsers: 0,
    openTickets: 0,
    inProgressTickets: 0,
    resolvedTickets: 0,
    totalTickets: 0,
    newLeads: 0,
    totalLeads: 0,
    publishedPosts: 0,
    draftPosts: 0,
    totalPosts: 0,
    totalServices: 0,
    totalProjects: 0,
    totalResearchPapers: 0,
    totalDownloads: STATS.paperDownloads,
    unreadContacts: 0,
  },
  recentTickets: [],
  recentLeads: [],
  ticketsByStatus: [
    { status: "OPEN", count: 0 },
    { status: "ASSIGNED", count: 0 },
    { status: "IN_PROGRESS", count: 0 },
    { status: "RESOLVED", count: 0 },
    { status: "CLOSED", count: 0 },
  ],
  leadsByDay: Array.from({ length: 14 }, (_, i) => ({
    date: new Date(Date.now() - (13 - i) * 86400000).toISOString().slice(0, 10),
    value: 0,
  })),
  ticketsByDay: Array.from({ length: 14 }, (_, i) => ({
    date: new Date(Date.now() - (13 - i) * 86400000).toISOString().slice(0, 10),
    value: 0,
  })),
};

function aggregateByDay(items: { createdAt: Date }[]): TimePoint[] {
  const buckets = new Map<string, number>();
  for (let i = 0; i < 14; i++) {
    const d = new Date(Date.now() - (13 - i) * 86400000);
    buckets.set(d.toISOString().slice(0, 10), 0);
  }
  for (const it of items) {
    const key = it.createdAt.toISOString().slice(0, 10);
    if (buckets.has(key)) {
      buckets.set(key, (buckets.get(key) ?? 0) + 1);
    }
  }
  return Array.from(buckets.entries()).map(([date, value]) => ({ date, value }));
}

export async function getDashboardData(): Promise<DashboardData> {
  if (!prisma) return FALLBACK;

  return withDb(async () => {
    const since = new Date(Date.now() - 14 * 86400000);

    const [
      totalUsers,
      totalClients,
      totalStaff,
      openTickets,
      inProgressTickets,
      resolvedTickets,
      totalTickets,
      newLeads,
      totalLeads,
      publishedPosts,
      draftPosts,
      totalPosts,
      totalServices,
      totalProjects,
      totalResearchPapers,
      ticketsRaw,
      recentTicketsRaw,
      recentLeadsRaw,
      allTickets14d,
      allLeads14d,
    ] = await Promise.all([
      prisma!.user.count(),
      prisma!.user.count({ where: { role: { name: "CLIENT" } } }),
      prisma!.user.count({ where: { role: { name: { in: ["ADMIN", "STAFF"] } } } }),
      prisma!.ticket.count({ where: { status: "OPEN" } }),
      prisma!.ticket.count({ where: { status: "IN_PROGRESS" } }),
      prisma!.ticket.count({ where: { status: "RESOLVED" } }),
      prisma!.ticket.count(),
      prisma!.lead.count({ where: { createdAt: { gte: new Date(Date.now() - 7 * 86400000) } } }),
      prisma!.lead.count(),
      prisma!.post.count({ where: { status: "PUBLISHED" } }),
      prisma!.post.count({ where: { status: "DRAFT" } }),
      prisma!.post.count(),
      prisma!.service.count(),
      prisma!.project.count(),
      prisma!.researchPaper.count(),
      prisma!.ticket.groupBy({ by: ["status"], _count: { _all: true } }),
      prisma!.ticket.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
        include: { department: true },
      }),
      prisma!.lead.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
      }),
      prisma!.ticket.findMany({
        where: { createdAt: { gte: since } },
        select: { createdAt: true },
      }),
      prisma!.lead.findMany({
        where: { createdAt: { gte: since } },
        select: { createdAt: true },
      }),
    ]);

    const ticketsByStatus = ["OPEN", "ASSIGNED", "IN_PROGRESS", "RESOLVED", "CLOSED"].map(
      (status) => {
        const found = ticketsRaw.find((t) => t.status === status);
        return { status, count: found?._count?._all ?? 0 };
      },
    );

    return {
      stats: {
        totalUsers,
        totalClients,
        totalStaff,
        activeUsers: totalUsers,
        openTickets,
        inProgressTickets,
        resolvedTickets,
        totalTickets,
        newLeads,
        totalLeads,
        publishedPosts,
        draftPosts,
        totalPosts,
        totalServices,
        totalProjects,
        totalResearchPapers,
        totalDownloads: STATS.paperDownloads,
        unreadContacts: totalLeads,
      },
      recentTickets: recentTicketsRaw.map((t) => ({
        id: t.id,
        title: t.title,
        status: t.status,
        priority: t.priority,
        createdAt: t.createdAt.toISOString(),
        department: t.department?.name ?? null,
      })),
      recentLeads: recentLeadsRaw.map((l) => ({
        id: l.id,
        name: l.name,
        email: l.email,
        serviceInterest: l.serviceInterest ?? "—",
        createdAt: l.createdAt.toISOString(),
      })),
      ticketsByStatus,
      ticketsByDay: aggregateByDay(allTickets14d),
      leadsByDay: aggregateByDay(allLeads14d),
    };
  }, FALLBACK);
}
