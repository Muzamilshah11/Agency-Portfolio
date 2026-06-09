"use client"

import { Folder, ExternalLink, Code2 } from "lucide-react"
import { motion } from "framer-motion"
import type { Repo } from "@/data/repos"

interface RepoCardProps {
  repo: Repo
  categoryColor: string
}

export function RepoCard({ repo, categoryColor }: RepoCardProps) {
  return (
    <motion.a
      href={`/${repo.path}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group relative overflow-hidden rounded-xl border border-border bg-card/30 p-4 transition-all hover:border-border hover:bg-accent/40 hover:shadow-lg hover:shadow-blue-500/5"
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${categoryColor} opacity-0 transition-opacity group-hover:opacity-100`}
        aria-hidden="true"
      />

      <div className="relative">
        <div className="flex items-start justify-between">
          <span className="rounded-lg bg-muted p-2 text-blue-400">
            <Folder className="h-4 w-4" />
          </span>
          <ExternalLink className="h-3.5 w-3.5 text-muted-foreground transition-colors group-hover:text-blue-400" />
        </div>

        <h3 className="mt-3 text-sm font-semibold text-foreground">{repo.name}</h3>
        <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{repo.description}</p>

        {repo.tech.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {repo.tech.slice(0, 4).map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1 rounded-md border border-border bg-background/50 px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground"
              >
                <Code2 className="h-2.5 w-2.5" />
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.a>
  )
}
