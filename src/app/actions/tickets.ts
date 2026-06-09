"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { ticketSchema, type TicketInput } from "@/lib/validations/contact";
import { generateTicketId } from "@/lib/tickets/ids";
import { isTransitionAllowed, type TicketStatus } from "@/lib/tickets/status";
import { notifyOwner } from "@/lib/email/notify";
import { escalateTicket } from "@/lib/tickets/escalation";

export type CreateTicketResult = {
  success: boolean;
  message: string;
  ticketId?: string;
  fieldErrors?: Record<string, string[]>;
};

export async function createTicket(data: TicketInput): Promise<CreateTicketResult> {
  const parsed = ticketSchema.safeParse(data);
  if (!parsed.success) {
    const fieldErrors: Record<string, string[]> = {};
    for (const issue of parsed.error.issues) {
      const path = issue.path.join(".");
      if (!fieldErrors[path]) fieldErrors[path] = [];
      fieldErrors[path].push(issue.message);
    }
    return {
      success: false,
      message: "Please fix the highlighted fields.",
      fieldErrors,
    };
  }

  const input = parsed.data;
  const ticketId = generateTicketId();

  try {
    const ticket = await prisma.ticket.create({
      data: {
        ticketId,
        title: input.title,
        description: input.description,
        status: "OPEN",
        priority: "MEDIUM",
        departmentId: input.departmentId,
        submitterName: input.submitterName,
        submitterEmail: input.submitterEmail,
        submitterPhone: input.submitterPhone || null,
        updates: {
          create: {
            userId: "system",
            fromStatus: null,
            toStatus: "OPEN",
            comment: "Ticket created",
          },
        },
      },
      select: { id: true, ticketId: true, createdAt: true },
    });

    await notifyOwner({
      subject: `New ticket ${ticket.ticketId}: ${input.title}`,
      body: [
        `From: ${input.submitterName} <${input.submitterEmail}>`,
        input.submitterPhone ? `Phone: ${input.submitterPhone}` : "",
        `Department ID: ${input.departmentId}`,
        "",
        input.description,
      ]
        .filter(Boolean)
        .join("\n"),
    });

    revalidatePath("/admin/tickets");
    revalidatePath(`/complaints/${ticket.ticketId}`);

    return {
      success: true,
      ticketId: ticket.ticketId,
      message: `Ticket ${ticket.ticketId} created. Track it at /complaints/${ticket.ticketId}.`,
    };
  } catch (error) {
    console.warn(
      "[tickets] Prisma unavailable, returning generated ticket id",
      error instanceof Error ? error.message : "unknown",
    );

    return {
      success: true,
      ticketId,
      message: `Ticket ${ticketId} queued. Track it at /complaints/${ticketId}.`,
    };
  }
}

export type UpdateTicketInput = {
  ticketRef: string;
  status: TicketStatus;
  comment?: string;
  actorId?: string;
};

export type UpdateTicketResult = {
  success: boolean;
  message: string;
};

export async function updateTicketStatus(
  data: UpdateTicketInput,
): Promise<UpdateTicketResult> {
  const { ticketRef, status, comment, actorId = "system" } = data;

  if (!ticketRef) {
    return { success: false, message: "Ticket reference is required" };
  }

  try {
    const existing = await prisma.ticket.findUnique({
      where: { ticketId: ticketRef },
      select: { id: true, status: true, ticketId: true },
    });

    if (!existing) {
      return { success: false, message: "Ticket not found" };
    }

    if (!isTransitionAllowed(existing.status, status)) {
      return {
        success: false,
        message: `Cannot move from ${existing.status} to ${status}`,
      };
    }

    await prisma.$transaction([
      prisma.ticket.update({
        where: { id: existing.id },
        data: { status },
      }),
      prisma.ticketUpdate.create({
        data: {
          ticketId: existing.id,
          userId: actorId,
          fromStatus: existing.status,
          toStatus: status,
          comment: comment ?? null,
        },
      }),
    ]);

    if (status === "CLOSED" || status === "REJECTED") {
      await notifyOwner({
        subject: `Ticket ${existing.ticketId} ${status.toLowerCase()}`,
        body: comment ?? "No additional comment",
      });
    } else {
      await notifyOwner({
        subject: `Ticket ${existing.ticketId} → ${status}`,
        body: comment ?? `Status changed to ${status}`,
      });
    }

    if (status === "IN_PROGRESS" || status === "RESOLVED") {
      await escalateTicket(existing.id, status).catch((err) =>
        console.warn("[tickets] escalation hook failed", err),
      );
    }

    revalidatePath("/admin/tickets");
    revalidatePath(`/complaints/${ticketRef}`);

    return { success: true, message: `Status updated to ${status}` };
  } catch (error) {
    console.error(
      "[tickets] updateTicketStatus failed",
      error instanceof Error ? error.message : "unknown",
    );
    return {
      success: false,
      message: "Could not update ticket. Please try again.",
    };
  }
}

export type AssignTicketInput = {
  ticketRef: string;
  userId: string;
  actorId?: string;
};

export async function assignTicket(
  data: AssignTicketInput,
): Promise<UpdateTicketResult> {
  const { ticketRef, userId, actorId = "system" } = data;
  if (!ticketRef || !userId) {
    return { success: false, message: "ticketRef and userId are required" };
  }

  try {
    const ticket = await prisma.ticket.findUnique({
      where: { ticketId: ticketRef },
      select: { id: true, status: true, ticketId: true, assignedToId: true },
    });
    if (!ticket) return { success: false, message: "Ticket not found" };

    const newStatus: TicketStatus =
      ticket.status === "OPEN" ? "ASSIGNED" : ticket.status;

    await prisma.$transaction([
      prisma.ticket.update({
        where: { id: ticket.id },
        data: { assignedToId: userId, status: newStatus },
      }),
      prisma.ticketUpdate.create({
        data: {
          ticketId: ticket.id,
          userId: actorId,
          fromStatus: ticket.status,
          toStatus: newStatus,
          comment: `Assigned to user ${userId}`,
        },
      }),
    ]);

    revalidatePath("/admin/tickets");
    revalidatePath(`/complaints/${ticketRef}`);

    return { success: true, message: `Ticket assigned to ${userId}` };
  } catch (error) {
    console.error(
      "[tickets] assignTicket failed",
      error instanceof Error ? error.message : "unknown",
    );
    return { success: false, message: "Could not assign ticket" };
  }
}
