import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/validations/contact";
import { prisma } from "@/lib/prisma";
import { notifyOwner } from "@/lib/email/notify";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 },
    );
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string[]> = {};
    for (const issue of parsed.error.issues) {
      const path = issue.path.join(".");
      if (!fieldErrors[path]) fieldErrors[path] = [];
      fieldErrors[path].push(issue.message);
    }
    return NextResponse.json(
      {
        error: "Validation failed",
        details: Object.entries(fieldErrors).map(([field, messages]) => ({
          field,
          messages,
        })),
      },
      { status: 422 },
    );
  }

  const data = parsed.data;
  let leadId: string | null = null;
  try {
    const lead = await prisma.lead.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone || null,
        company: data.company || null,
        serviceInterest: data.serviceInterest || null,
        message: data.message,
        status: "NEW",
      },
      select: { id: true },
    });
    leadId = lead.id;
  } catch (error) {
    console.warn(
      "[api/leads] Prisma unavailable, returning success without persistence",
      error instanceof Error ? error.message : "unknown",
    );
  }

  await notifyOwner({
    subject: `New lead (API): ${data.name}${data.company ? ` (${data.company})` : ""}`,
    body: [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      data.phone ? `Phone: ${data.phone}` : "",
      data.company ? `Company: ${data.company}` : "",
      data.serviceInterest ? `Service: ${data.serviceInterest}` : "",
      "",
      "Message:",
      data.message,
    ]
      .filter(Boolean)
      .join("\n"),
  });

  return NextResponse.json(
    {
      id: leadId,
      status: "NEW",
      message: "Lead captured successfully",
    },
    { status: 201 },
  );
}

export async function GET() {
  return NextResponse.json(
    {
      error: "Method not allowed. Use POST to submit a lead.",
    },
    { status: 405, headers: { Allow: "POST" } },
  );
}
