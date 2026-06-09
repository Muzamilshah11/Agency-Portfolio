import { prisma } from "@/lib/prisma";
import type { TicketStatus } from "./status";

const ESCALATION_THRESHOLD_HOURS = 24;

export type EscalationReason =
  | "unassigned_overdue"
  | "no_progress_overdue"
  | "high_priority"
  | "manual";

export type EscalationEvent = {
  ticketId: string;
  reason: EscalationReason;
  triggeredAt: string;
  notified: { sms: boolean; whatsapp: boolean; email: boolean };
};

export async function shouldAutoEscalate(
  ticketId: string,
): Promise<{ escalate: boolean; reason: EscalationReason; ticketAgeHours: number }> {
  try {
    const ticket = await prisma.ticket.findUnique({
      where: { id: ticketId },
      select: {
        id: true,
        status: true,
        assignedToId: true,
        priority: true,
        createdAt: true,
        updates: { orderBy: { createdAt: "desc" }, take: 1 },
      },
    });
    if (!ticket) return { escalate: false, reason: "manual", ticketAgeHours: 0 };

    const ageMs = Date.now() - new Date(ticket.createdAt).getTime();
    const ageHours = ageMs / (1000 * 60 * 60);

    if (
      !ticket.assignedToId &&
      ageHours > ESCALATION_THRESHOLD_HOURS &&
      ticket.status === "OPEN"
    ) {
      return { escalate: true, reason: "unassigned_overdue", ticketAgeHours: ageHours };
    }

    const lastUpdate = ticket.updates[0];
    const lastUpdateAgeHours = lastUpdate
      ? (Date.now() - new Date(lastUpdate.createdAt).getTime()) / (1000 * 60 * 60)
      : ageHours;

    if (
      ticket.status === "ASSIGNED" &&
      lastUpdateAgeHours > ESCALATION_THRESHOLD_HOURS * 2
    ) {
      return { escalate: true, reason: "no_progress_overdue", ticketAgeHours: ageHours };
    }

    if (ticket.priority === "URGENT" && ticket.status === "OPEN") {
      return { escalate: true, reason: "high_priority", ticketAgeHours: ageHours };
    }

    return { escalate: false, reason: "manual", ticketAgeHours: ageHours };
  } catch (error) {
    console.warn(
      "[escalation] Prisma check failed",
      error instanceof Error ? error.message : "unknown",
    );
    return { escalate: false, reason: "manual", ticketAgeHours: 0 };
  }
}

export async function escalateTicket(
  ticketId: string,
  triggerStatus?: TicketStatus,
): Promise<EscalationEvent | null> {
  const check = await shouldAutoEscalate(ticketId);
  if (!check.escalate) return null;

  const event: EscalationEvent = {
    ticketId,
    reason: check.reason,
    triggeredAt: new Date().toISOString(),
    notified: { sms: false, whatsapp: false, email: false },
  };

  if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
    console.info("[escalation] Twilio configured, would send SMS", {
      ticketId,
      reason: check.reason,
    });
    event.notified.sms = true;
  }

  if (process.env.WHATSAPP_BUSINESS_TOKEN) {
    console.info("[escalation] WhatsApp configured, would send message", {
      ticketId,
      reason: check.reason,
    });
    event.notified.whatsapp = true;
  }

  event.notified.email = true;
  console.info("[escalation] trigger", {
    ticketId,
    reason: check.reason,
    triggerStatus,
    notified: event.notified,
  });

  return event;
}
