import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowLeft, Clock, Calendar, Share2, Twitter, Linkedin } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { JsonLd } from "@/components/shared/json-ld";
import { ShareButton } from "@/components/media/share-button";
import { getPostBySlug, getAllPostSlugs } from "@/lib/data/posts";
import { SITE_CONFIG } from "@/lib/constants";
import { OWNER } from "@/data/owner";

type RouteParams = { slug: string };

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const slugs = await getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<RouteParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post not found" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/media/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      url: `/media/${post.slug}`,
      publishedTime: post.publishedAt,
      authors: [OWNER.name],
      tags: post.tags.map((t) => t.name),
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

const mdxComponents = {
  h1: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h1 className="mb-4 mt-8 text-3xl font-bold text-slate-100" {...props} />
  ),
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2 className="mb-3 mt-8 text-2xl font-semibold text-slate-100" {...props} />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 className="mb-2 mt-6 text-xl font-semibold text-slate-200" {...props} />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className="my-4 leading-relaxed text-slate-300" {...props} />
  ),
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a
      className="text-blue-400 underline decoration-blue-500/30 underline-offset-4 transition-colors hover:text-blue-300 hover:decoration-blue-400"
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="my-4 ml-6 list-disc space-y-1 text-slate-300" {...props} />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className="my-4 ml-6 list-decimal space-y-1 text-slate-300" {...props} />
  ),
  li: (props: React.LiHTMLAttributes<HTMLLIElement>) => (
    <li className="leading-relaxed" {...props} />
  ),
  blockquote: (props: React.BlockquoteHTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      className="my-4 border-l-4 border-blue-500/40 bg-blue-500/5 py-2 pl-4 italic text-slate-300"
      {...props}
    />
  ),
  code: (props: React.HTMLAttributes<HTMLElement>) => (
    <code
      className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-sm text-blue-300"
      {...props}
    />
  ),
  pre: (props: React.HTMLAttributes<HTMLPreElement>) => (
    <pre
      className="my-4 overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/80 p-4 text-sm"
      {...props}
    />
  ),
  hr: (props: React.HTMLAttributes<HTMLHRElement>) => (
    <hr className="my-8 border-slate-800" {...props} />
  ),
};

export default async function PostPage({ params }: { params: Promise<RouteParams> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const postUrl = `${SITE_CONFIG.url}/media/${post.slug}`;
  const shareText = `${post.title} — ${post.excerpt.slice(0, 100)}…`;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.publishedAt,
          dateModified: post.publishedAt,
          author: {
            "@type": "Person",
            name: OWNER.name,
            url: SITE_CONFIG.url,
          },
          publisher: {
            "@type": "Organization",
            name: "ExpertMind OS",
            url: SITE_CONFIG.url,
          },
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": postUrl,
          },
          keywords: post.tags.map((t) => t.name).join(", "),
        }}
      />

      <Link
        href="/media"
        className="mb-6 inline-flex items-center gap-1 text-sm text-slate-400 transition-colors hover:text-slate-200"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        All articles
      </Link>

      <SectionHeader
        eyebrow={post.categories[0]?.name ?? "Article"}
        title={post.title}
        description={post.excerpt}
      />

      <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-slate-500">
        <span className="flex items-center gap-1.5">
          <Calendar className="h-4 w-4" />
          {new Date(post.publishedAt).toLocaleDateString(undefined, {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </span>
        <span className="flex items-center gap-1.5">
          <Clock className="h-4 w-4" />
          {post.readingTime} min read
        </span>
        <div className="ml-auto flex items-center gap-2">
          <ShareButton
            url={postUrl}
            title={shareText}
            className="btn-ghost text-xs"
            label="Copy link"
          >
            <Share2 className="h-3.5 w-3.5" />
          </ShareButton>
          <a
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(postUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost text-xs"
            aria-label="Share on Twitter"
          >
            <Twitter className="h-3.5 w-3.5" />
          </a>
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(postUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost text-xs"
            aria-label="Share on LinkedIn"
          >
            <Linkedin className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <div className="prose prose-invert mt-2 max-w-none">
        <MDXRemote source={post.content} components={mdxComponents} />
      </div>

      {post.tags.length > 0 ? (
        <div className="mt-12 flex flex-wrap items-center gap-2 border-t border-slate-800 pt-6">
          <span className="text-sm text-slate-500">Tags:</span>
          {post.tags.map((t) => (
            <Link
              key={t.slug}
              href={`/media?tag=${t.slug}`}
              className="rounded-full border border-slate-700 bg-slate-800/40 px-2.5 py-0.5 text-xs text-slate-300 transition-colors hover:border-slate-600 hover:text-slate-100"
            >
              #{t.name}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}
