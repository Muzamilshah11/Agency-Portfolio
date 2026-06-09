"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain,
  Send,
  Mic,
  MicOff,
  Image as ImageIcon,
  Paperclip,
  X,
  Sparkles,
  AlertCircle,
  StopCircle,
  Languages,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { getIntro } from "@/lib/ai/chat";

type Role = "user" | "assistant" | "system";

type Message = {
  id: string;
  role: Role;
  content: string;
  attachment?: { name: string; type: string; size: number };
  createdAt: string;
  streaming?: boolean;
};

type SpeechRecognitionInstance = {
  start: () => void;
  stop: () => void;
  abort: () => void;
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal?: boolean }>; resultIndex: number }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
};

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

const SUGGESTIONS_EN = [
  "What services do you offer?",
  "Tell me about your projects",
  "How can I contact you?",
  "What's your research about?",
  "Get a quote for my project",
];

const SUGGESTIONS_UR = [
  "ایکسپرٹ مائنڈ کی خدمات کیا ہیں؟",
  "ایک پروجیکٹ کی قیمت کیسے معلوم کریں؟",
  "شکایت کیسے درج کریں؟",
  "تحقیقی مقالے کہاں ملیں گے؟",
  "رابطہ کی معلومات دیں۔",
];

function getWelcome(lang: "en" | "ur"): Message {
  return {
    id: "welcome",
    role: "assistant",
    content: getIntro(lang),
    createdAt: new Date().toISOString(),
  };
}

function getSpeechRecognition(): SpeechRecognitionConstructor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

function formatBytes(b: number): string {
  if (b < 1024) return `${b} B`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
  return `${(b / 1024 / 1024).toFixed(1)} MB`;
}

