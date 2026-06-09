"use client";

import { motion } from "framer-motion";
import {
  Circle,
  CheckCircle2,
  Clock,
  XCircle,
  UserCheck,
  Wrench,
  CheckCheck,
  Archive,
} from "lucide-react";
import {
  STATUS_LABELS,
  TICKET_STATUS_FLOW,
  progressIndex,
  type TicketStatus,
} from "@/lib/tickets/status";

const ICONS: Record<TicketStatus, React.ComponentType<{ className?: string }>> = {
  OPEN: Circle,
  ASSIGNED: UserCheck,
  IN_PROGRESS: Wrench,
  RESOLVED: CheckCheck,
  CLOSED: Archive,
  REJECTED: XCircle,
};

const COLORS: Record<
  TicketStatus,
  { active: string; inactive: string; completed: string; line: string }
> = {
  OPEN: {
    active: "text-blue-400 bg-blue-500/10 border-blue-500/30",
    inactive: "text-slate-600 bg-muted/40 border-border",
    completed: "text-blue-300 bg-blue-500/20 border-blue-500/40",
    line: "bg-blue-500/40",
  },
  ASSIGNED: {
    active: "text-purple-400 bg-purple-500/10 border-purple-500/30",
    inactive: "text-slate-600 bg-muted/40 border-border",
    completed: "text-purple-300 bg-purple-500/20 border-purple-500/40",
    line: "bg-purple-500/40",
  },
  IN_PROGRESS: {
    active: "text-amber-400 bg-amber-500/10 border-amber-500/30",
    inactive: "text-slate-600 bg-muted/40 border-border",
    completed: "text-amber-300 bg-amber-500/20 border-amber-500/40",
    line: "bg-amber-500/40",
  },
  RESOLVED: {
    active: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
    inactive: "text-slate-600 bg-muted/40 border-border",
    completed: "text-emerald-300 bg-emerald-500/20 border-emerald-500/40",
    line: "bg-emerald-500/40",
  },
  CLOSED: {
    active: "text-foreground bg-slate-500/10 border-slate-500/30",
    inactive: "text-slate-600 bg-muted/40 border-border",
    completed: "text-foreground bg-slate-500/20 border-slate-500/40",
    line: "bg-slate-500/40",
  },
  REJECTED: {
    active: "text-red-400 bg-red-500/10 border-red-500/30",
    inactive: "text-slate-600 bg-muted/40 border-border",
    completed: "text-red-300 bg-red-500/20 border-red-500/40",
    line: "bg-red-500/40",
  },
};

export function StatusTimeline({ status }: { status: TicketStatus }) {
  const currentIndex = progressIndex(status);
  const isRejected = status === "REJECTED";

  if (isRejected) {
    return (
      <div className="rounded-xl border border-red-800/50 bg-red-950/20 p-4">
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-red-500/20 p-2 text-red-400">
            <XCircle className="h-5 w-5" />
          </span>
          <div>
            <p className="font-semibold text-red-200">Complaint rejected</p>
            <p className="text-sm text-red-300/70">
              This ticket was not accepted. See the timeline below for the reason.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <ol className="relative space-y-2">
      {TICKET_STATUS_FLOW.map((stepStatus, i) => {
        const Icon = ICONS[stepStatus];
        const isCurrent = i === currentIndex;
        const isCompleted = i < currentIndex;
        const isFuture = i > currentIndex;
        const color = COLORS[stepStatus];
        const ringClass = isCurrent
          ? "ring-2 ring-offset-2 ring-offset-slate-950"
          : "";

        return (
          <li key={stepStatus} className="relative pl-10">
            {i < TICKET_STATUS_FLOW.length - 1 ? (
              <span
                className={`absolute left-[15px] top-9 h-8 w-0.5 ${
                  isCompleted || isCurrent ? color.line : "bg-muted"
                }`}
              />
            ) : null}

            <motion.div
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05, duration: 0.25 }}
              className={`flex items-center gap-3 rounded-xl border p-3 transition-colors ${
                isCurrent
                  ? `${color.active} ${ringClass} ${color.line.replace("bg-", "ring-")}`
                  : isCompleted
                    ? color.completed
                    : color.inactive
              }`}
            >
              <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center">
                {isCompleted ? (
                  <CheckCircle2 className="h-5 w-5" />
                ) : isCurrent ? (
                  <motion.span
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <Icon className="h-5 w-5" />
                  </motion.span>
                ) : (
                  <Icon className="h-5 w-5" />
                )}
              </span>
              <div className="flex-1">
                <p
                  className={`text-sm font-medium ${
                    isFuture ? "text-muted-foreground" : ""
                  }`}
                >
                  {STATUS_LABELS[stepStatus]}
                </p>
                {isCurrent ? (
                  <p className="mt-0.5 flex items-center gap-1 text-xs opacity-80">
                    <Clock className="h-3 w-3" />
                    In progress
                  </p>
                ) : isCompleted ? (
                  <p className="mt-0.5 text-xs opacity-70">Completed</p>
                ) : null}
              </div>
            </motion.div>
          </li>
        );
      })}
    </ol>
  );
}
