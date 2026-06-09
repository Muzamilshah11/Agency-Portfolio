export const STATIC_POSTS = [
  {
    id: "post-1",
    slug: "agentic-systems-production-lessons",
    title: "Agentic Systems in Production: 5 Lessons From 2025",
    excerpt:
      "Hard-won lessons from shipping multi-agent LangGraph workflows to real customers — and what to avoid.",
    content: `# Agentic Systems in Production: 5 Lessons From 2025

After 18 months of building and shipping agentic AI systems across customer support, internal tools, and research workflows, here are the patterns that actually held up.

## 1. Tool selection is a state management problem

Most agent failures trace back to picking the wrong tool. The fix isn't a better prompt — it's structured tool definitions with typed inputs and observable side effects. Treat your tool registry like a database schema, not a function library.

## 2. Streaming is non-negotiable

Anything over 3 seconds without token streaming feels broken. SSE or WebSocket. \`renderToStream\` for React. \`streamText\` for LLM calls. Show the user that work is happening.

## 3. Memory needs an expiration policy

Conversational memory that grows forever degrades quality and explodes cost. Implement tiered memory: hot (in-context), warm (summarized, last 30 days), cold (vector store for retrieval). Expire hot memory after each task.

## 4. Observability before autonomy

Add tracing (LangSmith, Helicone, or OpenTelemetry) before letting the agent do anything destructive. You'll be glad you did.

## 5. Human-in-the-loop is a feature, not a fallback

Agents that ask for confirmation on high-stakes actions are more trusted, more adopted, and less likely to hallucinate. Build it in from day one.
`,
    publishedAt: "2026-04-12",
    readingTime: 7,
    featuredImage: null,
    categories: [{ id: "cat-ai", name: "AI", slug: "ai" }],
    tags: [
      { id: "tag-agents", name: "Agents", slug: "agents" },
      { id: "tag-langgraph", name: "LangGraph", slug: "langgraph" },
    ],
  },
  {
    id: "post-2",
    slug: "rag-architecture-evals-first",
    title: "RAG Architecture: Why Evals Should Come First",
    excerpt:
      "Stop tuning chunk sizes. Start with a labeled eval set. Here's the workflow that actually ships.",
    content: `# RAG Architecture: Why Evals Should Come First

Most RAG projects die in the iteration loop: tweak chunk size, eyeball 5 outputs, give up. There's a better way.

## The eval-first workflow

1. **Build a golden set** of 50-100 real questions with verified answers.
2. **Score current system** with a simple metric (exact match for short answers, LLM-as-judge for long).
3. **Make one change** at a time. Re-run the eval.
4. **Compare deltas**, not vibes.

## What to measure

- Retrieval recall@k (does the right chunk make the top 5?)
- Faithfulness (does the answer stick to the retrieved context?)
- Latency p95 (slow RAG is dead RAG)
- Cost per query (chunk size × embedding model = real money)

## Common failure modes

- **Lost in the middle**: LLMs ignore chunks in the middle of long contexts. Re-rank.
- **Stale chunks**: Vector store out of sync with source. Schedule rebuilds.
- **Citation hallucination**: Models invent source paths. Force structured output.

The boring infrastructure work is the actual moat.
`,
    publishedAt: "2026-03-28",
    readingTime: 6,
    featuredImage: null,
    categories: [{ id: "cat-ai", name: "AI", slug: "ai" }],
    tags: [
      { id: "tag-rag", name: "RAG", slug: "rag" },
      { id: "tag-evals", name: "Evals", slug: "evals" },
    ],
  },
  {
    id: "post-3",
    slug: "nextjs-15-react-19-real-world",
    title: "Next.js 16 + React 19: A Real-World Migration Story",
    excerpt:
      "Migrating a production app to React Server Components and the new compiler. What broke, what got faster.",
    content: `# Next.js 16 + React 19: A Real-World Migration Story

We migrated a 40-route Next.js app to the latest stack over 4 weekends. Here's the honest postmortem.

## Wins

- Bundle size dropped 38% (compiler + RSC tree-shaking)
- LCP improved from 2.4s to 1.1s on the homepage
- Server Actions eliminated an entire class of API boilerplate

## Pains

- "use client" boundaries are now a performance decision, not a convenience
- Streaming requires rethinking error boundaries
- The metadata API is great but requires planning routes upfront

## Lessons

- Start with leaf components, work up
- Don't fight the framework — RSC is the new default
- \`dynamic = "force-dynamic"\` is your friend for protected routes

Worth it? Absolutely. Would I do it again? Yes, but in smaller chunks.
`,
    publishedAt: "2026-03-14",
    readingTime: 8,
    featuredImage: null,
    categories: [{ id: "cat-web", name: "Web", slug: "web" }],
    tags: [
      { id: "tag-nextjs", name: "Next.js", slug: "nextjs" },
      { id: "tag-react", name: "React", slug: "react" },
    ],
  },
  {
    id: "post-4",
    slug: "ml-platform-pitfalls-2026",
    title: "ML Platform Pitfalls: What I'd Build Differently in 2026",
    excerpt:
      "Three years of running ML platforms at scale. Five decisions I'd reverse if I started over.",
    content: `# ML Platform Pitfalls: What I'd Build Differently in 2026

## 1. Skip the in-house feature store

By the time you've built a feature store that matches Feast or Tecton, you've spent 6 months. Buy first, build when you have 5+ teams.

## 2. GPU autoscaling is overrated

Most training jobs are CPU-bound (data loading, preprocessing). Profile first. The bottleneck is almost never where you think.

## 3. Pick boring orchestration

Airflow, Prefect, Dagster. The novelty of Argo Workflows or Kubeflow Pipelines wears off after the third on-call incident.

## 4. Experiment tracking is not optional

Even for a one-person team. MLflow, Weights & Biases, or just a spreadsheet. You'll thank yourself in 6 months.

## 5. Don't build a model registry

If you're not serving >50 models, a Git repo with versioned config is fine. The complexity tax of a registry isn't worth it.
`,
    publishedAt: "2026-02-20",
    readingTime: 5,
    featuredImage: null,
    categories: [{ id: "cat-ml", name: "ML", slug: "ml" }],
    tags: [
      { id: "tag-mlops", name: "MLOps", slug: "mlops" },
      { id: "tag-platform", name: "Platform", slug: "platform" },
    ],
  },
  {
    id: "post-5",
    slug: "typescript-strict-mode-roi",
    title: "TypeScript Strict Mode: The ROI of Catching Nothing",
    excerpt:
      "A year with strict mode enabled on a large codebase. The findings weren't where I expected.",
    content: `# TypeScript Strict Mode: The ROI of Catching Nothing

After 12 months of strict mode on a 200k-line codebase, here's the data.

## What strict mode actually catches

- 38% of bugs caught: \`strictNullChecks\` — by far the highest ROI
- 27%: \`noImplicitAny\`
- 19%: \`strictFunctionTypes\`
- 11%: \`strictBindCallApply\`
- 5%: other

## What it doesn't catch

- Logic errors
- Async race conditions
- Domain modeling mistakes
- Wrong types that happen to satisfy the signature

## The real value

It's not the errors you catch. It's the ones you don't write because the type forced you to think about the shape of the data first.

\`\`\`ts
function getUser(id: string): User | null { ... }
\`\`\`

That null in the return type is worth a thousand runtime checks.
`,
    publishedAt: "2026-02-05",
    readingTime: 6,
    featuredImage: null,
    categories: [{ id: "cat-web", name: "Web", slug: "web" }],
    tags: [
      { id: "tag-typescript", name: "TypeScript", slug: "typescript" },
    ],
  },
  {
    id: "post-6",
    slug: "open-source-llm-strategy",
    title: "Open-Source LLMs: A Strategy That Actually Works",
    excerpt:
      "After running DeepSeek, Qwen, and Llama in production for a year, here's the play.",
    content: `# Open-Source LLMs: A Strategy That Actually Works

## The case for OSS

- Cost: 60-80% lower per token at scale
- Latency: No API round-trip
- Privacy: Data never leaves your infra
- Customization: Fine-tuning is finally accessible

## The case against

- Quality gap on reasoning: still 6-12 months behind
- Operational burden: you own the infra
- Eval burden: model updates require re-evaluation

## What I'd build

- A thin inference gateway that routes between OSS and proprietary based on task
- Eval pipeline that tracks quality, cost, and latency per task
- A "model upgrade runbook" that automates the safety checks

The hybrid approach wins. Don't be a zealot.
`,
    publishedAt: "2026-01-22",
    readingTime: 7,
    featuredImage: null,
    categories: [{ id: "cat-ai", name: "AI", slug: "ai" }],
    tags: [
      { id: "tag-llm", name: "LLM", slug: "llm" },
      { id: "tag-oss", name: "Open Source", slug: "open-source" },
    ],
  },
] as const;

type StaticPost = (typeof STATIC_POSTS)[number];

export type PostSummary = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readingTime: number;
  featuredImage: string | null;
  categories: { name: string; slug: string }[];
  tags: { name: string; slug: string }[];
};

export type PostFull = PostSummary & {
  content: string;
};

export function toPostSummary(post: StaticPost): PostSummary {
  return {
    id: post.id,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    publishedAt: post.publishedAt,
    readingTime: post.readingTime,
    featuredImage: post.featuredImage,
    categories: post.categories.map((c) => ({ name: c.name, slug: c.slug })),
    tags: post.tags.map((t) => ({ name: t.name, slug: t.slug })),
  };
}

export function toPostFull(post: StaticPost): PostFull {
  return { ...toPostSummary(post), content: post.content };
}
