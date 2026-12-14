"use client";

import { useEffect, useState } from "react";

/** Cycles through words. All words are in the DOM; only the current one is visible. */
export function RotatingWords({ words, interval = 2200, offset = 0, className = "" }: { words: string[]; interval?: number; offset?: number; className?: string }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id: ReturnType<typeof setInterval>;
    const t = setTimeout(() => {
      id = setInterval(() => setI((n) => (n + 1) % words.length), interval);
    }, offset);
    return () => {
      clearTimeout(t);
      clearInterval(id);
    };
  }, [words.length, interval, offset]);
  return (
    <span className={`rot ${className}`} aria-hidden="true">
      {words.map((w, n) => (
        <span key={w} aria-hidden={n === i ? undefined : "true"}>
          {w}
        </span>
      ))}
    </span>
  );
}
