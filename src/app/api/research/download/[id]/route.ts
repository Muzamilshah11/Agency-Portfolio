import { NextResponse } from "next/server";
import { trackResearchDownload } from "@/lib/data/research";
import { RESEARCH_PAPERS } from "@/data/owner";

export async function POST(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const result = await trackResearchDownload(id);
  return NextResponse.json(result);
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const paper = RESEARCH_PAPERS.find((p) => p.id === id);
  if (!paper) {
    return NextResponse.json({ error: "Paper not found" }, { status: 404 });
  }
  return NextResponse.json({
    id: paper.id,
    title: paper.title,
    fileUrl: paper.fileUrl ?? null,
    externalUrl: paper.url ?? null,
  });
}
