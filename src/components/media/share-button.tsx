"use client";

import { useState, useCallback, type ReactNode } from "react";
import { Check } from "lucide-react";

type Props = {
  url: string;
  title: string;
  className?: string;
  label?: string;
  children?: ReactNode;
};

export function ShareButton({ url, title, className, label, children }: Props) {
  const [copied, setCopied] = useState(false);

  const handleClick = useCallback(async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.warn("[share] failed", err);
    }
  }, [url, title]);

  return (
    <button
      type="button"
      onClick={handleClick}
      className={className}
      aria-label={label ?? "Share"}
    >
      {copied ? <Check className="h-3.5 w-3.5" /> : children}
      {label && copied ? "Copied" : label}
    </button>
  );
}
