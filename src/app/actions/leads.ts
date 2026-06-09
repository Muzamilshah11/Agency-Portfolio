"use server";

import { revalidatePath } from "next/cache";
import { leadSchema, type LeadInput } from "@/lib/validations/contact";
import { prisma } from "@/lib/prisma";
import { notifyOwner } from "@/lib/email/notify";

export type LeadActionResult = {
  success: boolean;
  message: string;
  leadId?: string;
  fieldErrors?: Record<string, string[]>;
} | null;

export async function submitLead(data: LeadInput): Promise<LeadActionResult> {
  const parsed = leadSchema.safeParse(data);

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

  let leadId: string | undefined;
  try {
    const lead = await prisma.lead.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone || null,
        company: parsed.data.company || null,
        serviceInterest: parsed.data.serviceInterest || null,
        message: parsed.data.message,
        status: "NEW",
      },
      select: { id: true },
    });
    leadId = lead.id;
  } catch (error) {
    console.warn(
      "[leads] Prisma unavailable, returning success without persistence",
      error instanceof Error ? error.message : "unknown",
    );
  }

  await notifyOwner({
    subject: `New lead: ${parsed.data.name}${parsed.data.company ? ` (${parsed.data.company})` : ""}`,
    body: [
      `Name: ${parsed.data.name}`,
      `Email: ${parsed.data.email}`,
      parsed.data.phone ? `Phone: ${parsed.data.phone}` : "",
      parsed.data.company ? `Company: ${parsed.data.company}` : "",
      parsed.data.serviceInterest
        ? `Service interest: ${parsed.data.serviceInterest}`
        : "",
      "",
      "Message:",
      parsed.data.message,
    ]
      .filter(Boolean)
      .join("\n"),
  });

  try {
    revalidatePath("/admin/leads");
  } catch {
    // admin/leads may not exist yet; safe to ignore
  }

  return {
    success: true,
    leadId,
    message: "Thanks! I'll review your project and reach out within 24 hours.",
  };
}
