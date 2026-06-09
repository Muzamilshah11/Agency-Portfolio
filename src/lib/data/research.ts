import { prisma } from "@/lib/prisma";
import { RESEARCH_PAPERS } from "@/data/owner";

export type ResearchPaper = {
  id: string;
  title: string;
  abstract: string;
  authors: string[];
  journal: string | null;
  year: number;
  doi: string | null;
  url: string | null;
  fileUrl: string | null;
  isFeatured: boolean;
  downloadCount: number;
  citationCount: number;
  createdAt: string;
};

function ownerToPaper(p: (typeof RESEARCH_PAPERS)[number]): ResearchPaper {
  return {
    id: p.id,
    title: p.title,
    abstract: p.abstract,
    authors: [...p.authors],
    journal: p.journal,
    year: p.year,
    doi: p.doi,
    url: p.url,
    fileUrl: p.fileUrl ?? null,
    isFeatured: p.isFeatured,
    downloadCount: p.downloadCount,
    citationCount: p.citationCount,
    createdAt: `${p.year}-01-01`,
  };
}

export async function getResearchPapers(): Promise<{
  featured: ResearchPaper[];
  others: ResearchPaper[];
  totalDownloads: number;
  totalCitations: number;
  source: "prisma" | "static";
}> {
  try {
    const rows = await prisma.researchPaper.findMany({
      orderBy: [{ isFeatured: "desc" }, { year: "desc" }],
    });

    if (rows.length > 0) {
      const papers: ResearchPaper[] = rows.map((r) => ({
        id: r.id,
        title: r.title,
        abstract: r.abstract ?? "",
        authors: r.authors,
        journal: r.journal,
        year: r.year,
        doi: r.doi,
        url: r.url,
        fileUrl: r.fileUrl,
        isFeatured: r.isFeatured,
        downloadCount: r.downloadCount,
        citationCount: 0,
        createdAt: r.createdAt.toISOString(),
      }));

      return {
        featured: papers.filter((p) => p.isFeatured),
        others: papers.filter((p) => !p.isFeatured),
        totalDownloads: papers.reduce((s, p) => s + p.downloadCount, 0),
        totalCitations: 0,
        source: "prisma",
      };
    }
  } catch (error) {
    console.warn(
      "[research] Prisma unavailable, falling back to static data",
      error instanceof Error ? error.message : "unknown",
    );
  }

  const all = RESEARCH_PAPERS.map(ownerToPaper);
  return {
    featured: all.filter((p) => p.isFeatured),
    others: all.filter((p) => !p.isFeatured),
    totalDownloads: all.reduce((s, p) => s + p.downloadCount, 0),
    totalCitations: all.reduce((s, p) => s + p.citationCount, 0),
    source: "static",
  };
}

export async function trackResearchDownload(
  paperId: string,
): Promise<{ ok: boolean; newCount: number }> {
  try {
    const updated = await prisma.researchPaper.update({
      where: { id: paperId },
      data: { downloadCount: { increment: 1 } },
      select: { downloadCount: true },
    });
    return { ok: true, newCount: updated.downloadCount };
  } catch (error) {
    console.warn(
      "[research] Could not track download",
      error instanceof Error ? error.message : "unknown",
    );
    return { ok: false, newCount: 0 };
  }
}
