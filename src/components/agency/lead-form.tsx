"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertCircle, Loader2, Send, Sparkles } from "lucide-react";
import { leadSchema, type LeadInput } from "@/lib/validations/contact";
import { submitLead } from "@/app/actions/leads";

type SubmitState = {
  success: boolean;
  message: string;
  leadId?: string;
  fieldErrors?: Record<string, string[]>;
} | null;

type ServiceOption = { title: string; slug: string };

const DEFAULT_SERVICES: ServiceOption[] = [
  { title: "AI Development", slug: "ai-development" },
  { title: "AI Agents", slug: "ai-agents" },
  { title: "RAG & Knowledge Systems", slug: "rag-knowledge-systems" },
  { title: "Machine Learning", slug: "machine-learning" },
  { title: "Full-Stack Web", slug: "full-stack-web" },
  { title: "Workshops & Training", slug: "workshops-training" },
];

export function LeadForm({ services = DEFAULT_SERVICES }: { services?: ServiceOption[] }) {
  const [state, setState] = useState<SubmitState>(null);
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isDirty },
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      serviceInterest: "",
      message: "",
    },
  });

  const messageLength = watch("message")?.length ?? 0;
  const MIN_MESSAGE = 20;

  const onSubmit = (data: LeadInput) => {
    startTransition(async () => {
      const result = await submitLead(data);
      if (result) {
        setState(result);
        if (result.success) {
          reset();
        }
      }
    });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 rounded-2xl border border-border bg-card/40 p-6 backdrop-blur"
      noValidate
    >
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Sparkles className="h-4 w-4 text-blue-400" />
        <span>Reply within 24 hours · Free initial consultation</span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" error={errors.name?.message} required>
          <input
            {...register("name")}
            type="text"
            autoComplete="name"
            placeholder="Jane Doe"
            className="form-input"
          />
        </Field>

        <Field label="Email" error={errors.email?.message} required>
          <input
            {...register("email")}
            type="email"
            autoComplete="email"
            placeholder="jane@company.com"
            className="form-input"
          />
        </Field>

        <Field label="Phone" error={errors.phone?.message}>
          <input
            {...register("phone")}
            type="tel"
            autoComplete="tel"
            placeholder="+1 555 123 4567"
            className="form-input"
          />
        </Field>

        <Field label="Company" error={errors.company?.message}>
          <input
            {...register("company")}
            type="text"
            autoComplete="organization"
            placeholder="Acme Inc."
            className="form-input"
          />
        </Field>
      </div>

      <Field label="Service of interest" error={errors.serviceInterest?.message}>
        <select {...register("serviceInterest")} className="form-input">
          <option value="">Select a service…</option>
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.title}
            </option>
          ))}
          <option value="other">Other / Not sure yet</option>
        </select>
      </Field>

      <Field
        label={`Project description ${messageLength < MIN_MESSAGE ? `(${MIN_MESSAGE - messageLength}+ more chars)` : ""}`}
        error={errors.message?.message}
        required
      >
        <textarea
          {...register("message")}
          rows={5}
          placeholder="Tell me about your project, goals, timeline, and any constraints…"
          className="form-input resize-y"
        />
        <div className="mt-1 h-1 overflow-hidden rounded-full bg-muted">
          <div
            className={`h-full transition-all ${messageLength < MIN_MESSAGE ? "bg-slate-700" : "bg-blue-500"}`}
            style={{ width: `${Math.min(100, (messageLength / 200) * 100)}%` }}
          />
        </div>
      </Field>

      <AnimatePresence mode="wait">
        {state?.success ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex items-start gap-2 rounded-lg border border-emerald-800 bg-emerald-900/20 p-3 text-sm text-emerald-300"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0" />
            <div>
              <p className="font-medium">Lead captured successfully</p>
              <p className="mt-0.5 text-emerald-400/80">
                {state.message}
                {state.leadId ? ` Reference: ${state.leadId.slice(0, 8)}…` : ""}
              </p>
            </div>
          </motion.div>
        ) : state && !state.success ? (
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
            Submit lead
          </>
        )}
      </button>

      <p className="text-center text-xs text-muted-foreground">
        By submitting, you agree to be contacted about your project. Your data is never shared.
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
