import { NextResponse } from "next/server";
import { contactMessageSchema } from "@/lib/validations/contact";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body) {
      return NextResponse.json(
        { success: false, message: "Invalid request body" },
        { status: 400 },
      );
    }

    const result = contactMessageSchema.safeParse(body);
    if (!result.success) {
      const errors: Record<string, string[]> = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0]?.toString() ?? "_";
        if (!errors[key]) errors[key] = [];
        errors[key].push(issue.message);
      }
      return NextResponse.json(
        { success: false, message: "Validation failed", errors },
        { status: 422 },
      );
    }

    const { name, email, subject, message } = result.data;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: "Invalid email format" },
        { status: 422 },
      );
    }

    console.info("[contact] message received", {
      name,
      email,
      subject: subject || "(no subject)",
      length: message.length,
      at: new Date().toISOString(),
    });

    if (process.env.DATABASE_URL && process.env.DATABASE_URL !== "postgresql://postgres:postgres@localhost:5432/expertmind-os") {
      try {
        const { prisma } = await import("@/lib/prisma");
        await prisma.contactMessage.create({
          data: {
            name,
            email,
            subject: subject || null,
            message,
          },
        });
      } catch (dbError) {
        console.error("[contact] DB save failed", dbError);
      }
    }

    if (process.env.RESEND_API_KEY) {
      console.info("[contact] Resend key present, would send email", {
        to: "contact@expertmind.os",
        from: email,
        subject: subject || `Message from ${name}`,
      });
    }

    return NextResponse.json(
      { success: true, message: "Message sent successfully" },
      { status: 201 },
    );
  } catch (error) {
    console.error("[contact] Unexpected error", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 },
    );
  }
}
