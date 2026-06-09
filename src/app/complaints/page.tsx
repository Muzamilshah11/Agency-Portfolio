import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Clock, Search } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { ComplaintForm } from "@/components/tickets/complaint-form";
import { JsonLd } from "@/components/shared/json-ld";
import { getDepartments } from "@/lib/tickets/types";

export const metadata: Metadata = {
  title: "Complaint Cell",
  description:
    "Submit a complaint or inquiry. Get a unique ticket ID and track resolution in real time.",
  alternates: { canonical: "/complaints" },
  openGraph: {
    title: "Complaint Cell",
    description: "Track your complaint from submission to resolution.",
    url: "/complaints",
  },
};

const PROMISE = [
  {
    icon: Clock,
    title: "Acknowledge within 4h",
    description: "Triage and initial response by a real human.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent tracking",
    description: "Watch status move from Open to Closed in real time.",
  },
  {
    icon: Search,
    title: "Searchable history",
    description: "All updates and comments preserved in the activity log.",
  },
];

export default async function ComplaintsPage() {
  const departments = await getDepartments();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Complaint Cell",
          description: "Submit and track complaints, issues, and inquiries.",
        }}
      />

      <SectionHeader
        eyebrow="Complaint Cell"
        title="Submit a complaint"
        description="Tell us what's wrong. You'll get a unique ticket ID to track every step until resolution."
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_2fr]">
        <aside className="space-y-6">
          <div className="rounded-2xl border border-border bg-card/40 p-5">
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Our promise
            </h2>
            <ul className="space-y-4">
              {PROMISE.map((p) => {
                const Icon = p.icon;
                return (
                  <li key={p.title} className="flex items-start gap-3">
                    <span className="rounded-lg bg-blue-500/10 p-2 text-blue-400">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-medium text-foreground">{p.title}</p>
                      <p className="text-sm text-muted-foreground">{p.description}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-card/40 p-5">
            <h2 className="mb-2 text-sm font-semibold text-foreground">
              Already have a ticket?
            </h2>
            <p className="mb-3 text-sm text-muted-foreground">
              Paste your ticket ID to see live status and activity.
            </p>
            <Link href="/complaints/track" className="btn-ghost text-sm">
              Track existing ticket
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </aside>

        <ComplaintForm departments={departments} />
      </div>
    </div>
  );
}
