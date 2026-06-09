import { NextRequest } from "next/server";
import { z } from "zod";
import { runAgent, streamAgent } from "@/lib/ai/agent";
import type { ChatMessage } from "@/lib/ai/chat";

const chatSchema = z.object({
  message: z.string().min(1).max(2000),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant", "system"]),
        content: z.string().max(4000),
      }),
    )
    .max(20)
    .optional(),
  stream: z.boolean().optional(),
  language: z.enum(["en", "ur"]).optional().default("en"),
});

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json(
      { error: "Invalid JSON body" },
      { status: 400 },
    );
  }

  const parsed = chatSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { error: "Invalid input", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const { message, history = [], stream = false, language = "en" } = parsed.data;

  if (stream) {
    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const ev of streamAgent(message, history as ChatMessage[], language)) {
            const payload = `event: ${ev.event}\ndata: ${JSON.stringify(ev.data)}\n\n`;
            controller.enqueue(encoder.encode(payload));
          }
        } catch (err) {
          controller.enqueue(
            encoder.encode(
              `event: error\ndata: ${JSON.stringify({
                message: err instanceof Error ? err.message : "stream failed",
              })}\n\n`,
            ),
          );
        } finally {
          controller.close();
        }
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive",
        "X-Accel-Buffering": "no",
      },
    });
  }

  try {
    const result = await runAgent(message, history as ChatMessage[], language);
    return Response.json({
      reply: result.reply,
      intent: result.intent,
      tool: result.tool,
      citations: result.citations ?? [],
      steps: result.steps,
    });
  } catch (err) {
    console.error("[api/chatbot] error", err);
    return Response.json(
      {
        error: "Chat failed",
        message: err instanceof Error ? err.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}

export async function GET() {
  return Response.json({
    name: "ExpertMind AI",
    status: "ready",
    languages: ["en", "ur"],
    endpoint: "POST { message, history?, stream?, language? }",
  });
}
