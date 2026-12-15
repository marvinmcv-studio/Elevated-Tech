"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";

type Msg = { role: "user" | "assistant"; content: string };

const WA = "https://wa.me/59177165787";
const SUGGESTIONS = ["How much is a website?", "Show me restaurant work", "How long does it take?", "Book a call"];
const HANDOFF = "__RX_HANDOFF__";
const MAX_INPUT = 800;

/**
 * The AI receptionist: floating button on every page → chat panel.
 * Talks to /api/assistant (Claude, briefed from src/content/kb.ts). If the API is down, answers
 * from a keyword matcher over the same data (loaded only then) and offers WhatsApp.
 * Any element with data-rx="question" opens the panel and asks that question.
 */
export function Receptionist() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [offline, setOffline] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const sentCount = useRef(0);

  const show = useCallback(() => {
    setOpen(true);
    track("rx-open", { path: location.pathname });
  }, []);

  const send = useCallback(
    async (text: string) => {
      const q = text.trim().slice(0, MAX_INPUT);
      if (!q || busy) return;
      setInput("");
      sentCount.current++;
      track("rx-message", { n: sentCount.current });
      const history: Msg[] = [...msgs, { role: "user", content: q }];
      setMsgs([...history, { role: "assistant", content: "" }]);
      setBusy(true);
      let answer = "";
      try {
        if (offline) throw new Error("offline");
        const res = await fetch("/api/assistant/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: history }) });
        if (!res.ok || !res.body) throw new Error(String(res.status));
        const reader = res.body.getReader();
        const dec = new TextDecoder();
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          answer += dec.decode(value, { stream: true });
          if (!answer.startsWith(HANDOFF)) setMsgs([...history, { role: "assistant", content: answer }]);
        }
        if (!answer.trim() || answer.startsWith(HANDOFF)) throw new Error("handoff");
      } catch {
        setOffline(true);
        const { fallbackAnswer } = await import("@/lib/fallback");
        answer = fallbackAnswer(q);
        setMsgs([...history, { role: "assistant", content: answer }]);
      } finally {
        setBusy(false);
      }
    },
    [busy, msgs, offline],
  );

  // data-rx triggers anywhere on the page
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-rx]");
      if (!el) return;
      e.preventDefault();
      show();
      const q = el.dataset.rx;
      if (q) setTimeout(() => send(q), 50);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [show, send]);

  useEffect(() => {
    if (open) setTimeout(() => field.current?.focus(), 30);
  }, [open]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [msgs]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        opener.current?.focus();
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        ref={opener}
        type="button"
        onClick={() => (open ? setOpen(false) : show())}
        aria-expanded={open}
        aria-controls="rx-panel"
        className="fixed bottom-3 right-3 z-50 flex min-h-14 items-center gap-3 rounded-full border border-line bg-ink-2 p-1.5 pr-1.5 shadow-2xl transition hover:border-cream/40 lg:bottom-6 lg:right-6 lg:pr-5"
      >
        <span className="relative grid size-11 place-items-center rounded-full bg-accent text-ink">
          <img src="/robot/elias-avatar.webp" alt="" width={44} height={44} className="size-11 rounded-full object-cover" />
          <span className="dot dot-live absolute right-0 top-0 ring-2 ring-ink-2" style={{ "--dot": "var(--color-green)" } as React.CSSProperties} />
        </span>
        <span className="hidden text-left lg:block">
          <span className="block text-sm font-semibold">Ask our AI receptionist</span>
          <span className="block text-xs text-muted">Prices, projects, timelines</span>
        </span>
        <span className="sr-only lg:hidden">Ask our AI receptionist</span>
      </button>

      {open ? (
        <section
          id="rx-panel"
          role="dialog"
          aria-label="AI receptionist"
          className="fixed inset-x-2 bottom-20 top-20 z-50 flex flex-col overflow-hidden rounded-[18px] border border-line bg-ink-2 shadow-2xl sm:inset-x-auto sm:right-6 sm:top-auto sm:h-[min(640px,calc(100dvh-8rem))] sm:w-[400px] lg:bottom-24"
        >
          <header className="flex items-center gap-3 border-b border-line p-4">
            <img src="/robot/elias-avatar.webp" alt="" width={40} height={40} className="size-10 rounded-full" />
            <div className="flex-1">
              <p className="font-semibold">El-IAs · AI receptionist</p>
              <p className="flex items-center gap-2 text-xs text-muted">
                <span className="dot" style={{ "--dot": "var(--color-green)" } as React.CSSProperties} /> {offline ? "Quick answers · the team is on WhatsApp" : "Online · replies in seconds"}
              </p>
            </div>
            <button type="button" onClick={() => setOpen(false)} className="grid size-11 place-items-center rounded-full hover:bg-ink-3" aria-label="Close chat">
              ✕
            </button>
          </header>

          <div ref={log} className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
            <Bubble role="assistant" content={"Hi, I'm El-IAs, the AI receptionist at Elevated Tech. Ask me about prices, timelines or the work we've done. I answer in your language."} />
            {msgs.map((m, i) => (
              <Bubble key={i} role={m.role} content={m.content || "…"} />
            ))}
            {msgs.length === 0 ? (
              <div className="flex flex-wrap gap-2 pt-1">
                {SUGGESTIONS.map((s) => (
                  <button key={s} type="button" onClick={() => send(s)} className="chip min-h-9 hover:border-cream/50 hover:text-cream">
                    {s}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <div className="border-t border-line p-3">
            {msgs.length >= 4 || offline ? (
              <div className="mb-2 flex gap-2 text-xs">
                <Link href="/book/" className="btn btn-solid btn-sm flex-1" onClick={() => setOpen(false)}>
                  Book a free call
                </Link>
                <a href={WA} target="_blank" rel="noopener" className="btn btn-ghost btn-sm flex-1" data-track="whatsapp-click" data-where="rx">
                  WhatsApp us
                </a>
              </div>
            ) : null}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-end gap-2"
            >
              <label htmlFor="rx-input" className="sr-only">
                Your message
              </label>
              <textarea
                id="rx-input"
                ref={field}
                rows={1}
                maxLength={MAX_INPUT}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send(input);
                  }
                }}
                placeholder="Ask about prices, projects, timelines…"
                className="max-h-32 min-h-11 flex-1 resize-none rounded-2xl border border-line bg-ink px-4 py-2.5 text-sm outline-none focus:border-cream/50"
              />
              <button type="submit" disabled={busy || !input.trim()} className="btn btn-solid btn-sm !px-4 disabled:opacity-40" aria-label="Send">
                ↑
              </button>
            </form>
          </div>
        </section>
      ) : null}
    </>
  );
}

/** Renders a message with **bold** and links to /paths or URLs. */
function Bubble({ role, content }: Msg) {
  const parts = content.split(/(\*\*[^*]+\*\*|https?:\/\/[^\s)]+|\/(?:work|book|process)\/[^\s)]*)/g);
  return (
    <div className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${role === "user" ? "ml-auto bg-cream text-ink" : "bg-ink-3 text-cream"}`}>
      {parts.map((p, i) => {
        if (p.startsWith("**")) return <strong key={i}>{p.slice(2, -2)}</strong>;
        if (/^https?:\/\//.test(p))
          return (
            <a key={i} href={p} target="_blank" rel="noopener" className="link break-all">
              {p.replace(/^https?:\/\//, "")}
            </a>
          );
        if (/^\/(work|book|process)\//.test(p))
          return (
            <Link key={i} href={p} className="link text-orange">
              {p}
            </Link>
          );
        return <span key={i}>{p}</span>;
      })}
    </div>
  );
}
