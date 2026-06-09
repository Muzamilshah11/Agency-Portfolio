import type { Metadata } from "next";
import { PROJECTS } from "@/data/owner";
import { SectionHeader } from "@/components/shared/section-header";
import { ProjectsGrid } from "@/components/portfolio/projects-grid";
import { JsonLd } from "@/components/shared/json-ld";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected projects — AI agents, RAG pipelines, ML platforms, and full-stack systems.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects",
    description: "Selected projects in AI, ML, and full-stack development.",
    url: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Projects",
          url: "/projects",
          hasPart: PROJECTS.map((p) => ({
            "@type": "SoftwareSourceCode",
            name: p.title,
            description: p.description,
            programmingLanguage: p.technologies,
            url: p.liveUrl ?? p.githubUrl ?? `/projects#${p.slug}`,
          })),
        }}
      />

      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
        <SectionHeader
          eyebrow="Projects"
          title="Selected work"
        description="Production AI systems, ML platforms, and full-stack products. Filter by category."
        />
      </div>

      <ProjectsGrid />
    </>
  );
}