export function ExpertMindChat() {
  const [lang, setLang] = useState<"en" | "ur">("en");
  const [messages, setMessages] = useState<Message[]>([getWelcome("en")]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [recording, setRecording] = useState(false);
  const [attachment, setAttachment] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pendingTool, setPendingTool] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const toggleLang = useCallback(() => {
    setLang((prev) => {
      const next = prev === "en" ? "ur" : "en";
      setMessages([getWelcome(next)]);
      return next;
    });
    setInput("");
    setError(null);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.abort();
      abortRef.current?.abort();
    };
  }, []);

  const send = useCallback(
    async (overrideText?: string) => {
      const text = (overrideText ?? input).trim();
      if (!text || busy) return;

      const userMessage: Message = {
        id: `u-${Date.now()}`,
        role: "user",
        content: text,
        attachment: attachment
          ? {
              name: attachment.name,
              type: attachment.type,
              size: attachment.size,
            }
          : undefined,
        createdAt: new Date().toISOString(),
      };

      const next = [...messages, userMessage];
      setMessages(next);
      setInput("");
      setAttachment(null);
      setBusy(true);
      setError(null);

      const assistantId = `a-${Date.now()}`;
      setMessages((m) => [
        ...m,
        {
          id: assistantId,
          role: "assistant",
          content: "",
          createdAt: new Date().toISOString(),
          streaming: true,
        },
      ]);

      try {
        abortRef.current = new AbortController();
        const res = await fetch("/api/chatbot", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: text,
            language: lang,
            history: next
              .filter((m) => m.role !== "system")
              .map((m) => ({ role: m.role, content: m.content })),
          }),
          signal: abortRef.current.signal,
        });

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }

        const data: {
          reply?: string;
          intent?: string;
          tool?: string;
          citations?: string[];
          error?: string;
        } = await res.json();

        if (data.error || !data.reply) {
          throw new Error(data.error ?? "No reply");
        }

        setMessages((m) =>
          m.map((msg) =>
            msg.id === assistantId
              ? {
                  ...msg,
                  content: data.reply ?? "",
                  streaming: false,
                }
              : msg,
          ),
        );
        setPendingTool(data.tool ?? null);
        setTimeout(() => setPendingTool(null), 4000);
      } catch (err) {
        if ((err as { name?: string })?.name === "AbortError") {
          setMessages((m) =>
            m.map((msg) =>
              msg.id === assistantId
                ? { ...msg, content: msg.content + (lang === "ur" ? "\n\n[منسوخ]" : "\n\n[Cancelled]"), streaming: false }
                : msg,
            ),
          );
        } else {
          const msg = err instanceof Error ? err.message : "Unknown error";
          setError(msg);
          setMessages((m) =>
            m.map((msg) =>
              msg.id === assistantId
                ? {
                    ...msg,
                    content: lang === "ur"
                      ? "معذرت، ابھی جواب دینے میں دشواری ہو رہی ہے۔ براہ کرم دوبارہ کوشش کریں۔"
                      : "Sorry, I'm having trouble responding. Please try again.",
                    streaming: false,
                  }
                : msg,
            ),
          );
        }
      } finally {
        setBusy(false);
        abortRef.current = null;
      }
    },
    [input, busy, messages, attachment, lang],
  );

  const stopStream = useCallback(() => {
    abortRef.current?.abort();
  }, []);

  const toggleRecording = useCallback(() => {
    if (recording) {
      recognitionRef.current?.stop();
      setRecording(false);
      return;
    }
    const SR = getSpeechRecognition();
    if (!SR) {
      setError(lang === "ur" ? "براؤزر آواز کی شناخت کی سہولت فراہم نہیں کرتا۔" : "Browser does not support speech recognition.");
      return;
    }
    const rec = new SR();
    rec.continuous = false;
    rec.interimResults = true;
    rec.lang = lang === "ur" ? "ur-PK" : "en-US";
    rec.onresult = (e) => {
      let final = "";
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const transcript = e.results[i][0]?.transcript ?? "";
        if (e.results[i].isFinal ?? false) {
          final += transcript;
        } else {
          interim += transcript;
        }
      }
      if (interim) setInput(interim);
      if (final) {
        setInput(final);
        rec.stop();
        setRecording(false);
        void send(final);
      }
    };
    rec.onerror = (e) => {
      setError(lang === "ur" ? `آواز کی خرابی: ${e.error}` : `Voice error: ${e.error}`);
      setRecording(false);
    };
    rec.onend = () => setRecording(false);
    rec.start();
    recognitionRef.current = rec;
    setRecording(true);
  }, [recording, send, lang]);

  const onFile = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError(lang === "ur" ? "فائل کا سائز 5MB سے کم ہونا چاہیے۔" : "File size must be under 5MB.");
      return;
    }
    setAttachment(file);
    e.target.value = "";
  }, [lang]);

  const suggestions = lang === "ur" ? SUGGESTIONS_UR : SUGGESTIONS_EN;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="flex h-[calc(100vh-12rem)] min-h-[520px] w-full flex-col overflow-hidden rounded-2xl border border-border bg-card/80 shadow-2xl backdrop-blur-xl"
    >
      <header className="flex items-center justify-between border-b border-border bg-gradient-to-br from-slate-900 to-slate-950 px-5 py-3.5">
        <div className="flex items-center gap-3">
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-lg shadow-blue-500/30"
          >
            <Brain className="h-5 w-5 text-white" />
          </motion.span>
          <div>
            <p className="text-sm font-semibold text-foreground">
              {lang === "ur" ? "ایکسپرٹ مائنڈ اے آئی" : "ExpertMind AI"}
            </p>
            <p className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              {lang === "ur" ? "آن لائن" : "Online"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <motion.button
            type="button"
            onClick={toggleLang}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={cn(
              "flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-all",
              lang === "ur"
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                : "border-blue-500/40 bg-blue-500/10 text-blue-300",
            )}
            title={lang === "ur" ? "Switch to English" : "Urdu میں جائیں"}
          >
            <Languages className="h-3 w-3" />
            {lang === "ur" ? "UR" : "EN"}
          </motion.button>
          <span className="text-[10px] text-muted-foreground">
            <Sparkles className="h-3 w-3" />
          </span>
        </div>
      </header>

      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 py-6 scrollbar-thin"
        aria-live="polite"
      >
        <div className="mx-auto flex max-w-3xl flex-col gap-4">
          <AnimatePresence mode="popLayout">
            {messages.map((m) => (
              <MessageBubble key={m.id} message={m} lang={lang} />
            ))}
          </AnimatePresence>
          {busy && pendingTool ? (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center text-[10px] text-muted-foreground"
            >
              <span className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2 py-0.5">
                <span className="h-1 w-1 animate-pulse rounded-full bg-blue-400" />
                {lang === "ur" ? `ٹول استعمال ہو رہا ہے: ${pendingTool}` : `Using tool: ${pendingTool}`}
              </span>
            </motion.p>
          ) : null}
        </div>
      </div>

      {messages.length <= 1 ? (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="border-t border-border/50 bg-background/30 px-4 py-3"
        >
          <div className="mx-auto flex max-w-3xl flex-wrap gap-2">
            {suggestions.map((s, i) => (
              <motion.button
                key={s}
                type="button"
                onClick={() => void send(s)}
                disabled={busy}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.05 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="rounded-full border border-border bg-muted/60 px-3 py-1.5 text-xs text-foreground transition-colors hover:border-blue-500/50 hover:bg-accent disabled:opacity-50"
              >
                {s}
              </motion.button>
            ))}
          </div>
        </motion.div>
      ) : null}

      {error ? (
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-4 mt-1 flex items-center gap-2 rounded-lg border border-red-900/40 bg-red-950/40 px-3 py-2 text-xs text-red-300"
        >
          <AlertCircle className="h-3.5 w-3.5" />
          {error}
          <button
            type="button"
            onClick={() => setError(null)}
            className="ml-auto rounded p-0.5 hover:bg-red-900/40"
            aria-label="Dismiss error"
          >
            <X className="h-3 w-3" />
          </button>
        </motion.div>
      ) : null}

      <div className="border-t border-border bg-background/50 p-3">
        <div className="mx-auto max-w-3xl">
          {attachment ? (
            <div className="mb-2 flex items-center gap-2 rounded-lg border border-border bg-muted/60 px-3 py-1.5 text-xs text-foreground">
              <Paperclip className="h-3.5 w-3.5" />
              <span className="flex-1 truncate">{attachment.name}</span>
              <span className="text-muted-foreground">{formatBytes(attachment.size)}</span>
              <button
                type="button"
                onClick={() => setAttachment(null)}
                aria-label="Remove attachment"
                className="rounded p-0.5 hover:bg-slate-700"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ) : null}

          <div className="flex items-end gap-2 rounded-2xl border border-border bg-muted px-2 py-1.5">
            <input
              ref={fileInputRef}
              type="file"
              hidden
              accept="image/*,application/pdf,text/plain,.doc,.docx"
              onChange={onFile}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={busy}
              className="rounded-lg p-1.5 text-muted-foreground hover:bg-slate-700 hover:text-foreground disabled:opacity-50"
              aria-label="Attach file"
              title={lang === "ur" ? "فائل منسلک کریں" : "Attach file"}
            >
              <Paperclip className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={busy}
              className="rounded-lg p-1.5 text-muted-foreground hover:bg-slate-700 hover:text-foreground disabled:opacity-50"
              aria-label="Attach image"
              title={lang === "ur" ? "تصویر منسلک کریں" : "Attach image"}
            >
              <ImageIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={toggleRecording}
              disabled={busy}
              className={cn(
                "rounded-lg p-1.5 transition-colors disabled:opacity-50",
                recording
                  ? "bg-red-500/20 text-red-400"
                  : "text-muted-foreground hover:bg-slate-700 hover:text-foreground",
              )}
              aria-label={recording ? "Stop recording" : "Start voice input"}
              title={recording ? (lang === "ur" ? "ریکارڈنگ بند کریں" : "Stop recording") : (lang === "ur" ? "آواز سے لکھیں" : "Voice input")}
            >
              {recording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            </button>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  void send();
                }
              }}
              placeholder={lang === "ur" ? "اپنا سوال یہاں لکھیں... (Enter بھیجیں)" : "Type your question... (Enter to send)"}
              rows={1}
              disabled={busy}
              dir="auto"
              className="flex-1 resize-none bg-transparent px-2 py-1.5 text-sm text-foreground placeholder-slate-500 outline-none disabled:opacity-50"
            />
            {busy ? (
              <motion.button
                type="button"
                onClick={stopStream}
                whileTap={{ scale: 0.9 }}
                className="rounded-lg bg-red-500/20 p-2 text-red-400 hover:bg-red-500/30"
                aria-label="Cancel"
                title={lang === "ur" ? "منسوخ کریں" : "Cancel"}
              >
                <StopCircle className="h-4 w-4" />
              </motion.button>
            ) : (
              <motion.button
                type="button"
                onClick={() => void send()}
                disabled={!input.trim()}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 p-2 text-white shadow-lg shadow-blue-500/30 transition-opacity hover:opacity-90 disabled:opacity-40"
                aria-label="Send message"
                title={lang === "ur" ? "بھیجیں" : "Send"}
              >
                <Send className="h-4 w-4" />
              </motion.button>
            )}
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-2 text-center text-[10px] text-muted-foreground"
          >
            {lang === "ur"
              ? "ایکسپرٹ مائنڈ کے جوابات اردو میں ہوں گے۔"
              : "Powered by OpenRouter AI. Responses in English by default."}
          </motion.p>
        </div>
      </div>
    </motion.div>
  );
}

