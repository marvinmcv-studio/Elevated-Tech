import Anthropic from "@anthropic-ai/sdk";
import { SYSTEM_BRIEF } from "@/lib/brief";
import { clientIp, rateLimited, setting } from "@/lib/bookings";

/**
 * AI receptionist endpoint. Streams plain text. Needs ANTHROPIC_API_KEY (server-only secret).
 * Without it, or on any failure, returns a handoff marker and the widget answers from its
 * offline matcher and offers WhatsApp, so the site never breaks.
 */

export const dynamic = "force-dynamic";

const MODEL = "claude-opus-5-5";
const MAX_TURNS = 16;
const MAX_CHARS = 800;
const HANDOFF = "__RX_HANDOFF__";

function parse(body: unknown): Anthropic.MessageParam[] | null {
  const raw = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(raw) || !raw.length) return null;
  const turns: { role: "user" | "assistant"; content: string }[] = [];
  for (const m of raw.slice(-MAX_TURNS)) {
    const { role, content } = (m ?? {}) as { role?: unknown; content?: unknown };
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    const text = content.trim().slice(0, role === "user" ? MAX_CHARS : 3000);
    if (!text) continue;
    const last = turns.at(-1);
    if (last && last.role === role) last.content += `\n${text}`;
    else turns.push({ role, content: text });
  }
  while (turns.length && turns[0].role !== "user") turns.shift();
  if (!turns.length || turns.at(-1)!.role !== "user") return null;
  return turns;
}

const text = (s: string, status = 200) => new Response(s, { status, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });

export async function POST(req: Request) {
  if (rateLimited(`rx:${clientIp(req)}`, 30, 10 * 60_000)) return text(HANDOFF, 429);
  const apiKey = await setting("ANTHROPIC_API_KEY");
  if (!apiKey) return text(HANDOFF, 503);

  let messages: Anthropic.MessageParam[] | null = null;
  try {
    messages = parse(await req.json());
  } catch {
    messages = null;
  }
  if (!messages) return text("Bad request", 400);

  const client = new Anthropic({ apiKey });
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let wrote = false;
      try {
        const s = client.beta.messages.stream(
          {
            model: MODEL,
            max_tokens: 2048, // short receptionist replies; caps cost per answer
            betas: ["server-side-fallback-2026-07-01"],
            fallbacks: "default",
            output_config: { effort: "low" },
            system: [{ type: "text", text: SYSTEM_BRIEF, cache_control: { type: "ephemeral" } }],
            messages,
          },
          { signal: req.signal },
        );
        for await (const event of s) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            wrote = true;
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        const final = await s.finalMessage();
        if (final.stop_reason === "refusal" && !wrote) controller.enqueue(encoder.encode(HANDOFF));
      } catch (err) {
        if (err instanceof Anthropic.RateLimitError) console.warn("[assistant] rate limited by API");
        else if (err instanceof Anthropic.APIError) console.error(`[assistant] API error ${err.status}:`, err.message);
        else if (!(err instanceof Error && err.name === "AbortError")) console.error("[assistant] stream failed:", err);
        if (!wrote) controller.enqueue(encoder.encode(HANDOFF));
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
}
