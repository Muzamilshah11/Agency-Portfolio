"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Github, ExternalLink, Code2, Filter, Sparkles } from "lucide-react";
import { PROJECTS, type ProjectCategory } from "@/data/owner";

const CATEGORIES: Array<{ value: ProjectCategory | "all"; label: string }> = [
  { value: "all", label: "All" },
  { value: "ai", label: "AI / LLM" },
  { value: "ml", label: "ML / CV" },
  { value: "web", label: "Web" },
];

export function ProjectsGrid() {
  const [filter, setFilter] = useState<ProjectCategory | "all">("all");

  const filtered = useMemo(() => {
    if (filter === "all") return PROJECTS;
    return PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <Filter className="h-4 w-4 text-muted-foreground" />
        <span className="text-xs font-medium text-muted-foreground">Filter:</span>
        {CATEGORIES.map((cat) => {
          const active = filter === cat.value;
          return (
            <button
              key={cat.value}
              type="button"
              onClick={() => setFilter(cat.value)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                active
                  ? "border-blue-500 bg-blue-500/10 text-blue-400"
                  : "border-border bg-card/40 text-muted-foreground hover:border-border hover:text-foreground"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
        <span className="ml-auto text-xs text-muted-foreground">
          {filtered.length} {filtered.length === 1 ? "project" : "projects"}
        </span>
      </div>

      <AnimatePresence mode="popLayout">
        <motion.div
          layout
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((project, i) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, delay: i * 0.04 }}
              id={project.slug}
              className="group flex flex-col gap-3 rounded-2xl border border-border bg-card/40 p-5 transition-all hover:border-border hover:bg-accent/40"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <span className="rounded-lg bg-muted p-2 text-blue-400">
                    {project.category === "ai" ? (
                      <Sparkles className="h-4 w-4" />
                    ) : (
                      <Code2 className="h-4 w-4" />
                    )}
                  </span>
                  {project.featured ? (
                    <span className="rounded-md border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-medium text-amber-400">
                      Featured
                    </span>
                  ) : null}
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded p-1 hover:bg-accent hover:text-foreground"
                      aria-label={`${project.title} on GitHub`}
                    >
                      <Github className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded p-1 hover:bg-accent hover:text-foreground"
                      aria-label={`${project.title} live`}
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>
              </div>

              <h3 className="text-base font-semibold text-foreground">{project.title}</h3>
              <p className="line-clamp-3 text-sm text-muted-foreground">{project.description}</p>

              <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
                {project.technologies.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-border bg-background/50 px-2 py-0.5 text-[10px] font-medium text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </AnimatePresence>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card/20 p-10 text-center text-sm text-muted-foreground">
          No projects in this category yet.
        </div>
      ) : null}

      <div className="mt-12 rounded-2xl border border-border bg-card/40 p-6 text-center">
        <p className="text-sm text-foreground">
          Interested in working together?{" "}
          <Link
            href="/contact"
            className="inline-flex items-center gap-1 font-medium text-blue-400 hover:text-blue-300"
          >
            Let&apos;s talk
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </p>
      </div>
    </div>
  );
}
