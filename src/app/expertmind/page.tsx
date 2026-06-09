import type { Metadata } from "next";
import { Brain, ShieldCheck, Sparkles, FileText, Mic, ImageIcon, BookOpen } from "lucide-react";
import { ExpertMindChat } from "@/components/chatbot/expertmind-chat";
import { isConfigured } from "@/lib/ai/chat";
import { getKnowledgeBaseSize } from "@/lib/ai/rag";

export const metadata: Metadata = {
  title: "ایکسپرٹ مائنڈ اے آئی | ExpertMind AI",
  description:
    "ایکسپرٹ مائنڈ کا اے آئی معاون — اردو، آواز، تصویر اور دستاویز کے ساتھ بات چیت کریں۔ Chat with ExpertMind AI in Urdu Nastaliq with voice, image, and document support.",
  openGraph: {
    title: "ExpertMind AI",
    description: "Urdu-first AI assistant for services, projects, research, and contact.",
  },
  alternates: { canonical: "/expertmind" },
};

const CAPABILITIES = [
  {
    icon: BookOpen,
    title: "علمی بنیاد",
    body: "ہر جواب خدمات، پروجیکٹس، تحقیق اور رابطے کے ڈیٹا سے ماخوذ ہے۔",
  },
  {
    icon: Mic,
    title: "آواز کی شناخت",
    body: "مائیک کے ذریعے اردو میں بولیں — خودکار متن میں بدل دیا جائے گا۔",
  },
  {
    icon: ImageIcon,
    title: "تصویر اور فائل",
    body: "تصاویر، پی ڈی ایف اور دستاویزات منسلک کر کے بھی پوچھ سکتے ہیں۔",
  },
];

export default function ExpertMindPage() {
  const aiReady = isConfigured();
  const kbSize = getKnowledgeBaseSize();

  return (
    <main className="relative min-h-[calc(100vh-4rem)] overflow-hidden bg-background text-foreground">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_-10%,rgba(59,130,246,0.18),transparent_60%),radial-gradient(circle_at_90%_20%,rgba(139,92,246,0.12),transparent_55%)]" />

      <section className="relative mx-auto w-full max-w-6xl px-4 py-8 sm:py-12">
        <div className="mb-6 flex flex-col items-center gap-3 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs text-blue-300">
            <Brain className="h-3.5 w-3.5" /> ExpertMind AI · M-06
          </span>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            ایکسپرٹ مائنڈ اے آئی سے بات کریں
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            ایک مکمل اردو-پہلا اے آئی معاون — خدمات، پروجیکٹس، تحقیق اور رابطے کے بارے میں
            فوری جوابات۔ آواز، تصویر اور دستاویز کی سہولت بھی دستیاب ہے۔
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2 py-0.5">
              <span className={aiReady ? "h-1.5 w-1.5 rounded-full bg-green-500" : "h-1.5 w-1.5 rounded-full bg-amber-500"} />
              {aiReady ? "AI متصل" : "AI کلید سے ہے — فال بیک"}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2 py-0.5">
              <FileText className="h-3 w-3" /> {kbSize} دستاویزات
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2 py-0.5">
              <ShieldCheck className="h-3 w-3" /> صرف اردو جواب
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2 py-0.5">
              <Sparkles className="h-3 w-3" /> RAG + ایجنٹ
            </span>
          </div>
        </div>

        <ExpertMindChat />

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {CAPABILITIES.map((c) => {
            const Icon = c.icon;
            return (
              <div
                key={c.title}
                className="rounded-2xl border border-border/80 bg-card/50 p-4 backdrop-blur"
              >
                <Icon className="mb-2 h-5 w-5 text-blue-400" />
                <h3 className="text-sm font-semibold text-foreground">{c.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{c.body}</p>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
