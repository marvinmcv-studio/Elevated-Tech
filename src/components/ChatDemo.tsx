"use client";

import { useEffect, useRef, useState } from "react";

/** A scripted chat that plays when scrolled into view: what an AI receptionist does at 3 a.m. */
const SCRIPT: { from: "guest" | "ai"; text: string }[] = [
  { from: "guest", text: "Hi, are you open tomorrow? Table for 6 at 8?" },
  { from: "ai", text: "We are. I can hold a table for 6 at 8:00 p.m. Indoor or terrace?" },
  { from: "guest", text: "Terrace. And how much is the tasting menu?" },
  { from: "ai", text: "US$38 per person, 7 courses. Booked: terrace, 6 people, 8:00 p.m. Confirmation is on your WhatsApp." },
  { from: "guest", text: "Perfect, thanks" },
  { from: "ai", text: "See you tomorrow. The manager has your details on WhatsApp in case you need anything else." },
];

export function ChatDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(SCRIPT.length);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    let timers: ReturnType<typeof setTimeout>[] = [];
    const play = () => {
      timers.forEach(clearTimeout);
      timers = [];
      setN(0);
      let t = 400;
      SCRIPT.forEach((m, i) => {
        if (m.from === "ai") {
          timers.push(setTimeout(() => setTyping(true), t));
          t += 1100;
        }
        timers.push(
          setTimeout(() => {
            setTyping(false);
            setN(i + 1);
          }, t),
        );
        t += 1300;
      });
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        play();
        io.disconnect();
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div ref={ref} className="card mx-auto w-full max-w-md overflow-hidden" aria-label="Example conversation with an AI receptionist" role="img">
      <div className="flex items-center gap-3 border-b border-line p-4">
        <span className="grid size-10 place-items-center rounded-full bg-green/15 text-green" aria-hidden="true">
          AI
        </span>
        <div>
          <p className="text-sm font-semibold">Your restaurant</p>
          <p className="text-xs text-green">online · 03:12</p>
        </div>
        <p className="mono ml-auto text-muted">Demo</p>
      </div>
      <div className="flex min-h-[25rem] flex-col justify-end gap-2.5 p-4 text-sm" aria-hidden="true">
        {SCRIPT.slice(0, n).map((m, i) => (
          <p key={i} className={`max-w-[85%] rounded-2xl px-3.5 py-2 ${m.from === "guest" ? "ml-auto bg-cream text-ink" : "bg-ink-3"}`}>
            {m.text}
          </p>
        ))}
        {typing ? <p className="w-14 rounded-2xl bg-ink-3 px-3.5 py-2 tracking-widest text-muted">•••</p> : null}
      </div>
    </div>
  );
}
