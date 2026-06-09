"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertCircle, Loader2, Send, Hash, ExternalLink } from "lucide-react";
import Link from "next/link";
import { ticketSchema, type TicketInput } from "@/lib/validations/contact";
import { createTicket } from "@/app/actions/tickets";

type Department = { id: string; name: string; description: string | null };

type SubmitState = {
  success: boolean;
  message: string;
  ticketId?: string;
  fieldErrors?: Record<string, string[]>;
} | null;

export function ComplaintForm({ departments }: { departments: Department[] }) {
  const [state, setState] = useState<SubmitState>(null);
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isDirty },
  } = useForm<TicketInput>({
    resolver: zodResolver(ticketSchema),
    mode: "onBlur",
    defaultValues: {
      title: "",
      description: "",
      submitterName: "",
      submitterEmail: "",
      submitterPhone: "",
      departmentId: departments[0]?.id ?? "",
    },
  });

  const descriptionLength = watch("description")?.length ?? 0;
  const MIN_DESCRIPTION = 30;

  const onSubmit = (data: TicketInput) => {
    startTransition(async () => {
      const result = await createTicket(data);
      if (result) {
        setState(result);
        if (result.success) {
          reset();
        }
      }
    });
  };

  if (state?.success && state.ticketId) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="space-y-4 rounded-2xl border border-emerald-800/50 bg-emerald-950/30 p-6"
      >
        <div className="flex items-start gap-3">
          <span className="rounded-full bg-emerald-900/50 p-2 text-emerald-400">
            <CheckCircle2 className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-semibold text-emerald-200">
              Ticket created successfully
            </h3>
            <p className="mt-1 text-sm text-emerald-300/80">{state.message}</p>
          </div>
        </div>

        <div className="flex flex-col gap-2 rounded-xl border border-border bg-card/40 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 font-mono text-sm">
            <Hash className="h-4 w-4 text-muted-foreground" />
            <span className="font-semibold text-foreground">{state.ticketId}</span>
          </div>
          <Link
            href={`/complaints/${state.ticketId}`}
            className="btn-ghost text-sm"
          >
            Track status
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setState(null)}
          className="text-xs text-muted-foreground hover:text-foreground"
        >
          Submit another complaint
        </button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 rounded-2xl border border-border bg-card/40 p-6 backdrop-blur"
      noValidate
    >
      <Field
        label="Subject"
        error={errors.title?.message}
        required
      >
        <input
          {...register("title")}
          type="text"
          maxLength={200}
          placeholder="Brief summary of the issue"
          className="form-input"
        />
      </Field>

      <Field
        label="Department"
        error={errors.departmentId?.message}
        required
      >
        <select {...register("departmentId")} className="form-input">
          {departments.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Your name"
          error={errors.submitterName?.message}
          required
        >
          <input
            {...register("submitterName")}
            type="text"
            autoComplete="name"
            placeholder="Jane Doe"
            className="form-input"
          />
        </Field>
        <Field
          label="Email"
          error={errors.submitterEmail?.message}
          required
        >
          <input
            {...register("submitterEmail")}
            type="email"
            autoComplete="email"
            placeholder="jane@example.com"
            className="form-input"
          />
        </Field>
      </div>

      <Field label="Phone (optional)" error={errors.submitterPhone?.message}>
        <input
          {...register("submitterPhone")}
          type="tel"
          autoComplete="tel"
          placeholder="+1 555 123 4567"
          className="form-input"
        />
      </Field>

      <Field
        label={`Description ${descriptionLength < MIN_DESCRIPTION ? `(${MIN_DESCRIPTION - descriptionLength}+ more chars)` : ""}`}
        error={errors.description?.message}
        required
      >
        <textarea
          {...register("description")}
          rows={6}
          placeholder="Describe what happened, when, and what outcome you'd like…"
          className="form-input resize-y"
        />
        <div className="mt-1 h-1 overflow-hidden rounded-full bg-muted">
          <div
            className={`h-full transition-all ${descriptionLength < MIN_DESCRIPTION ? "bg-slate-700" : "bg-blue-500"}`}
            style={{ width: `${Math.min(100, (descriptionLength / 300) * 100)}%` }}
          />
        </div>
      </Field>

      <AnimatePresence mode="wait">
        {state && !state.success ? (
          <motion.div
            key="error"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex items-start gap-2 rounded-lg border border-red-800 bg-red-900/20 p-3 text-sm text-red-300"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
            <div>
              <p className="font-medium">Submission failed</p>
              <p className="mt-0.5 text-red-400/80">{state.message}</p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <button
        type="submit"
        disabled={isPending || !isDirty}
        className="btn-primary w-full justify-center"
      >
        {isPending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting…
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Submit complaint
          </>
        )}
      </button>

      <p className="text-center text-xs text-muted-foreground">
        Average response time: under 4 business hours · Track your ticket with the ID we send you.
      </p>
    </form>
  );
}

function Field({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium text-foreground">
        {label}
        {required ? <span className="ml-1 text-red-400">*</span> : null}
      </span>
      {children}
      {error ? <span className="text-xs text-red-400">{error}</span> : null}
    </label>
  );
}
