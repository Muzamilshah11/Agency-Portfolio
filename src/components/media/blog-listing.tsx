"use client";

import { useState, useTransition, useCallback, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, Tag, Folder, Loader2, ArrowRight, Clock } from "lucide-react";
import type { PostsResult } from "@/lib/data/posts";

type Props = {
  initial: PostsResult;
};

export function BlogListing({ initial }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [data, setData] = useState<PostsResult>(initial);
  const [searchValue, setSearchValue] = useState(searchParams.get("q") ?? "");
  const [, startTransition] = useTransition();
  const [isLoading, setIsLoading] = useState(false);

  const buildUrl = useCallback(
    (overrides: Record<string, string | number | null>) => {
      const params = new URLSearchParams(searchParams);
      Object.entries(overrides).forEach(([key, value]) => {
        if (value === null || value === "") params.delete(key);
        else params.set(key, String(value));
      });
      const qs = params.toString();
      return qs ? `/media?${qs}` : "/media";
    },
    [searchParams],
  );

  const fetchPosts = useCallback(
    async (overrides: Record<string, string | number | null>) => {
      setIsLoading(true);
      const url = buildUrl(overrides);
      try {
        const res = await fetch(`/api/posts?${url.split("?")[1] ?? ""}`, {
          cache: "no-store",
        });
        if (!res.ok) throw new Error("Failed to fetch");
        const json = (await res.json()) as PostsResult;
        setData(json);
        router.replace(url, { scroll: false });
      } catch (err) {
        console.error("[blog] fetch failed", err);
      } finally {
        setIsLoading(false);
      }
    },
    [buildUrl, router],
  );

  const applyFilter = useCallback(
    (key: string, value: string | null) => {
      startTransition(() => {
        void fetchPosts({ [key]: value, page: 1 });
      });
    },
    [fetchPosts],
  );

  const goToPage = useCallback(
    (page: number) => {
      startTransition(() => {
        void fetchPosts({ page });
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [fetchPosts],
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      const current = searchParams.get("q") ?? "";
      if (searchValue !== current) {
        startTransition(() => {
          void fetchPosts({ q: searchValue || null, page: 1 });
        });
      }
    }, 350);
    return () => clearTimeout(timer);
  }, [searchValue, searchParams, fetchPosts]);

  const activeCategory = searchParams.get("category");
  const activeTag = searchParams.get("tag");
  const hasFilters = Boolean(activeCategory || activeTag || searchValue);

  return (
    <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
      <aside className="space-y-6 lg:sticky lg:top-20 lg:self-start">
        <div>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Search
          </h2>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search posts…"
              className="form-input pl-9"
            />
            {searchValue ? (
              <button
                type="button"
                onClick={() => setSearchValue("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>
        </div>

        {data.categories.length > 0 ? (
          <div>
            <h2 className="mb-3 flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              <Folder className="h-3.5 w-3.5" />
              Categories
            </h2>
            <ul className="space-y-1">
              <FilterLink
                active={!activeCategory}
                onClick={() => applyFilter("category", null)}
                label="All"
                count={data.total}
              />
              {data.categories.map((c) => (
                <FilterLink
                  key={c.slug}
                  active={activeCategory === c.slug}
                  onClick={() => applyFilter("category", c.slug)}
                  label={c.name}
                  count={c.count}
                />
              ))}
            </ul>
          </div>
        ) : null}

        {data.tags.length > 0 ? (
          <div>
            <h2 className="mb-3 flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              <Tag className="h-3.5 w-3.5" />
              Tags
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {data.tags.map((t) => {
                const isActive = activeTag === t.slug;
                return (
                  <button
                    key={t.slug}
                    type="button"
                    onClick={() => applyFilter("tag", isActive ? null : t.slug)}
                    className={`rounded-full border px-2.5 py-0.5 text-xs transition-colors ${
                      isActive
                        ? "border-blue-500 bg-blue-500/20 text-blue-300"
                        : "border-border bg-muted/40 text-muted-foreground hover:border-slate-600 hover:text-foreground"
                    }`}
                  >
                    #{t.name}
                    <span className="ml-1 opacity-60">{t.count}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}
      </aside>

      <div>
        <div className="mb-4 flex items-center justify-between text-sm text-muted-foreground">
          <span>
            {data.total} {data.total === 1 ? "post" : "posts"}
            {hasFilters ? " matching filters" : ""}
          </span>
          {isLoading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin text-muted-foreground" />
          ) : null}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeCategory}-${activeTag}-${searchValue}-${data.page}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {data.posts.length === 0 ? (
              <div className="col-span-full rounded-2xl border border-border bg-card/40 p-10 text-center text-muted-foreground">
                <p className="text-lg">No posts found</p>
                <p className="mt-1 text-sm">Try clearing filters or searching differently.</p>
              </div>
            ) : (
              data.posts.map((p) => (
                <Link
                  key={p.id}
                  href={`/media/${p.slug}`}
                  className="group flex flex-col gap-3 rounded-2xl border border-border bg-card/40 p-5 transition-colors hover:border-border hover:bg-accent/50"
                >
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    {p.categories[0] ? (
                      <span className="rounded-full bg-blue-500/10 px-2 py-0.5 text-blue-300">
                        {p.categories[0].name}
                      </span>
                    ) : null}
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {p.readingTime} min
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-blue-300">
                    {p.title}
                  </h3>
                  <p className="line-clamp-3 text-sm text-muted-foreground">{p.excerpt}</p>
                  <div className="mt-auto flex flex-wrap gap-1">
                    {p.tags.slice(0, 3).map((t) => (
                      <span
                        key={t.slug}
                        className="text-xs text-muted-foreground"
                      >
                        #{t.name}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>
                      {new Date(p.publishedAt).toLocaleDateString(undefined, {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              ))
            )}
          </motion.div>
        </AnimatePresence>

        {data.totalPages > 1 ? (
          <Pagination
            page={data.page}
            totalPages={data.totalPages}
            onPage={goToPage}
          />
        ) : null}
      </div>
    </div>
  );
}

function FilterLink({
  active,
  onClick,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
}) {
  return (
    <li>
      <button
        type="button"
        onClick={onClick}
        className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-sm transition-colors ${
          active
            ? "bg-blue-500/10 text-blue-300"
            : "text-muted-foreground hover:bg-accent/40 hover:text-foreground"
        }`}
      >
        <span>{label}</span>
        <span className="text-xs opacity-60">{count}</span>
      </button>
    </li>
  );
}

function Pagination({
  page,
  totalPages,
  onPage,
}: {
  page: number;
  totalPages: number;
  onPage: (p: number) => void;
}) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <nav className="mt-8 flex items-center justify-center gap-1" aria-label="Pagination">
      <button
        type="button"
        disabled={page === 1}
        onClick={() => onPage(page - 1)}
        className="btn-ghost text-sm disabled:opacity-40"
      >
        Previous
      </button>
      {pages.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => onPage(p)}
          className={`h-8 w-8 rounded-md text-sm font-medium transition-colors ${
            p === page
              ? "bg-blue-500/20 text-blue-300"
              : "text-muted-foreground hover:bg-accent/40 hover:text-foreground"
          }`}
        >
          {p}
        </button>
      ))}
      <button
        type="button"
        disabled={page === totalPages}
        onClick={() => onPage(page + 1)}
        className="btn-ghost text-sm disabled:opacity-40"
      >
        Next
      </button>
    </nav>
  );
}
