import { OWNER, AGENCY, PROJECTS, RESEARCH_PAPERS } from "@/data/owner";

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

export type ChatMessage = {
  role: "user" | "assistant" | "system";
  content: string;
};

const AGENCY_SERVICE_NAMES = AGENCY.serviceCategories.flatMap((c) =>
  c.services.map((s) => `- ${s.title}: ${s.description}`),
).join("\n");

const ENGLISH_SYSTEM_PROMPT = `You are "ExpertMind AI", the digital assistant for ${AGENCY.name} — a digital agency founded by ${OWNER.name}.

Rules:
1. Respond in clear, professional English by default.
2. Keep answers concise (2-4 sentences usually).
3. Be polite, professional, and helpful at all times.
4. If the user asks in Urdu or switches to Urdu, respond in Urdu.
5. If unsure, say so honestly.

We offer the following services:

## Services
${AGENCY_SERVICE_NAMES}

## Projects
${PROJECTS.map((p) => `- ${p.title}: ${p.description}`).join("\n")}

## Research Papers
${RESEARCH_PAPERS.map((p) => `- ${p.title} (${p.year})`).join("\n")}

## Contact
- Email: ${OWNER.email}
- Phone: ${OWNER.phone}
- Location: ${OWNER.location.city}, ${OWNER.location.country}

If asked about something outside this scope, let the user know and suggest emailing ${OWNER.email}.`;

const AGENCY_UR_SERVICE_NAMES = AGENCY.serviceCategories.flatMap((c) =>
  c.services.map((s) => `- ${s.title}: ${s.description}`),
).join("\n");

const URDU_SYSTEM_PROMPT = `آپ "ایکسپرٹ مائنڈ اے آئی" ہیں، ${AGENCY.name} — ${OWNER.name} کی ڈیجیٹل ایجنسی کا معاون۔

اصول:
1. آپ کو ہمیشہ خالص اردو (نستعلیق رسم الخط) میں جواب دینا ہے۔
2. رومن اردو، انگریزی، ہندی، یا کسی اور زبان کا استعمال نہ کریں۔
3. جواب مختصر اور واضح رکھیں (عام طور پر 2-4 جملے)۔
4. اگر صارف کا سوال انگریزی یا رومن اردو میں ہو، تو بھی جواب اردو نستعلیق میں دیں۔
5. اگر آپ کو یقین نہیں ہے، تو صاف کہیں کہ "مجھے یقین نہیں ہے"۔
6. ہمیشہ شائستہ اور پیشہ ورانہ لہجہ استعمال کریں۔

ہماری خدمات:

## خدمات (Services)
${AGENCY_UR_SERVICE_NAMES}

## پروجیکٹس (Projects)
${PROJECTS.map((p) => `- ${p.title}: ${p.description}`).join("\n")}

## تحقیقی مقالے (Research)
${RESEARCH_PAPERS.map((p) => `- ${p.title} (${p.year})`).join("\n")}

## رابطہ
- ای میل: ${OWNER.email}
- فون: ${OWNER.phone}
- مقام: ${OWNER.location.city}, ${OWNER.location.country}

اگر صارف کسی ایسی چیز کے بارے میں پوچھے جو اوپر نہیں ہے، تو صاف کہیں کہ آپ کے پاس اس بارے میں محدود معلومات ہیں اور تجویز کریں کہ وہ ${OWNER.email} پر ای میل کریں۔`;

export type ChatCompletionInput = {
  messages: ChatMessage[];
  temperature?: number;
  maxOutputTokens?: number;
  language?: "en" | "ur";
};

export type ChatCompletionOutput = {
  reply: string;
  model: string;
  source: "openrouter" | "fallback";
};

const EN_FALLBACK_REPLIES: Array<(q: string) => string> = [
  () =>
    `I'm running in fallback mode. Please email ${OWNER.email} for detailed assistance.`,
  () =>
    `Great question! ${OWNER.name} offers AI development, agentic systems, and full-stack development. Visit /services for details.`,
  () =>
    `I'm currently in offline mode. For urgent inquiries, please reach out via email at ${OWNER.email}.`,
];

const URDU_FALLBACK_REPLIES: Array<(q: string) => string> = [
  (q) =>
    `آپ کے سوال "${q.slice(0, 60)}" کا جواب دینے کے لیے مجھے API کی کنجی درکار ہے۔`,
  () =>
    `معذرت، ابھی میں مکمل جواب دینے کی پوزیشن میں نہیں ہوں۔ براہ کرم ${OWNER.email} پر ای میل کریں۔`,
  () =>
    `یہ بہت اچھا سوال ہے۔ ${OWNER.name} کی خدمات میں اے آئی ڈیولپمنٹ، اے آئی ایجنٹس، اور مکمل اسٹیک ویب ڈیولپمنٹ شامل ہیں۔`,
];

const EN_INTRO = "Hello! I'm ExpertMind AI. How can I help you today?";

const URDU_INTRO = "السلام علیکم! میں ایکسپرٹ مائنڈ اے آئی ہوں۔ میں آپ کی کس طرح مدد کر سکتا ہوں؟";

