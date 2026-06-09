import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { generateProposal, type ProposalOutput } from "@/lib/ai/gemini";
import { notifyOwner } from "@/lib/email/notify";

const proposalSchema = z.object({
  leadId: z.string().min(1).optional(),
  name: z.string().min(2).max(100),
  email: z.string().email(),
  company: z.string().max(100).optional(),
  serviceInterest: z.string().max(100).optional(),
  requirements: z.string().min(20).max(5000),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = proposalSchema.safeParse(body);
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

  const data = parsed.data;
  const output: ProposalOutput = await generateProposal(data);

  let leadId: string | null = data.leadId ?? null;

  if (!leadId) {
    try {
      const lead = await prisma.lead.create({
        data: {
          name: data.name,
          email: data.email,
          company: data.company ?? null,
          serviceInterest: data.serviceInterest ?? null,
          message: data.requirements,
          proposal: output.proposal,
          status: "QUALIFIED",
        },
        select: { id: true },
      });
      leadId = lead.id;
    } catch (error) {
      console.warn(
        "[api/proposals] Could not persist lead, returning proposal without id",
        error instanceof Error ? error.message : "unknown",
      );
    }
  } else {
    try {
      await prisma.lead.update({
        where: { id: leadId },
        data: { proposal: output.proposal, status: "QUALIFIED" },
      });
    } catch (error) {
      console.warn(
        "[api/proposals] Could not update lead proposal",
        error instanceof Error ? error.message : "unknown",
      );
    }
  }

  await notifyOwner({
    subject: `Proposal generated for ${data.name}${data.company ? ` (${data.company})` : ""}`,
    body: `Source: ${output.source}\nDuration: ${output.estimatedDuration}\nBudget: ${output.estimatedBudget}\n\n${output.summary}`,
  });

  return NextResponse.json(
    {
      leadId,
      proposal: output.proposal,
      summary: output.summary,
      estimatedDuration: output.estimatedDuration,
      estimatedBudget: output.estimatedBudget,
      milestones: output.milestones,
      source: output.source,
      proposalUrl: leadId ? `/api/proposals/${leadId}/download` : null,
    },
    { status: 200 },
  );
}
