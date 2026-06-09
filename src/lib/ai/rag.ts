import { SERVICES, PROJECTS, RESEARCH_PAPERS, OWNER, STATS } from "@/data/owner";

export type KnowledgeDoc = {
  id: string;
  title: string;
  content: string;
  source: "service" | "project" | "research" | "owner" | "stats";
  score?: number;
};

const KNOWLEDGE_BASE: KnowledgeDoc[] = [
  {
    id: "owner-bio",
    title: `${OWNER.name} کا تعارف`,
    content: `${OWNER.name} ایک ${OWNER.title} ہیں۔ ایجنٹک سسٹمز، جنریٹو اے آئی، اور ایم ایل / ڈی ایل ریسرچ میں گہری مہارت کے حامل ایک AI فل اسٹیک آرکیٹیکٹ ہوں۔ میں پروڈکشن گریڈ ذہین نظام ڈیزائن اور شپ کرتا ہوں۔`,
    source: "owner",
  },
  {
    id: "owner-contact",
    title: "رابطہ کی معلومات",
    content: `ای میل: ${OWNER.email}\nفون: ${OWNER.phone}\nمقام: ${OWNER.location.city}, ${OWNER.location.country}\nGitHub: ${OWNER.social.github}\nLinkedIn: ${OWNER.social.linkedin}`,
    source: "owner",
  },
  {
    id: "stats",
    title: "اعداد و شمار",
    content: `${STATS.yearsOfExperience} سال تجربہ، ${STATS.projectsShipped} پروجیکٹس مکمل، ${STATS.papersPublished} تحقیقی مقالے شائع، ${STATS.clientsServed} کلائنٹس کی خدمت۔`,
    source: "stats",
  },
  ...SERVICES.map<KnowledgeDoc>((s) => ({
    id: `service-${s.id}`,
    title: `خدمت: ${s.title}`,
    content: `${s.description}\n\nخصوصیات: ${s.features.join("، ")}`,
    source: "service",
  })),
  ...PROJECTS.map<KnowledgeDoc>((p) => ({
    id: `project-${p.id}`,
    title: `پروجیکٹ: ${p.title}`,
    content: `${p.description}\n\nٹیکنالوجیز: ${p.technologies.join("، ")}`,
    source: "project",
  })),
  ...RESEARCH_PAPERS.map<KnowledgeDoc>((p) => ({
    id: `research-${p.id}`,
    title: `تحقیق: ${p.title}`,
    content: `${p.abstract}\n\nسال: ${p.year} | جرنل: ${p.journal ?? "نامعلوم"}`,
    source: "research",
  })),
];

const STOP_WORDS = new Set([
  "کیا",
  "کیسے",
  "کیوں",
  "کون",
  "کہاں",
  "کب",
  "ہے",
  "ہیں",
  "کر",
  "کرنا",
  "کیا",
  "مجھے",
  "آپ",
  "میں",
  "ہم",
  "the",
  "a",
  "an",
  "is",
  "are",
  "what",
  "how",
  "why",
  "who",
  "where",
  "when",
  "do",
  "does",
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));
}

function scoreDoc(query: string, doc: KnowledgeDoc): number {
  const queryTokens = tokenize(query);
  const docTokens = tokenize(`${doc.title} ${doc.content}`);
  if (queryTokens.length === 0 || docTokens.length === 0) return 0;

  const docFreq = new Map<string, number>();
  for (const t of docTokens) {
    docFreq.set(t, (docFreq.get(t) ?? 0) + 1);
  }

  let score = 0;
  for (const qt of queryTokens) {
    const freq = docFreq.get(qt) ?? 0;
    if (freq > 0) {
      score += 1 + Math.log(1 + freq);
    }
  }

  for (const qt of queryTokens) {
    if (doc.title.toLowerCase().includes(qt)) {
      score += 2;
    }
  }

  return score / (1 + Math.log(1 + docTokens.length));
}

export async function retrieveKnowledge(
  query: string,
  limit = 3,
): Promise<KnowledgeDoc[]> {
  const scored = KNOWLEDGE_BASE.map((doc) => ({
    ...doc,
    score: scoreDoc(query, doc),
  }))
    .filter((d) => (d.score ?? 0) > 0.2)
    .sort((a, b) => (b.score ?? 0) - (a.score ?? 0))
    .slice(0, limit);

  return scored;
}

export function getKnowledgeBaseSize(): number {
  return KNOWLEDGE_BASE.length;
}

export type EmbeddingProvider = "pgvector" | "static";

export function getEmbeddingProvider(): EmbeddingProvider {
  return process.env.DATABASE_URL?.includes("postgres")
    ? "pgvector"
    : "static";
}
