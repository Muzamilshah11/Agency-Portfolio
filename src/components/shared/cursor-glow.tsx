"use client";

import { useEffect, useRef } from "react";

export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (isTouch) return;

    const div = ref.current;
    if (!div) return;

    const onMove = (e: MouseEvent) => {
      div.style.setProperty("--x", `${e.clientX}px`);
      div.style.setProperty("--y", `${e.clientY}px`);
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed inset-0 z-[9999] opacity-30 transition-opacity duration-1000 hidden md:block"
      style={{
        background:
          "radial-gradient(400px circle at var(--x, -100px) var(--y, -100px), rgba(59, 130, 246, 0.08), transparent 60%)",
      }}
      aria-hidden="true"
    />
  );
}
