"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, ArrowRight, Hash } from "lucide-react";

export default function TrackPage() {
  const router = useRouter();
  const [value, setValue] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim().toUpperCase();
    if (!trimmed) return;
    router.push(`/complaints/${trimmed}`);
  };

  return (
    <div className="mx-auto max-w-md px-4 py-20">
      <div className="text-center">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-blue-500/10 text-blue-400">
          <Search className="h-5 w-5" />
        </span>
        <h1 className="mt-4 text-2xl font-bold text-foreground">
          Track your complaint
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Enter your ticket ID (e.g. TKT-A7F2) to view live status.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-3">
        <label className="block">
          <span className="sr-only">Ticket ID</span>
          <div className="relative">
            <Hash className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="TKT-XXXX"
              className="form-input pl-9 font-mono uppercase"
              autoFocus
              autoCapitalize="characters"
            />
          </div>
        </label>
        <button type="submit" className="btn-primary w-full justify-center">
          Track
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
