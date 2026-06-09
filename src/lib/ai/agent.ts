import { retrieveKnowledge } from "./rag";
import { chat, type ChatMessage } from "./chat";

export type AgentState = {
  messages: ChatMessage[];
  intent: AgentIntent;
  tool?: ToolName;
  context?: string;
  citations?: string[];
  userMessage: string;
  reply?: string;
  steps: AgentStep[];
  error?: string;
  shouldEscalate?: boolean;
};

export type AgentIntent =
  | "services_inquiry"
  | "research_question"
  | "project_question"
  | "contact_request"
  | "complaint"
  | "general"
  | "unknown";

export type ToolName =
  | "rag_search"
  | "list_services"
  | "list_projects"
  | "list_research"
  | "contact_lookup"
  | "fallback_chat";

export type AgentStep = {
  step: string;
  detail: string;
  timestamp: string;
};

const URDU_INTENT_KEYWORDS: Array<[AgentIntent, RegExp]> = [
  ["services_inquiry", /(خدمت|خدمات|سروس|سروسز|بنانا|تیار|ڈیولپ)/i],
  ["research_question", /(تحقیق|مقالہ|ریسرچ|پیپر|پبلیکیشن)/i],
  ["project_question", /(پروجیکٹ|پراجیکٹ|کام|نمونہ|پورٹفولیو)/i],
  ["contact_request", /(رابطہ|ای میل|فون|پتہ|کہاں)/i],
  ["complaint", /(شکایت|مسئلہ|خراب|غلط|پریشان)/i],
];

const EN_INTENT_KEYWORDS: Array<[AgentIntent, RegExp]> = [
  ["services_inquiry", /(service|build|develop|create|make)/i],
  ["research_question", /(research|paper|publication|study)/i],
  ["project_question", /(project|portfolio|work|sample)/i],
  ["contact_request", /(contact|email|phone|address|reach)/i],
  ["complaint", /(complaint|issue|problem|wrong|broken)/i],
];

function detectIntent(message: string): AgentIntent {
  for (const [intent, regex] of URDU_INTENT_KEYWORDS) {
    if (regex.test(message)) return intent;
  }
  for (const [intent, regex] of EN_INTENT_KEYWORDS) {
    if (regex.test(message)) return intent;
  }
  return "general";
}

function selectTool(intent: AgentIntent): ToolName {
  switch (intent) {
    case "services_inquiry":
      return "list_services";
    case "research_question":
      return "rag_search";
    case "project_question":
      return "list_projects";
    case "contact_request":
      return "contact_lookup";
    case "complaint":
      return "fallback_chat";
    case "general":
    default:
      return "rag_search";
  }
}

async function runTool(
  name: ToolName,
  query: string,
  language: "en" | "ur",
): Promise<{ context: string; citations?: string[] }> {
  switch (name) {
    case "rag_search": {
      const docs = await retrieveKnowledge(query, 3);
      if (docs.length === 0) {
        return { context: "" };
      }
      return {
        context: docs
          .map((d) => `[${d.title}]\n${d.content}`)
          .join("\n\n---\n\n"),
        citations: docs.map((d) => d.title),
      };
    }
    case "list_services": {
      const { SERVICES } = await import("@/data/owner");
      const sep = language === "ur" ? "\nخصوصیات: " : "\nFeatures: ";
      return {
        context: SERVICES.map(
          (s) => `${s.title}: ${s.description}${sep}${s.features.join(", ")}`,
        ).join("\n\n"),
        citations: SERVICES.map((s) => s.title),
      };
    }
    case "list_projects": {
      const { PROJECTS } = await import("@/data/owner");
      const techLabel = language === "ur" ? "\nٹیکنالوجیز: " : "\nTechnologies: ";
      return {
        context: PROJECTS.map(
          (p) => `${p.title}: ${p.description}${techLabel}${p.technologies.join(", ")}`,
        ).join("\n\n"),
        citations: PROJECTS.map((p) => p.title),
      };
    }
    case "list_research": {
      const { RESEARCH_PAPERS } = await import("@/data/owner");
      const unknown = language === "ur" ? "نامعلوم" : "Unknown";
      return {
        context: RESEARCH_PAPERS.map(
          (p) => `${p.title} (${p.year}) - ${p.journal ?? unknown}`,
        ).join("\n\n"),
        citations: RESEARCH_PAPERS.map((p) => p.title),
      };
    }
    case "contact_lookup": {
      const { OWNER } = await import("@/data/owner");
      const lines = language === "ur"
        ? [`ای میل: ${OWNER.email}`, `فون: ${OWNER.phone}`, `مقام: ${OWNER.location.city}, ${OWNER.location.country}`, `GitHub: ${OWNER.social.github}`, `LinkedIn: ${OWNER.social.linkedin}`]
        : [`Email: ${OWNER.email}`, `Phone: ${OWNER.phone}`, `Location: ${OWNER.location.city}, ${OWNER.location.country}`, `GitHub: ${OWNER.social.github}`, `LinkedIn: ${OWNER.social.linkedin}`];
      return { context: lines.join("\n") };
    }
    case "fallback_chat":
    default:
      return { context: "" };
  }
}

