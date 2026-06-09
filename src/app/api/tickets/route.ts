import { NextResponse } from "next/server";
import { ticketSchema } from "@/lib/validations/contact";
import { getRecentTickets } from "@/lib/tickets/data";
import { createTicket } from "@/app/actions/tickets";
import { getDepartments } from "@/lib/tickets/types";

export async function GET() {
  const [tickets, departments] = await Promise.all([
    getRecentTickets(25),
    getDepartments(),
  ]);
  return NextResponse.json({ tickets, departments });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = ticketSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed",
        details: parsed.error.issues.map((i) => ({
          field: i.path.join("."),
          message: i.message,
        })),
      },
      { status: 422 },
    );
  }

  const result = await createTicket(parsed.data);
  if (!result.success) {
    return NextResponse.json(
      {
        error: result.message,
        details: result.fieldErrors,
      },
      { status: 422 },
    );
  }

  return NextResponse.json(
    {
      ticketId: result.ticketId,
      status: "OPEN",
      message: result.message,
    },
    { status: 201 },
  );
}
