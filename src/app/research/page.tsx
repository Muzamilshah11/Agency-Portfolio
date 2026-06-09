import type { Metadata } from "next";
import { ExternalLink, Quote, Calendar, Users, FileText } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { JsonLd } from "@/components/shared/json-ld";
import { DownloadButton } from "@/components/research/download-button";
import { getResearchPapers, type ResearchPaper } from "@/lib/data/research";
import { formatApa, formatIeee } from "@/lib/citations";

export const metadata: Metadata = {
  title: "Research",
  description: "Published research papers on multi-agent systems, RAG, ML systems, and computer vision.",
  alternates: { canonical: "/research" },
  openGraph: {
    title: "Research",
    description: "Published research papers.",
    url: "/research",
  },
};

export const dynamic = "force-dynamic";

export default async function ResearchPage() {
  const { featured, others, totalDownloads, totalCitations, source } =
    await getResearchPapers();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Research",
          url: "/research",
          hasPart: [...featured, ...others].map((p) => ({
            "@type": "ScholarlyArticle",
            headline: p.title,
            author: p.authors.map((a) => ({ "@type": "Person", name: a })),
            datePublished: String(p.year),
            isPartOf: p.journal ? { "@type": "Periodical", name: p.journal } : undefined,
            identifier: p.doi ?? undefined,
            url: p.url ?? undefined,
          })),
        }}
      />

      <SectionHeader
        eyebrow="Research"
        title="Published papers"
        description="Peer-reviewed work on agentic AI, RAG, and ML systems."
      />

      <div className="mt-4 flex flex-wrap gap-3 text-xs text-muted-foreground">
        <span className="rounded-full border border-border bg-muted/40 px-2.5 py-0.5">
          {featured.length + others.length} papers
        </span>
        <span className="rounded-full border border-border bg-muted/40 px-2.5 py-0.5">
          {totalDownloads.toLocaleString()} total downloads
        </span>
        {totalCitations > 0 ? (
          <span className="rounded-full border border-border bg-muted/40 px-2.5 py-0.5">
            {totalCitations} citations
          </span>
        ) : null}
        {source === "static" ? (
          <span className="rounded-full border border-amber-700/50 bg-amber-900/20 px-2.5 py-0.5 text-amber-300">
            Static data
          </span>
        ) : null}
      </div>

      <section className="mt-8 space-y-4">
        {featured.map((paper) => (
          <FeaturedPaperCard key={paper.id} paper={paper} />
        ))}
      </section>

      {others.length > 0 ? (
        <>
          <h2 className="mt-12 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Other publications
          </h2>
          <ul className="mt-4 divide-y divide-slate-800/60 rounded-2xl border border-border bg-card/40">
            {others.map((paper) => (
              <li key={paper.id} className="p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-foreground">{paper.title}</h3>
                  <span className="text-xs text-muted-foreground">{paper.year}</span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {paper.authors.join(", ")} {paper.journal ? `· ${paper.journal}` : ""}
                </p>
                <p className="mt-2 text-sm text-foreground">{paper.abstract}</p>
                <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                  {paper.doi ? (
                    <span className="flex items-center gap-1">
                      <FileText className="h-3 w-3" /> DOI: {paper.doi}
                    </span>
                  ) : null}
                  {paper.url ? (
                    <a
                      href={paper.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 hover:text-blue-400"
                    >
                      <ExternalLink className="h-3 w-3" /> View
                    </a>
                  ) : null}
                  {paper.fileUrl ? (
                    <DownloadButton paperId={paper.id} fileUrl={paper.fileUrl} />
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </div>
  );
}

function FeaturedPaperCard({ paper }: { paper: ResearchPaper }) {
  const citationAPA = formatApa(paper);
  const citationIEEE = formatIeee(paper);

  return (
    <article className="rounded-2xl border border-border bg-card/40 p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex-1">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
            Featured
          </span>
          <h2 className="mt-1 text-lg font-semibold text-foreground">{paper.title}</h2>
          <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Users className="h-3 w-3" /> {paper.authors.join(", ")}
            </span>
            {paper.journal ? (
              <>
                <span aria-hidden="true">·</span>
                <span>{paper.journal}</span>
              </>
            ) : null}
            <span aria-hidden="true">·</span>
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" /> {paper.year}
            </span>
          </p>
        </div>
        <div className="flex flex-col items-end gap-1.5 text-xs text-muted-foreground">
          {paper.citationCount > 0 ? (
            <span>{paper.citationCount} citations</span>
          ) : null}
          <span>{paper.downloadCount.toLocaleString()} downloads</span>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-foreground">{paper.abstract}</p>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        {paper.fileUrl ? (
          <DownloadButton
            paperId={paper.id}
            fileUrl={paper.fileUrl}
            className="btn-primary text-xs"
          />
        ) : null}
        {paper.url ? (
          <a
            href={paper.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost text-xs"
          >
            <ExternalLink className="h-3.5 w-3.5" /> View online
          </a>
        ) : null}
      </div>

      <details className="mt-5 rounded-xl border border-border bg-background/40 p-4">
        <summary className="flex cursor-pointer items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground">
          <Quote className="h-3 w-3" /> Cite this paper
        </summary>
        <div className="mt-3 space-y-3 text-xs text-foreground">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              APA 7
            </p>
            <p className="mt-1 font-mono text-xs leading-relaxed">{citationAPA}</p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              IEEE
            </p>
            <p className="mt-1 font-mono text-xs leading-relaxed">{citationIEEE}</p>
          </div>
        </div>
      </details>
    </article>
  );
}
