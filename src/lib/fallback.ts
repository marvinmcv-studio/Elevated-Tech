import { CATEGORIES, FAQ, PACKAGES, PROJECTS, caseHref } from "@/content/kb";

/**
 * Offline answers for the receptionist when the AI API is unavailable: a small keyword matcher
 * over the same data the site renders. Always ends with a next step.
 */
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const NEXT = "\n\nWant a fixed price for yours? Book a free call at /book/ or WhatsApp us: https://wa.me/59177165787";

export function fallbackAnswer(question: string): string {
  const q = norm(question);
  const has = (...w: string[]) => w.some((x) => q.includes(x));

  if (has("book", "call", "meeting", "llamada", "reunion", "agendar")) {
    return "Pick a time that suits you at /book/ (Google Meet, Zoom or a WhatsApp call, 20 minutes). You'll leave with a plan and a fixed price within 48 hours.";
  }
  if (has("price", "cost", "how much", "precio", "cuanto", "cuesta", "costo")) {
    const p = PACKAGES.map((x) => `**${x.name}** US$${x.price.USD.toLocaleString("en-US")} (${x.weeks}): ${x.promise}`).join("\n");
    return `${p}\nAI receptionists start at US$1,290 + US$69/month. Apps, CRMs and ERPs get a fixed quote after a 20-minute call. Full pricing: /process/` + NEXT;
  }
  if (has("long", "time", "weeks", "cuanto tiempo", "semanas", "plazo")) return FAQ[1].a + NEXT;
  for (const c of CATEGORIES) {
    const words = [c.id, c.tab, c.title].map(norm);
    if (words.some((w) => q.includes(w.split(" ")[0]))) {
      return `**${c.title} ${c.em}** ${c.outcome} ${c.price}, ${c.time.toLowerCase()}. See the work: ${c.path}` + NEXT;
    }
  }
  const sector = Object.entries(PROJECTS).filter(([, p]) => norm(`${p.sector} ${p.tags.join(" ")} ${p.name}`).split(/[^a-z0-9]+/).some((w) => w.length > 3 && q.includes(w)));
  if (has("restaurant", "food", "restaurante", "comida")) sector.push(...Object.entries(PROJECTS).filter(([, p]) => /restaurant|pizza|fast-food|bakery|beef/i.test(p.sector)));
  if (sector.length) {
    const list = [...new Map(sector).entries()].slice(0, 4).map(([slug, p]) => `- **${p.name}**: ${p.result} ${caseHref(slug)}`);
    return `Here's work that matches:\n${list.join("\n")}` + NEXT;
  }
  for (const f of FAQ) if (norm(f.q).split(" ").filter((w) => w.length > 4).some((w) => q.includes(w))) return f.a + NEXT;
  return "Good question for the team. They answer fast on WhatsApp, or book a free 20-minute call at /book/ and you'll leave with a plan." + NEXT;
}