export async function runAgent(
  userMessage: string,
  history: ChatMessage[] = [],
  language: "en" | "ur" = "en",
): Promise<AgentState> {
  const state: AgentState = {
    messages: history,
    intent: "unknown",
    userMessage,
    steps: [
      {
        step: "input",
        detail: `User message: ${userMessage.slice(0, 80)}`,
        timestamp: new Date().toISOString(),
      },
    ],
  };

  state.intent = detectIntent(userMessage);
  state.steps.push({
    step: "intent_detection",
    detail: `Detected intent: ${state.intent}`,
    timestamp: new Date().toISOString(),
  });

  state.tool = selectTool(state.intent);
  state.steps.push({
    step: "tool_selection",
    detail: `Selected tool: ${state.tool}`,
    timestamp: new Date().toISOString(),
  });

  if (state.tool !== "fallback_chat") {
    try {
      const toolResult = await runTool(state.tool, userMessage, language);
      state.context = toolResult.context;
      state.citations = toolResult.citations;
      state.steps.push({
        step: "tool_execution",
        detail: `Tool returned ${toolResult.context.length} chars of context${
          toolResult.citations ? ` and ${toolResult.citations.length} citations` : ""
        }`,
        timestamp: new Date().toISOString(),
      });
    } catch (err) {
      state.error = err instanceof Error ? err.message : "Tool execution failed";
      state.steps.push({
        step: "tool_error",
        detail: state.error,
        timestamp: new Date().toISOString(),
      });
    }
  }

  const contextLabel = language === "ur"
    ? `مندرجہ ذیل متعلقہ معلومات استعمال کریں (لیکن نقل نہ کریں):\n\n${state.context}`
    : `Use the following relevant information (but do not copy verbatim):\n\n${state.context}`;

  const augmentedMessages: ChatMessage[] = [
    ...history,
    ...(state.context
      ? [
          {
            role: "system" as const,
            content: contextLabel,
          },
        ]
      : []),
    { role: "user" as const, content: userMessage },
  ];

  state.steps.push({
    step: "llm_call",
    detail: `Calling AI with ${language} mode` ,
    timestamp: new Date().toISOString(),
  });

  const result = await chat({ messages: augmentedMessages, language });
  state.reply = result.reply;
  state.messages = [
    ...state.messages,
    { role: "user" as const, content: userMessage },
    { role: "assistant" as const, content: result.reply },
  ];
  state.steps.push({
    step: "response",
    detail: `Reply generated via ${result.source} (${result.reply.length} chars)`,
    timestamp: new Date().toISOString(),
  });

  if (state.intent === "complaint") {
    state.shouldEscalate = true;
  }

  return state;
}

export async function* streamAgent(
  userMessage: string,
  history: ChatMessage[] = [],
  language: "en" | "ur" = "en",
): AsyncGenerator<{ event: string; data: unknown }, void, unknown> {
  yield { event: "intent", data: { intent: detectIntent(userMessage) } };

  const tool = selectTool(detectIntent(userMessage));
  yield { event: "tool", data: { tool } };

  let context = "";
  if (tool !== "fallback_chat") {
    const result = await runTool(tool, userMessage, language);
    context = result.context;
    yield { event: "context", data: { length: context.length } };
  }

  const { streamChat } = await import("./chat");

  const contextLabel = language === "ur"
    ? `مندرجہ ذیل متعلقہ معلومات استعمال کریں (لیکن نقل نہ کریں):\n\n${context}`
    : `Use the following relevant information (but do not copy verbatim):\n\n${context}`;

  const augmentedMessages: ChatMessage[] = [
    ...history,
    ...(context
      ? [
          {
            role: "system" as const,
            content: contextLabel,
          },
        ]
      : []),
    { role: "user" as const, content: userMessage },
  ];

  let buffer = "";
  for await (const chunk of streamChat({ messages: augmentedMessages, language })) {
    buffer += chunk;
    yield { event: "token", data: chunk };
  }

  yield { event: "done", data: { totalLength: buffer.length } };
}