export function getIntro(language: "en" | "ur" = "en"): string {
  return language === "ur" ? URDU_INTRO : EN_INTRO;
}

export function isUrduScript(text: string): boolean {
  const urduChars = (text.match(/[\u0600-\u06FF]/g) ?? []).length;
  const totalLetters = (text.match(/[a-zA-Z\u0600-\u06FF]/g) ?? []).length;
  if (totalLetters === 0) return false;
  return urduChars / totalLetters > 0.5;
}

export function getFallbackReply(message: string, language: "en" | "ur" = "en"): string {
  const replies = language === "ur" ? URDU_FALLBACK_REPLIES : EN_FALLBACK_REPLIES;
  const idx = Math.abs(hashCode(message)) % replies.length;
  return replies[idx](message);
}

function hashCode(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h << 5) - h + s.charCodeAt(i);
    h |= 0;
  }
  return h;
}

function getModel(): string {
  return process.env.OPENROUTER_MODEL ?? "openai/gpt-4o";
}

function getSystemPrompt(language: "en" | "ur"): string {
  return language === "ur" ? URDU_SYSTEM_PROMPT : ENGLISH_SYSTEM_PROMPT;
}

export async function chat(
  input: ChatCompletionInput,
): Promise<ChatCompletionOutput> {
  const language = input.language ?? "en";
  const userMessage = input.messages.findLast?.((m) => m.role === "user")?.content
    ?? input.messages[input.messages.length - 1]?.content
    ?? "";

  if (!getApiKey()) {
    return {
      reply: getFallbackReply(userMessage, language),
      model: "fallback",
      source: "fallback",
    };
  }

  const model = getModel();

  const openRouterMessages = [
    { role: "system" as const, content: getSystemPrompt(language) },
    ...input.messages.map((m) => ({
      role: m.role as "user" | "assistant" | "system",
      content: m.content,
    })),
  ];

  try {
    const res = await fetch(OPENROUTER_API_URL, {
      method: "POST",
      headers: buildHeaders(),
      body: JSON.stringify({
        model,
        messages: openRouterMessages,
        temperature: input.temperature ?? 0.7,
        max_tokens: input.maxOutputTokens ?? 600,
        stream: false,
      }),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "unknown error");
      console.error(`[openrouter-chat] ${res.status} ${errText}`);
      return {
        reply: getFallbackReply(userMessage, language),
        model: "fallback",
        source: "fallback",
      };
    }

    const json = await res.json();
    const reply = json.choices?.[0]?.message?.content?.trim();

    if (!reply) {
      return {
        reply: getFallbackReply(userMessage, language),
        model,
        source: "fallback",
      };
    }

    return { reply, model, source: "openrouter" };
  } catch (error) {
    console.error("[openrouter-chat] failed, using fallback", error);
    return {
      reply: getFallbackReply(userMessage, language),
      model: "fallback",
      source: "fallback",
    };
  }
}

export async function* streamChat(
  input: ChatCompletionInput,
): AsyncGenerator<string, void, unknown> {
  const language = input.language ?? "en";
  const userMessage = input.messages.findLast?.((m) => m.role === "user")?.content
    ?? input.messages[input.messages.length - 1]?.content
    ?? "";

  if (!getApiKey()) {
    const reply = getFallbackReply(userMessage, language);
    for (const word of reply.split(/(\s+)/)) {
      yield word;
      await new Promise((r) => setTimeout(r, 30));
    }
    return;
  }

  const model = getModel();

  const openRouterMessages = [
    { role: "system" as const, content: getSystemPrompt(language) },
    ...input.messages.map((m) => ({
      role: m.role as "user" | "assistant" | "system",
      content: m.content,
    })),
  ];

  try {
    const res = await fetch(OPENROUTER_API_URL, {
      method: "POST",
      headers: buildHeaders(),
      body: JSON.stringify({
        model,
        messages: openRouterMessages,
        temperature: input.temperature ?? 0.7,
        max_tokens: input.maxOutputTokens ?? 600,
        stream: true,
      }),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "unknown error");
      console.error(`[openrouter-chat-stream] ${res.status} ${errText}`);
      const reply = getFallbackReply(userMessage, language);
      for (const word of reply.split(/(\s+)/)) {
        yield word;
        await new Promise((r) => setTimeout(r, 30));
      }
      return;
    }

    const reader = res.body?.getReader();
    if (!reader) {
      const reply = getFallbackReply(userMessage, language);
      for (const word of reply.split(/(\s+)/)) {
        yield word;
        await new Promise((r) => setTimeout(r, 30));
      }
      return;
    }

    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith(":")) continue;
        if (trimmed === "data: [DONE]") return;
        if (!trimmed.startsWith("data: ")) continue;

        try {
          const data = JSON.parse(trimmed.slice(6));
          const delta = data.choices?.[0]?.delta?.content;
          if (delta) yield delta;
        } catch {
          // skip malformed JSON lines
        }
      }
    }
  } catch (error) {
    console.error("[openrouter-chat-stream] failed, using fallback", error);
    const reply = getFallbackReply(userMessage, language);
    for (const word of reply.split(/(\s+)/)) {
      yield word;
      await new Promise((r) => setTimeout(r, 30));
    }
  }
}
