# Elevated Tech: agency website

One job: turn visitors into booked 20-minute calls. Next.js 15 (App Router), TypeScript and Tailwind v4, deployed to Cloudflare Workers with OpenNext. Bookings are stored in Cloudflare D1.

## Run it

```bash
npm install
cp .env.example .env.local   # fill in what you have
npm run dev                  # http://localhost:3000
```

Before pushing:

```bash
npm run typecheck && npm run lint && npm run build
```

End-to-end tests (5 screen sizes: no console errors, no horizontal overflow, tabs, AI widget, stubbed booking, legacy redirects):

```bash
npm run build && npm run test:e2e
```

## One data file

Everything a visitor reads comes from **`src/content/kb.ts`**: `STUDIO`, `CONTACT`, `HOURS`, `MEETING_TYPES`, `CATEGORIES`, `PROJECTS`, `PRICING` (packages, add-ons, care plans, currencies), `GUARANTEES`, `PROCESS`, `FAQ` and the shared copy. The pages, the AI receptionist's brief (`src/lib/brief.ts`), the offline fallback answers (`src/lib/fallback.ts`), the booking slots (`src/lib/slots.ts`) and the JSON-LD all read from it. Change a price or a project there and it changes everywhere.

## Pages

| Route | What |
| --- | --- |
| `/` | Home: hero, pains, offer, work tabs, process, guarantees, pricing teaser, FAQ, CTA |
| `/work/` | All work, grouped by service |
| `/work/{websites,stores,ai,apps,systems}/` | Case studies (problem → fix → result), each ending in “We want one like this” |
| `/process/` | How we work, `#pricing`, guarantees, FAQ, calculator |
| `/book/` | 4-step booking form, slots in the visitor's time zone |

Old `/es/...` and `/en/...` URLs are 308-redirected to the new pages by `src/middleware.ts`.

## APIs

- `GET /api/book/` lists taken slots. `POST /api/book/` validates, rate-limits (5 per 10 min per IP), blocks double-booking (the slot is the D1 primary key → 409), and posts to `BOOKING_WEBHOOK_URL` if set.
- `POST /api/assistant/` streams El-IAs' answer (Claude, key server-side only, 30 messages per 10 min per IP). Without `ANTHROPIC_API_KEY` it hands off, and the widget answers from the keyword fallback.

## Environment variables

| Variable | Where | What |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | build | Real domain. Defaults to the workers.dev URL. |
| `NEXT_PUBLIC_GA_ID` | build | GA4 ID. Empty disables analytics. |
| `BOOKING_WEBHOOK_URL` | Worker secret | Where each booking is sent so the team is notified. |
| `ANTHROPIC_API_KEY` | Worker secret | Turns on the live AI receptionist. |

```bash
npx wrangler secret put ANTHROPIC_API_KEY
```

## Deploy (Cloudflare)

- Worker `elevated-tech` → https://elevated-tech.marvinmcv.workers.dev
- D1 database `elevated-tech-bookings`, bound as `DB` (schema: `db/schema.sql`). Locally and in `next start` the app falls back to an in-memory store.

```bash
npm run deploy                      # opennextjs-cloudflare build + deploy
npm run preview                     # run the built Worker locally
npx wrangler d1 execute elevated-tech-bookings --remote --file=db/schema.sql   # first time only
```

## Project screenshots

`scripts/screenshots.cjs` captures every project URL in `kb.ts` into `public/assets/work/<slug>-{sm,xs}.webp` and lists them in `src/content/shots.json`. Projects without a shot get a typographic cover. It runs in GitHub Actions (`.github/workflows/screenshots.yml`) when `kb.ts` changes, or by hand.

## Launch checklist (placeholders)

Search the code for `TODO` to find each one.

- `CONTACT.email` is a placeholder (`hello@elevatedtech.example`).
- `STUDIO.slots` (6 new projects a month) needs confirming.
- Real domain → `NEXT_PUBLIC_SITE_URL`.
- `NEXT_PUBLIC_GA_ID`, `BOOKING_WEBHOOK_URL`, `ANTHROPIC_API_KEY`.
- Add-on prices added for the value maths need confirming: base site 2,900, copy 890, extra page 190, cinematic story 2,500, gift cards/events 690 (US$).