function MessageBubble({ message, lang }: { message: Message; lang: "en" | "ur" }) {
  const isUser = message.role === "user";
  const isUrdu = lang === "ur";
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className={cn(
        "flex w-full gap-2",
        isUser ? "justify-end" : "justify-start",
      )}
    >
      {!isUser ? (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
          className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 shadow-md shadow-blue-500/20"
        >
          <Brain className="h-3.5 w-3.5 text-white" />
        </motion.span>
      ) : null}
      <motion.div
        layout="position"
        className={cn(
          "max-w-[80%] whitespace-pre-wrap break-words rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
          isUser
            ? "bg-gradient-to-br from-blue-500 to-blue-700 text-white shadow-md shadow-blue-500/20"
            : "border border-border bg-muted/70 text-foreground",
          isUrdu && !isUser && "chat-urdu",
        )}
        dir="auto"
      >
        {message.attachment ? (
          <p className="mb-1.5 flex items-center gap-1.5 border-b border-white/10 pb-1.5 text-[11px] opacity-80">
            <Paperclip className="h-3 w-3" />
            {message.attachment.name}
          </p>
        ) : null}
        {message.content}
        {message.streaming ? (
          <span className="ml-1 inline-block h-3 w-1 animate-pulse bg-current align-middle opacity-70" />
        ) : null}
      </motion.div>
      {isUser ? (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-700 text-xs font-semibold text-foreground"
        >
          {isUrdu ? "آپ" : "You"}
        </motion.span>
      ) : null}
    </motion.div>
  );
}
