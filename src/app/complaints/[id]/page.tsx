import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Hash, Mail, Phone, Tag, Building2, AlertTriangle } from "lucide-react";
import { LiveTicketTracker } from "@/components/tickets/live-ticket-tracker";
import { JsonLd } from "@/components/shared/json-ld";
import { getTicketByRef } from "@/lib/tickets/data";
import {
  PRIORITY_LABELS,
  STATUS_LABELS,
  type TicketStatus,
  type TicketPriority,
} from "@/lib/tickets/status";
import { SITE_CONFIG } from "@/lib/constants";

type RouteParams = { id: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<RouteParams>;
}): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `Ticket ${id}`,
    description: `Live status for complaint ${id}.`,
    alternates: { canonical: `/complaints/${id}` },
    robots: { index: false, follow: false },
  };
}

const PRIORITY_COLORS: Record<TicketPriority, string> = {
  LOW: "bg-slate-500/20 text-slate-300 border-slate-500/30",
  MEDIUM: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  HIGH: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  URGENT: "bg-red-500/20 text-red-300 border-red-500/30",
};

const STATUS_BADGE: Record<TicketStatus, string> = {
  OPEN: "bg-blue-500/20 text-blue-300",
  ASSIGNED: "bg-purple-500/20 text-purple-300",
  IN_PROGRESS: "bg-amber-500/20 text-amber-300",
  RESOLVED: "bg-emerald-500/20 text-emerald-300",
  CLOSED: "bg-slate-500/20 text-slate-300",
  REJECTED: "bg-red-500/20 text-red-300",
};

export default async function TicketDetailPage({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  const { id } = await params;
  const ticket = await getTicketByRef(id);

  if (!ticket) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/20 text-amber-300">
          <AlertTriangle className="h-6 w-6" />
        </div>
        <h1 className="text-2xl font-bold text-slate-100">Ticket not found</h1>
        <p className="mt-2 text-slate-400">
          We couldn&apos;t find a ticket with the ID{" "}
          <span className="font-mono text-slate-300">{id}</span>.
        </p>
        <p className="mt-1 text-sm text-slate-500">
          Double-check the ID or contact us if you believe this is a mistake.
        </p>
        <Link href="/complaints" className="btn-primary mt-6">
          <ArrowLeft className="h-4 w-4" />
          Submit a new complaint
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: `Complaint ${ticket.ticketId}`,
          serviceType: "Complaint tracking",
          provider: { "@type": "Organization", name: "ExpertMind OS" },
          url: `${SITE_CONFIG.url}/complaints/${ticket.ticketId}`,
        }}
      />

      <Link
        href="/complaints"
        className="mb-6 inline-flex items-center gap-1 text-sm text-slate-400 transition-colors hover:text-slate-200"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        All complaints
      </Link>

      <div className="grid gap-6 lg:grid-cols-[2fr_3fr]">
        <aside className="space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
            <div className="mb-3 flex items-center gap-2 font-mono text-sm text-slate-400">
              <Hash className="h-4 w-4" />
              {ticket.ticketId}
            </div>
            <h1 className="text-xl font-bold text-slate-100">{ticket.title}</h1>
            <div className="mt-3 flex flex-wrap gap-2">
              <span
                className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                  PRIORITY_COLORS[ticket.priority as TicketPriority]
                }`}
              >
                {PRIORITY_LABELS[ticket.priority as TicketPriority] ?? ticket.priority}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  STATUS_BADGE[ticket.status as TicketStatus] ?? ""
                }`}
              >
                {STATUS_LABELS[ticket.status as TicketStatus] ?? ticket.status}
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5 text-sm">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Details
            </h2>
            <dl className="space-y-3">
              <Row icon={Building2} label="Department">
                {ticket.departmentName}
              </Row>
              <Row icon={Tag} label="Priority">
                {PRIORITY_LABELS[ticket.priority as TicketPriority] ?? ticket.priority}
              </Row>
              {ticket.assignedToName ? (
                <Row icon={Tag} label="Assigned to">
                  {ticket.assignedToName}
                </Row>
              ) : null}
              <Row icon={Mail} label="Submitter">
                {ticket.submitterName}
                <span className="ml-1 text-slate-500">
                  ({ticket.submitterEmail})
                </span>
              </Row>
              {ticket.submitterPhone ? (
                <Row icon={Phone} label="Phone">
                  {ticket.submitterPhone}
                </Row>
              ) : null}
              <Row label="Submitted">
                {new Date(ticket.createdAt).toLocaleString()}
              </Row>
            </dl>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
            <h2 className="mb-2 text-sm font-semibold text-slate-300">
              Description
            </h2>
            <p className="whitespace-pre-line text-sm text-slate-400">
              {ticket.description}
            </p>
          </div>
        </aside>

        <main>
          <LiveTicketTracker initial={ticket} />
        </main>
      </div>
    </div>
  );
}

function Row({
  icon: Icon,
  label,
  children,
}: {
  icon?: React.ComponentType<{ className?: string }>;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-2">
      {Icon ? <Icon className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-slate-500" /> : null}
      <div className="flex-1">
        <dt className="text-xs text-slate-500">{label}</dt>
        <dd className="text-sm text-slate-200">{children}</dd>
      </div>
    </div>
  );
}
