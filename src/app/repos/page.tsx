import type { Metadata } from "next"
import { REPOS_BY_CATEGORY, type RepoCategory } from "@/data/repos"
import { SectionHeader } from "@/components/shared/section-header"
import { JsonLd } from "@/components/shared/json-ld"
import { RepoCard } from "./repo-card"

export const metadata: Metadata = {
  title: "Repository Index",
  description: "Complete index of all projects, packages, and repositories — backend services, frontend applications, and learning resources.",
  alternates: { canonical: "/repos" },
  openGraph: {
    title: "Repository Index",
    description: "47 projects across backend, frontend, and learning categories.",
    url: "/repos",
  },
}

const categoryMeta: Record<RepoCategory, { color: string }> = {
  backend: { color: "from-blue-500/20 to-cyan-500/10" },
  frontend: { color: "from-purple-500/20 to-pink-500/10" },
  learning: { color: "from-emerald-500/20 to-teal-500/10" },
}

export default function ReposPage() {
  const allRepos = Object.values(REPOS_BY_CATEGORY).flatMap((c) => c.repos)
  const totalRepos = allRepos.length

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Repository Index",
          description: "Complete index of all software repositories.",
          url: "/repos",
          numberOfItems: totalRepos,
        }}
      />

      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
        <SectionHeader
          eyebrow={`${totalRepos} Repositories`}
          title="Project Index"
          description="Every project, package, and experiment — organized by category."
        />

        <div className="mt-12 space-y-20">
          {(Object.entries(REPOS_BY_CATEGORY) as [RepoCategory, typeof REPOS_BY_CATEGORY[RepoCategory]][]).map(
            ([key, category]) => (
              <section key={key} id={key}>
                <div className="mb-6 flex items-center gap-2">
                  <span className={`h-1 w-8 rounded-full bg-gradient-to-r ${categoryMeta[key].color}`} />
                  <div>
                    <h2 className="text-xl font-semibold text-foreground">{category.title}</h2>
                    <p className="text-sm text-muted-foreground">{category.description}</p>
                  </div>
                  <span className="ml-auto rounded-full border border-border bg-card/50 px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                    {category.repos.length}
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {category.repos.map((repo) => (
                    <RepoCard key={repo.path} repo={repo} categoryColor={categoryMeta[key].color} />
                  ))}
                </div>
              </section>
            ),
          )}
        </div>
      </div>
    </>
  )
}
