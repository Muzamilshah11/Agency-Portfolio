"use client";

import { useState, useTransition } from "react";
import { Download, Loader2 } from "lucide-react";

type Props = {
  paperId: string;
  fileUrl: string;
  className?: string;
};

export function DownloadButton({ paperId, fileUrl, className }: Props) {
  const [count, setCount] = useState<number | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    startTransition(async () => {
      try {
        const res = await fetch(`/api/research/download/${paperId}`, {
          method: "POST",
        });
        if (res.ok) {
          const data = (await res.json()) as { newCount: number };
          setCount(data.newCount);
        }
      } catch (err) {
        console.warn("[download] tracking failed", err);
      }
      window.open(fileUrl, "_blank", "noopener,noreferrer");
    });
  };

  return (
    <a
      href={fileUrl}
      onClick={handleClick}
      className={className ?? "flex items-center gap-1 hover:text-blue-400"}
    >
      {isPending ? (
        <Loader2 className="h-3 w-3 animate-spin" />
      ) : (
        <Download className="h-3 w-3" />
      )}
      {count !== null ? `${count.toLocaleString()} downloads` : "Download"}
    </a>
  );
}
