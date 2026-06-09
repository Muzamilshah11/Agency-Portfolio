import type { Metadata } from "next";
import { Suspense } from "react";
import { BookOpen } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { JsonLd } from "@/components/shared/json-ld";
import { BlogListing } from "@/components/media/blog-listing";
import { getPosts } from "@/lib/data/posts";

export const metadata: Metadata = {
  title: "Media",
  description:
    "Articles on AI, ML, agentic systems, and modern web development. Filter by category or search by keyword.",
  alternates: { canonical: "/media" },
  openGraph: {
    title: "Media Hub",
    description: "Long-form articles on AI, ML, and engineering.",
    url: "/media",
  },
};

export const dynamic = "force-dynamic";

type Search = {
  searchParams: Promise<{
    q?: string;
    category?: string;
    tag?: string;
    page?: string;
  }>;
};

export default async function MediaPage({ searchParams }: Search) {
  const sp = await searchParams;
  const initial = await getPosts({
    q: sp.q,
    category: sp.category,
    tag: sp.tag,
    page: sp.page ? Number(sp.page) : 1,
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Media Hub",
          description: "Articles on AI, ML, and engineering.",
        }}
      />

      <SectionHeader
        eyebrow="Media Hub"
        title="Writing on AI, ML, and engineering"
        description="Deep dives, postmortems, and hard-won lessons. Filter by topic or search the archive."
      />

      <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
        <BookOpen className="h-3.5 w-3.5" />
        <span>{initial.total} articles in the archive</span>
      </div>

      <div className="mt-8">
        <Suspense fallback={<div className="text-muted-foreground">Loading…</div>}>
          <BlogListing initial={initial} />
        </Suspense>
      </div>
    </div>
  );
}
