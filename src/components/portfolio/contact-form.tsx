"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { contactMessageSchema, type ContactMessageInput } from "@/lib/validations/contact";

type ActionState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
} | null;

async function submitContact(data: ContactMessageInput): Promise<ActionState> {
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      return {
        success: false,
        message: err.message ?? "Failed to send message. Please try again.",
        errors: err.errors,
      };
    }
    return { success: true, message: "Message sent successfully. I'll reply within 24 hours." };
  } catch {
    return { success: false, message: "Network error. Please check your connection." };
  }
}

export function ContactForm() {
  const [isPending, startTransition] = useTransition();
  const [state, setState] = useState<ActionState>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<ContactMessageInput>({
    resolver: zodResolver(contactMessageSchema),
    mode: "onBlur",
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const onSubmit = (data: ContactMessageInput) => {
    startTransition(async () => {
      const result = await submitContact(data);
      if (result) {
        setState(result);
        if (result.success) {
          reset();
        }
      }
    });
  };

  const fieldClasses =
    "w-full rounded-lg border border-border bg-muted px-3.5 py-2.5 text-sm text-foreground placeholder-slate-500 outline-none transition-colors focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 disabled:opacity-50";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <AnimatePresence mode="wait">
        {state?.success ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex items-start gap-2.5 rounded-lg border border-green-500/30 bg-green-500/10 p-3.5 text-sm text-green-400"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0" />
            <p>{state.message}</p>
          </motion.div>
        ) : null}

        {state && !state.success ? (
          <motion.div
            key="error"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex items-start gap-2.5 rounded-lg border border-red-500/30 bg-red-500/10 p-3.5 text-sm text-red-400"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
            <p>{state.message}</p>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-foreground">
            Name <span className="text-red-400">*</span>
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            className={fieldClasses}
            aria-invalid={errors.name ? "true" : "false"}
            disabled={isPending}
            {...register("name")}
          />
          {errors.name ? (
            <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-foreground">
            Email <span className="text-red-400">*</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={fieldClasses}
            aria-invalid={errors.email ? "true" : "false"}
            disabled={isPending}
            {...register("email")}
          />
          {errors.email ? (
            <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
          ) : null}
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="mb-1.5 block text-xs font-medium text-foreground">
          Subject <span className="text-muted-foreground">(optional)</span>
        </label>
        <input
          id="subject"
          type="text"
          placeholder="What is this about?"
          className={fieldClasses}
          aria-invalid={errors.subject ? "true" : "false"}
          disabled={isPending}
          {...register("subject")}
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-foreground">
          Message <span className="text-red-400">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Tell me about your project or question..."
          className={`${fieldClasses} resize-none`}
          aria-invalid={errors.message ? "true" : "false"}
          disabled={isPending}
          {...register("message")}
        />
        {errors.message ? (
          <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>
        ) : null}
      </div>

      <div className="flex items-center justify-between gap-3 pt-1">
        <p className="text-xs text-muted-foreground">
          Protected by Zod validation. No spam.
        </p>
        <button
          type="submit"
          disabled={isPending || (!isDirty && !state?.success)}
          className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Send message
            </>
          )}
        </button>
      </div>
    </form>
  );
}
