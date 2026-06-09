import { OWNER } from "@/data/owner";

const OPENROUTER_API_URL = "https://openrouter.ai/api/v1/chat/completions";

function getApiKey(): string | undefined {
  return process.env.OPENROUTER_API_KEY;
}

function buildHeaders() {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${getApiKey()}`,
    "HTTP-Referer": "https://expertmind.os",
    "X-Title": "ExpertMind OS",
  };
}

export function isConfigured(): boolean {
  return Boolean(getApiKey());
}

export type ProposalInput = {
  name: string;
  email: string;
  company?: string;
  serviceInterest?: string;
  requirements: string;
};

export type ProposalOutput = {
  proposal: string;
  summary: string;
  estimatedDuration: string;
  estimatedBudget: string;
  milestones: string[];
  generatedAt: string;
  source: "openrouter" | "fallback";
};

const FALLBACK_PROPOSAL_TEMPLATE = (input: ProposalInput): ProposalOutput => {
  const service = input.serviceInterest || "AI & software development";
  const summary = `Tailored ${service} engagement for ${input.company || input.name}, focused on delivering measurable outcomes within an iterative, milestone-driven process.`;

  return {
    proposal: [
      `# Project Proposal — ${input.company || input.name}`,
      "",
      `**Prepared for:** ${input.name} <${input.email}>`,
      `**Service:** ${service}`,
      `**Generated:** ${new Date().toISOString().split("T")[0]}`,
      "",
      "## Executive Summary",
      summary,
      "",
      "## Understanding",
      input.requirements,
      "",
      "## Proposed Approach",
      `1. Discovery & scoping (1 week) — clarify success criteria, constraints, and integration points.`,
      `2. Architecture & design (1 week) — produce a working blueprint covering data, services, and interfaces.`,
      `3. Iterative build (3–6 weeks) — weekly demos, instrumentation, and feedback loops.`,
      `4. Hardening & launch (1 week) — observability, performance, and rollout.`,
      `5. Handoff & enablement — runbooks, documentation, and on-call coverage.`,
      "",
      "## Deliverables",
      `- Production-ready codebase with CI/CD and tests.`,
      `- Architecture diagrams and decision records.`,
      `- Operational dashboard for visibility into the deployed system.`,
      `- Knowledge-transfer sessions for the in-house team.`,
      "",
      "## Investment",
      `Engagement-based pricing is finalized after the discovery call. Indicative range: $8,000 — $25,000 depending on scope.`,
      "",
      "## Next Steps",
      `Confirm a 30-minute discovery call so we can refine scope, timeline, and pricing.`,
    ].join("\n"),
    summary,
    estimatedDuration: "6–9 weeks",
    estimatedBudget: "$8,000 — $25,000",
    milestones: [
      "Discovery & scoping",
      "Architecture & design",
      "Iterative build",
      "Hardening & launch",
      "Handoff & enablement",
    ],
    generatedAt: new Date().toISOString(),
    source: "fallback",
  };
};

const PROPOSAL_SYSTEM_PROMPT = (input: ProposalInput) => `You are a senior solutions architect at ${OWNER.name}'s AI agency.
Your task: produce a polished, executive-ready project proposal in Markdown for the client below.

Constraints:
- Tone: confident, concise, and action-oriented.
- Length: 400–700 words.
- Structure: Executive Summary (2-3 sentences), Understanding (paraphrase their needs), Proposed Approach (5 numbered phases), Deliverables (bullet list), Investment (range only, no precise numbers unless obvious), Next Steps.
- Avoid hype words ("revolutionary", "cutting-edge", "world-class").
- Reference the client by name and company when provided.
- Be specific to their stated requirements; do not invent technical details that contradict the brief.
- Output ONLY the proposal Markdown — no preamble, no labels like "Here is the proposal:".

Client:
- Name: ${input.name}
- Email: ${input.email}
${input.company ? `- Company: ${input.company}` : ""}
${input.serviceInterest ? `- Service interest: ${input.serviceInterest}` : ""}

Requirements:
"""
${input.requirements}
"""`;

export async function generateProposal(input: ProposalInput): Promise<ProposalOutput> {
  if (!getApiKey()) {
    console.info("[openrouter] OPENROUTER_API_KEY not set, returning fallback proposal");
    return FALLBACK_PROPOSAL_TEMPLATE(input);
  }

  try {
    const res = await fetch(OPENROUTER_API_URL, {
      method: "POST",
      headers: buildHeaders(),
      body: JSON.stringify({
        model: process.env.OPENROUTER_MODEL ?? "openai/gpt-4o",
        messages: [
          { role: "system", content: PROPOSAL_SYSTEM_PROMPT(input) },
          { role: "user", content: "Generate the proposal based on the above requirements." },
        ],
        temperature: 0.7,
        max_tokens: 1500,
        stream: false,
      }),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "unknown error");
      console.error(`[openrouter-proposal] ${res.status} ${errText}`);
      return FALLBACK_PROPOSAL_TEMPLATE(input);
    }

    const json = await res.json();
    const proposal = json.choices?.[0]?.message?.content?.trim();

    if (!proposal) {
      return FALLBACK_PROPOSAL_TEMPLATE(input);
    }

    return {
      proposal,
      summary: extractSection(proposal, "Executive Summary") ?? "AI-generated proposal",
      estimatedDuration: extractSection(proposal, "Timeline") ?? "6–9 weeks",
      estimatedBudget: extractSection(proposal, "Investment") ?? "Engagement-based",
      milestones: extractListItems(proposal, "Proposed Approach"),
      generatedAt: new Date().toISOString(),
      source: "openrouter",
    };
  } catch (error) {
    console.error("[openrouter] Proposal generation failed, using fallback", error);
    return FALLBACK_PROPOSAL_TEMPLATE(input);
  }
}

function extractSection(markdown: string, heading: string): string | null {
  const regex = new RegExp(`##\\s*${heading}[^\\n]*\\n+([^#]+)`, "i");
  const match = regex.exec(markdown);
  if (!match) return null;
  return match[1].trim().split("\n")[0]?.trim() ?? null;
}

function extractListItems(markdown: string, heading: string): string[] {
  const regex = new RegExp(`##\\s*${heading}[^\\n]*\\n+([^#]+)`, "i");
  const match = regex.exec(markdown);
  if (!match) return [];
  return match[1]
    .split("\n")
    .map((line) => line.replace(/^[\s\-\*\d\.]+/, "").trim())
    .filter((line) => line.length > 0 && !line.startsWith("#"))
    .slice(0, 6);
}
