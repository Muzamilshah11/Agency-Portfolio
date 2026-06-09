"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Radio, RefreshCw, Wifi, WifiOff } from "lucide-react";
import { StatusTimeline } from "./status-timeline";
import type { Ticket, TicketUpdate } from "@/lib/tickets/types";
import type { TicketStatus } from "@/lib/tickets/status";

type RealtimeState = {
  ticket: Ticket | null;
  lastUpdated: string | null;
  isPolling: boolean;
  isOnline: boolean;
  error: string | null;
};

const POLL_INTERVAL_MS = 5000;

export function LiveTicketTracker({ initial }: { initial: Ticket }) {
  const [state, setState] = useState<RealtimeState>({
    ticket: initial,
    lastUpdated: new Date().toISOString(),
    isPolling: true,
    isOnline: true,
    error: null,
  });
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const fetchLatest = useCallback(async () => {
    if (!state.ticket) return;
    try {
      const res = await fetch(`/api/tickets/${state.ticket.ticketId}`, {
        cache: "no-store",
      });
      if (!res.ok) {
        setState((s) => ({
          ...s,
          isOnline: false,
          error: res.status === 404 ? "Ticket not found" : `Server returned ${res.status}`,
        }));
        return;
      }
      const data = (await res.json()) as Ticket;
      setState((s) => {
        const statusChanged =
          !s.ticket || s.ticket.status !== data.status || s.ticket.updatedAt !== data.updatedAt;
        if (statusChanged) {
          return {
            ticket: data,
            lastUpdated: new Date().toISOString(),
            isPolling: s.isPolling,
            isOnline: true,
            error: null,
          };
        }
        return { ...s, isOnline: true, error: null };
      });
    } catch (err) {
      setState((s) => ({
        ...s,
        isOnline: false,
        error: err instanceof Error ? err.message : "Network error",
      }));
    }
  }, [state.ticket]);

  useEffect(() => {
    if (!state.isPolling) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }
    intervalRef.current = setInterval(fetchLatest, POLL_INTERVAL_MS);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [state.isPolling, fetchLatest]);

  const ticket = state.ticket;
  if (!ticket) {
    return (
      <div className="rounded-2xl border border-border bg-card/40 p-6 text-center text-muted-foreground">
        Ticket unavailable.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          {state.isOnline ? (
            <Wifi className="h-3.5 w-3.5 text-emerald-400" />
          ) : (
            <WifiOff className="h-3.5 w-3.5 text-amber-400" />
          )}
          <span>
            {state.isPolling ? "Live · auto-refresh 5s" : "Paused"}
            {state.lastUpdated
              ? ` · updated ${timeAgo(state.lastUpdated)}`
              : ""}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={fetchLatest}
            className="btn-ghost text-xs"
            title="Refresh now"
          >
            <RefreshCw className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() =>
              setState((s) => ({ ...s, isPolling: !s.isPolling }))
            }
            className="btn-ghost text-xs"
          >
            <Radio className="h-3.5 w-3.5" />
            {state.isPolling ? "Pause" : "Resume"}
          </button>
        </div>
      </div>

      {state.error ? (
        <div className="rounded-lg border border-amber-800/50 bg-amber-950/20 p-2 text-xs text-amber-300">
          {state.error}
        </div>
      ) : null}

      <AnimatePresence mode="wait">
        <motion.div
          key={ticket.status}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25 }}
        >
          <StatusTimeline status={ticket.status as TicketStatus} />
        </motion.div>
      </AnimatePresence>

      <UpdatesList updates={ticket.updates} />
    </div>
  );
}

function UpdatesList({ updates }: { updates: TicketUpdate[] }) {
  if (updates.length === 0) return null;
  return (
    <div className="rounded-2xl border border-border bg-card/40 p-5">
      <h3 className="mb-3 text-sm font-semibold text-foreground">
        Activity log
      </h3>
      <ol className="space-y-3">
        {updates
          .slice()
          .reverse()
          .map((u) => (
            <li
              key={u.id}
              className="flex items-start gap-3 border-l-2 border-border pl-3"
            >
              <div className="flex-1">
                <p className="text-sm text-foreground">
                  {u.fromStatus && u.toStatus ? (
                    <>
                      Status changed from{" "}
                      <span className="font-medium text-foreground">
                        {u.fromStatus}
                      </span>{" "}
                      to{" "}
                      <span className="font-medium text-foreground">
                        {u.toStatus}
                      </span>
                    </>
                  ) : (
                    <span className="text-foreground">Ticket opened</span>
                  )}
                </p>
                {u.comment ? (
                  <p className="mt-1 text-sm text-muted-foreground">{u.comment}</p>
                ) : null}
                <p className="mt-1 text-xs text-muted-foreground">
                  {u.userName ? `${u.userName} · ` : ""}
                  {new Date(u.createdAt).toLocaleString()}
                </p>
              </div>
            </li>
          ))}
      </ol>
    </div>
  );
}

function timeAgo(iso: string): string {
  const seconds = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (seconds < 5) return "just now";
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  return `${hours}h ago`;
}
