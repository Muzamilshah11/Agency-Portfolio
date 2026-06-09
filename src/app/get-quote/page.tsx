import type { Metadata } from "next";
import { Sparkles, MessageSquare, Briefcase, Clock } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { LeadForm } from "@/components/agency/lead-form";
import { JsonLd } from "@/components/shared/json-ld";
import { getServices } from "@/lib/data/services";

export const metadata: Metadata = {
  title: "Get a Quote",
  description:
    "Tell us about your project. We reply within 24 hours with a clear next step and a tailored proposal.",
  alternates: { canonical: "/get-quote" },
  openGraph: {
    title: "Get a Quote",
    description: "AI, ML, and full-stack project intake. Reply within 24 hours.",
    url: "/get-quote",
  },
};

const BENEFITS = [
  {
    icon: MessageSquare,
    title: "Free consultation",
    description: "30-minute call to understand your goals and constraints.",
  },
  {
    icon: Briefcase,
    title: "Tailored proposal",
    description: "AI-generated proposal with timeline, scope, and cost estimate.",
  },
  {
    icon: Clock,
    title: "24-hour reply",
    description: "We respond to every lead within one business day.",
  },
];

export default async function GetQuotePage() {
  const services = await getServices();
  const serviceOptions = services.map((s) => ({ title: s.title, slug: s.slug }));

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Get a Quote",
          description: "Submit a project inquiry for AI, ML, or full-stack work.",
        }}
      />

      <SectionHeader
        eyebrow="Get a Quote"
        title="Let's build something together"
        description="Share your project details and I'll get back to you within 24 hours with a tailored proposal."
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_2fr]">
        <aside className="space-y-6">
          <div className="rounded-2xl border border-border bg-card/40 p-5">
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              What you get
            </h2>
            <ul className="space-y-4">
              {BENEFITS.map((b) => {
                const Icon = b.icon;
                return (
                  <li key={b.title} className="flex items-start gap-3">
                    <span className="rounded-lg bg-blue-500/10 p-2 text-blue-400">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-medium text-foreground">{b.title}</p>
                      <p className="text-sm text-muted-foreground">{b.description}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-2xl border border-blue-900/50 bg-blue-950/30 p-5 text-sm text-foreground">
            <div className="mb-2 flex items-center gap-2 text-blue-400">
              <Sparkles className="h-4 w-4" />
              <span className="font-medium">AI-assisted proposals</span>
            </div>
            <p className="text-muted-foreground">
              After you submit, our system generates a structured proposal based on
              your requirements. You&apos;ll receive it in your inbox along with a
              downloadable PDF quotation.
            </p>
          </div>
        </aside>

        <LeadForm services={serviceOptions} />
      </div>
    </div>
  );
}
