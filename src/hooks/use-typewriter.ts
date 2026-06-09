"use client";

import { useState, useEffect, useCallback } from "react";

interface UseTypewriterOptions {
  text: string;
  speed?: number;
  delay?: number;
}

export function useTypewriter({
  text,
  speed = 60,
  delay = 2000,
}: UseTypewriterOptions) {
  const [displayed, setDisplayed] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const [cursor, setCursor] = useState(true);

  const run = useCallback(() => {
    let index = 0;
    setIsComplete(false);
    setDisplayed("");

    const type = () => {
      if (index < text.length) {
        setDisplayed(text.slice(0, index + 1));
        index++;
        setTimeout(type, speed);
      } else {
        setIsComplete(true);
      }
    };

    type();
  }, [text, speed]);

  useEffect(() => {
    const timeout = setTimeout(run, delay);
    const cursorInterval = setInterval(() => {
      setCursor((c) => !c);
    }, 530);

    return () => {
      clearTimeout(timeout);
      clearInterval(cursorInterval);
    };
  }, [run, delay]);

  return { displayed, isComplete, cursor };
}
