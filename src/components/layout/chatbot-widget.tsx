"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain,
  X,
  Mic,
  MicOff,
  Paperclip,
  Send,
  StopCircle,
  Sparkles,
  AlertCircle,
  Maximize2,
  Minimize2,
  Image as ImageIcon,
  Languages,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { getIntro } from "@/lib/ai/chat";

type Role = "user" | "assistant";

type Message = {
  id: string;
  role: Role;
  content: string;
  attachment?: { name: string; size: number };
  streaming?: boolean;
};

const SUGGESTIONS_EN = [
  "What services do you offer?",
  "Get a quote",
  "Contact info",
  "Your projects",
];

const SUGGESTIONS_UR = [
  "خدمات کیا ہیں؟",
  "قیمت کا اندازہ",
  "شکایت درج کریں",
  "رابطہ",
];

function formatBytes(b: number): string {
  if (b < 1024) return `${b} B`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
  return `${(b / 1024 / 1024).toFixed(1)} MB`;
}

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

type SRConstructor = new () => SpeechRecognitionInstance;

function getSR(): SRConstructor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: SRConstructor; webkitSpeechRecognition?: SRConstructor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [lang, setLang] = useState<"en" | "ur">("en");
  const [messages, setMessages] = useState<Message[]>([
    { id: "welcome", role: "assistant", content: getIntro("en") },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [recording, setRecording] = useState(false);
  const [attachment, setAttachment] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [shouldRender, setShouldRender] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const path = window.location.pathname;
    const isAdmin = path.startsWith("/admin") || path.startsWith("/sign-in") || path.startsWith("/sign-up");
    setShouldRender(!isAdmin);
  }, []);

  useEffect(() => {
    if (open) {
      scrollRef.current?.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, open]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.abort();
      abortRef.current?.abort();
    };
  }, []);

  const toggleLang = useCallback(() => {
    setLang((prev) => {
      const next = prev === "en" ? "ur" : "en";
      setMessages([{ id: "welcome", role: "assistant", content: getIntro(next) }]);
      return next;
    });
    setInput("");
    setError(null);
  }, []);

  const send = useCallback(
    async (override?: string) => {
      const text = (override ?? input).trim();
      if (!text || busy) return;

      const userMsg: Message = {
        id: `u-${Date.now()}`,
        role: "user",
        content: text,
        attachment: attachment
          ? { name: attachment.name, size: attachment.size }
          : undefined,
      };
      const next = [...messages, userMsg];
      setMessages(next);
      setInput("");
      setAttachment(null);
      setBusy(true);
      setError(null);

      const assistantId = `a-${Date.now()}`;
      setMessages((m) => [
        ...m,
        { id: assistantId, role: "assistant", content: "", streaming: true },
      ]);

      try {
        abortRef.current = new AbortController();
        const res = await fetch("/api/chatbot", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: text,
            language: lang,
            history: next.map((m) => ({ role: m.role, content: m.content })),
          }),
          signal: abortRef.current.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: { reply?: string; error?: string } = await res.json();
        if (data.error || !data.reply) throw new Error(data.error ?? "No reply");
        setMessages((m) =>
          m.map((msg) =>
            msg.id === assistantId
              ? { ...msg, content: data.reply ?? "", streaming: false }
              : msg,
          ),
        );
      } catch (err) {
        if ((err as { name?: string })?.name === "AbortError") {
          setMessages((m) =>
            m.map((msg) =>
              msg.id === assistantId
                ? { ...msg, content: msg.content + (lang === "ur" ? " [منسوخ]" : " [Cancelled]"), streaming: false }
                : msg,
            ),
          );
        } else {
          setError(err instanceof Error ? err.message : "Unknown error");
          setMessages((m) =>
            m.map((msg) =>
              msg.id === assistantId
                ? {
                    ...msg,
                    content: lang === "ur" ? "معذرت، دوبارہ کوشش کریں۔" : "Sorry, please try again.",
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
    const SR = getSR();
    if (!SR) {
      setError(lang === "ur" ? "آواز کی سہولت دستیاب نہیں۔" : "Voice not available.");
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
        const t = e.results[i][0]?.transcript ?? "";
        if (e.results[i].isFinal ?? false) final += t;
        else interim += t;
      }
      if (interim) setInput(interim);
      if (final) {
        setInput("");
        rec.stop();
        setRecording(false);
        void send(final);
      }
    };
    rec.onerror = (e) => {
      setError(lang === "ur" ? `آواز: ${e.error}` : `Voice: ${e.error}`);
      setRecording(false);
    };
    rec.onend = () => setRecording(false);
    rec.start();
    recognitionRef.current = rec;
    setRecording(true);
  }, [recording, send, lang]);

  const onFile = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.size > 5 * 1024 * 1024) {
      setError(lang === "ur" ? "فائل 5MB سے کم ہو۔" : "File must be under 5MB.");
      return;
    }
    setAttachment(f);
    e.target.value = "";
  }, [lang]);

  if (!shouldRender) return null;

  const suggestions = lang === "ur" ? SUGGESTIONS_UR : SUGGESTIONS_EN;

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen(true)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.08, rotate: [0, -5, 5, 0] }}
        whileTap={{ scale: 0.92 }}
        aria-label="Open ExpertMind AI assistant"
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 text-white shadow-2xl shadow-blue-500/40 ring-1 ring-white/20"
      >
        <Brain className="h-6 w-6" />
        <span className="absolute -right-1 -top-1 flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-blue-400" />
        </span>
      </motion.button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={cn(
              "fixed z-50 flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl",
              expanded
                ? "inset-4 h-auto w-auto"
                : "bottom-6 right-6 h-[min(640px,80vh)] w-[min(380px,calc(100vw-3rem))]",
            )}
            role="dialog"
            aria-label="ExpertMind AI chat"
          >
            <header className="flex items-center justify-between border-b border-border bg-gradient-to-br from-slate-900 to-slate-950 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-lg shadow-blue-500/30"
                >
                  <Brain className="h-4 w-4 text-white" />
                </motion.span>
                <div className="leading-tight">
                  <p className="text-sm font-semibold text-foreground">
                    ExpertMind AI
                  </p>
                  <p className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                    {lang === "ur" ? "آن لائن" : "Online"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-0.5">
                <motion.button
                  type="button"
                  onClick={toggleLang}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className={cn(
                    "rounded-xl p-1.5 text-xs font-medium transition-colors",
                    lang === "ur"
                      ? "text-emerald-400 hover:bg-accent"
                      : "text-blue-400 hover:bg-accent",
                  )}
                  title={lang === "ur" ? "English" : "اردو"}
                >
                  <Languages className="h-3.5 w-3.5" />
                </motion.button>
                <Link
                  href="/expertmind"
                  className="rounded-xl p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground"
                  aria-label="Open full page"
                  title={lang === "ur" ? "مکمل صفحہ" : "Full page"}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => setExpanded((v) => !v)}
                  className="rounded-xl p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground"
                  aria-label={expanded ? "Collapse" : "Expand"}
                  title={expanded ? (lang === "ur" ? "چھوٹا کریں" : "Collapse") : (lang === "ur" ? "بڑا کریں" : "Expand")}
                >
                  {expanded ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-xl p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground"
                  aria-label="Close chat"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </header>

            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto px-3 py-4 scrollbar-thin"
            >
              <div className="flex flex-col gap-2.5">
                {messages.map((m) => (
                  <Bubble key={m.id} message={m} lang={lang} />
                ))}
              </div>
              {messages.length <= 1 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="mt-3 flex flex-wrap gap-1.5"
                >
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
                      className="rounded-full border border-border bg-muted/60 px-2.5 py-1 text-[11px] text-foreground hover:border-blue-500/50 hover:bg-accent disabled:opacity-50"
                    >
                      {s}
                    </motion.button>
                  ))}
                </motion.div>
              ) : null}
            </div>

            {error ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mx-3 mb-1 flex items-center gap-1.5 rounded-lg border border-red-900/40 bg-red-950/40 px-2 py-1 text-[10px] text-red-300"
              >
                <AlertCircle className="h-3 w-3" />
                <span className="flex-1 truncate">{error}</span>
                <button
                  type="button"
                  onClick={() => setError(null)}
                  className="rounded p-0.5 hover:bg-red-900/40"
                  aria-label="Dismiss"
                >
                  <X className="h-2.5 w-2.5" />
                </button>
              </motion.div>
            ) : null}

            <div className="border-t border-border bg-background/50 p-2.5">
              {attachment ? (
                <div className="mb-1.5 flex items-center gap-1.5 rounded-lg border border-border bg-muted/60 px-2 py-1 text-[10px] text-foreground">
                  <Paperclip className="h-3 w-3" />
                  <span className="flex-1 truncate">{attachment.name}</span>
                  <span className="text-muted-foreground">{formatBytes(attachment.size)}</span>
                  <button
                    type="button"
                    onClick={() => setAttachment(null)}
                    className="rounded p-0.5 hover:bg-slate-700"
                    aria-label="Remove"
                  >
                    <X className="h-2.5 w-2.5" />
                  </button>
                </div>
              ) : null}
              <div className="flex items-end gap-1.5 rounded-2xl border border-border bg-muted px-2 py-1.5">
                <input
                  ref={fileRef}
                  type="file"
                  hidden
                  accept="image/*,application/pdf,text/plain,.doc,.docx"
                  onChange={onFile}
                />
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  disabled={busy}
                  className="rounded-lg p-1.5 text-muted-foreground hover:bg-slate-700 hover:text-foreground disabled:opacity-50"
                  aria-label="Attach file"
                  title={lang === "ur" ? "فائل" : "File"}
                >
                  <Paperclip className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  disabled={busy}
                  className="rounded-lg p-1.5 text-muted-foreground hover:bg-slate-700 hover:text-foreground disabled:opacity-50"
                  aria-label="Attach image"
                  title={lang === "ur" ? "تصویر" : "Image"}
                >
                  <ImageIcon className="h-3.5 w-3.5" />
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
                  aria-label={recording ? "Stop" : "Voice"}
                  title={recording ? (lang === "ur" ? "بند" : "Stop") : (lang === "ur" ? "آواز" : "Voice")}
                >
                  {recording ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5" />}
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
                  placeholder={lang === "ur" ? "سوال لکھیں..." : "Type a message..."}
                  rows={1}
                  disabled={busy}
                  dir="auto"
                  className="flex-1 resize-none bg-transparent px-1.5 py-1 text-xs text-foreground placeholder-slate-500 outline-none disabled:opacity-50"
                />
                {busy ? (
                  <motion.button
                    type="button"
                    onClick={stopStream}
                    whileTap={{ scale: 0.9 }}
                    className="rounded-lg bg-red-500/20 p-1.5 text-red-400 hover:bg-red-500/30"
                    aria-label="Cancel"
                    title={lang === "ur" ? "منسوخ" : "Cancel"}
                  >
                    <StopCircle className="h-3.5 w-3.5" />
                  </motion.button>
                ) : (
                  <motion.button
                    type="button"
                    onClick={() => void send()}
                    disabled={!input.trim()}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 p-1.5 text-white shadow-md shadow-blue-500/30 hover:opacity-90 disabled:opacity-40"
                    aria-label="Send"
                    title={lang === "ur" ? "بھیجیں" : "Send"}
                  >
                    <Send className="h-3.5 w-3.5" />
                  </motion.button>
                )}
              </div>
              <p className="mt-1 text-center text-[9px] text-muted-foreground">
                {lang === "ur" ? "جوابات اردو میں" : "Responses in English"}
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

function Bubble({ message, lang }: { message: Message; lang: "en" | "ur" }) {
  const isUser = message.role === "user";
  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className={cn("flex", isUser ? "justify-end" : "justify-start")}
    >
      <div
        className={cn(
          "max-w-[88%] whitespace-pre-wrap break-words rounded-2xl px-3 py-1.5 text-xs leading-relaxed",
          isUser
            ? "bg-gradient-to-br from-blue-500 to-blue-700 text-white"
            : "border border-border bg-muted/70 text-foreground",
          lang === "ur" && !isUser && "chat-urdu",
        )}
        dir="auto"
      >
        {message.attachment ? (
          <p className="mb-1 flex items-center gap-1 border-b border-white/10 pb-1 text-[9px] opacity-80">
            <Paperclip className="h-2.5 w-2.5" />
            {message.attachment.name}
          </p>
        ) : null}
        {message.content}
        {message.streaming ? (
          <span className="ml-0.5 inline-block h-2.5 w-0.5 animate-pulse bg-current align-middle opacity-70" />
        ) : null}
      </div>
    </motion.div>
  );
}
