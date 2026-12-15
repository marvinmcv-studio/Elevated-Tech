/**
 * KB: the single source of truth for the whole site.
 *
 * Every page, the AI receptionist's brief and the booking flow read from this file.
 * Adding a project = adding one object to PROJECTS and its slug to a category's `projects`.
 * All user-facing strings live here so a Spanish edition (/es/) can be added by translating
 * this file, not the templates.
 *
 * Copy rules (see README): outcome first, "we" voice, no jargon, no invented numbers,
 * no competitor or platform brand names, no exclamation marks or emoji in body copy.
 */

/* ───────────────────────── Studio ───────────────────────── */

export const STUDIO = {
  name: "Elevated Tech",
  /** Founder and team, for the "who's behind it" line. */
  founder: "Marvin",
  team: ["Marvin", "Daniel", "Alex"],
  city: "Santa Cruz, Bolivia",
  country: "Bolivia",
  /** New projects taken per month. Only say it if it's true. TODO(launch): confirm with Marvin. */
  slots: 6,
  oneLiner: "Websites, stores, apps, systems and AI that pay for themselves. Built in Santa Cruz, Bolivia, for businesses everywhere.",
  languages: "English or Spanish",
} as const;

export const CONTACT = {
  whatsapp: "59177165787",
  whatsappDisplay: "+591 7716 5787",
  /** TODO(launch): real company email once the domain is live. */
  email: "hello@elevatedtech.example",
  /** Optional live calendar (Cal.com / Google appointment page). Empty = use the built-in /book/ form. */
  calendarUrl: "",
  whatsappText: "Hi Elevated Tech, I'd like to talk about a project.",
} as const;

export const waLink = (text: string = CONTACT.whatsappText) =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;

/** Booking hours, in the team's time zone. */
export const HOURS = {
  timeZone: "America/La_Paz",
  /** UTC offset in minutes. Bolivia has no daylight saving time, so this is fixed. */
  utcOffsetMinutes: -240,
  label: "Mon–Fri, 9:00–18:00 (Bolivia time, UTC−4)",
  days: [1, 2, 3, 4, 5], // Monday..Friday
  start: 9, // first slot 9:00
  end: 18, // last slot ends 18:00
  slotMinutes: 30,
  daysAhead: 21,
  minNoticeHours: 12,
  callMinutes: 20,
} as const;

export const MEETING_TYPES = [
  { id: "meet", label: "Google Meet", note: "We send the link by email." },
  { id: "zoom", label: "Zoom", note: "We send the link by email." },
  { id: "whatsapp", label: "WhatsApp call", note: "We call the number you give us." },
] as const;
export type MeetingTypeId = (typeof MEETING_TYPES)[number]["id"];

/* ───────────────────────── Services ───────────────────────── */

export type CategoryId = "websites" | "stores" | "ai" | "apps" | "systems";

export type Category = {
  id: CategoryId;
  path: string;
  tab: string;
  title: string;
  em: string;
  pitch: string;
  for: string;
  outcome: string;
  gets: string[];
  price: string;
  time: string;
  projects: string[];
};

export const CATEGORIES: Category[] = [
  {
    id: "websites",
    path: "/work/websites/",
    tab: "Websites",
    title: "Websites",
    em: "that close.",
    pitch:
      "Your website is your best salesperson or your worst. Most are the worst: slow, vague, and they leave the customer to figure it out. We build the other kind. Fast, clear, and every page ends in one obvious next step.",
    for: "Businesses whose customers check them online before buying, and whose site is slow, dated, a PDF or just a social page.",
    outcome: "More enquiries from the same traffic.",
    gets: [
      "A site that loads fast and looks premium on every phone",
      "Copy written to sell, not to fill space",
      "Show up on Google Search and Google Maps",
      "Every enquiry lands on your WhatsApp, already written out",
      "Prices, menus and photos you change yourself",
    ],
    price: "From US$2,900",
    time: "Live in 2–3 weeks",
    projects: [
      "haras-la-alhambra",
      "fogo-de-chao",
      "helibol",
      "macororo",
      "rosario-travel",
      "isotek",
      "sccs-website",
      "acs-calvert",
      "fabrizio-19",
      "iker-torrico",
      "fabrizio",
    ],
  },
  {
    id: "stores",
    path: "/work/stores/",
    tab: "Online stores",
    title: "Online stores",
    em: "that sell while you sleep.",
    pitch:
      "Marketplaces and delivery apps take up to 30% of every sale and own your customer. Your own store keeps 100% of the money and every customer's number. We build stores people actually finish buying from.",
    for: "Shops, brands and distributors selling through marketplaces, delivery apps or WhatsApp chats who want to own the sale and the customer.",
    outcome: "Keep 100% of every sale.",
    gets: [
      "Catalog, cart and checkout built for thumbs",
      "Card payments or orders straight to WhatsApp",
      "Search that finds the product from a plain description",
      "Bundles, promos and countdowns for campaigns",
      "No commission on your sales. Ever.",
    ],
    price: "From US$3,800",
    time: "Live in 4–5 weeks",
    projects: ["sarumadi", "cosmet", "iri-cookies", "extracto-importado", "bencar", "sccs-store", "bolivia-fitness", "don-corte-fino"],
  },
  {
    id: "ai",
    path: "/work/ai/",
    tab: "AI & chatbots",
    title: "AI receptionists, chatbots & automations",
    em: "that never sleep.",
    pitch:
      "Every unanswered message is a customer who bought from someone else. An AI receptionist answers in seconds, in any language, at 3 a.m. It knows your prices, your stock and your hours, takes the order or the booking, and hands the warm ones to you.",
    for: "Restaurants, hotels, shops and sales teams drowning in the same questions on WhatsApp and losing orders when nobody answers fast.",
    outcome: "Every message answered in seconds. 24/7.",
    gets: [
      "An assistant trained on your business: menu, rooms, catalog, herd",
      "Answers in the customer's language",
      "Takes orders and bookings and sends them to WhatsApp",
      "Hands over to a human the moment it should",
      "Automations that move data between your tools while you sleep",
    ],
    price: "From US$1,290 + US$69/month",
    time: "Live in 1–2 weeks",
    projects: ["hattori", "haciendas-urucu", "hoteles-rosario", "chickens-kingdom", "bencar", "spc"],
  },
  {
    id: "apps",
    path: "/work/apps/",
    tab: "Mobile apps",
    title: "Mobile apps",
    em: "people keep.",
    pitch:
      "An app is only worth it if people open it twice. We design apps around one habit, the thing your customer already wants to do, and make it take three taps instead of ten. They install from the browser or the stores and work offline.",
    for: "Founders and businesses with a daily customer habit to own: training, bookings, walks, learning, loyalty.",
    outcome: "An app on your customer's home screen.",
    gets: [
      "iPhone and Android from one build",
      "Installs straight from your website, no store wait",
      "Works offline and sends updates",
      "Clickable prototype before a line of code",
      "Built to be used daily, not downloaded and forgotten",
    ],
    price: "Fixed quote after a 20-min call",
    time: "Prototype in 1–2 weeks",
    projects: ["fuerzaflow", "firuwalk", "bloom", "sccs-sis", "volt-lab"],
  },
  {
    id: "systems",
    path: "/work/systems/",
    tab: "CRMs & ERPs",
    title: "CRMs, ERPs & back offices",
    em: "built around your team.",
    pitch:
      "Off-the-shelf software makes your team work its way. Then you pay per seat, forever, for features nobody uses. We build the system your business actually runs on: orders, customers, stock, staff and reports, on the phones your team already has.",
    for: "Owners running the business on paper, spreadsheets and five apps, who find out how the day went the next morning.",
    outcome: "One place to run the business. From your phone.",
    gets: [
      "Orders, customers, stock and staff in one place",
      "Roles and permissions for every person",
      "The day's numbers sent to your WhatsApp",
      "Works on the phones your team already owns",
      "You own it. No per-seat fees.",
    ],
    price: "Fixed quote after a 20-min call",
    time: "First module in 3–5 weeks",
    projects: ["restobar-os", "zapi-piza", "sccs-student-os", "sccs-sis", "founders-ai", "pizza-rio"],
  },
];

/* ───────────────────────── Projects ───────────────────────── */

export type Project = {
  name: string;
  sector: string;
  url: string;
  tags: string[];
  problem: string;
  fix: string;
  steps: string[];
  result: string;
  /** Optional link to a longer write-up. */
  caseStudy?: string;
};

export const PROJECTS: Record<string, Project> = {
  "haras-la-alhambra": {
    name: "Haras La Alhambra",
    sector: "Equestrian · Santa Cruz",
    url: "https://haras-la-alhambra.vercel.app/",
    tags: ["Art direction", "Scroll film", "AI assistant", "Bilingual"],
    problem:
      "Thirty years of champion Arabian and Spanish horses, and nothing online that looked as good as the animals. Buyers, riders and parents all wanted different things and had no clear path to any of them.",
    fix: "A cinematic, bilingual site that plays a film through the letters of ALHAMBRA, gives every visitor their own path (bloodlines, riding school, events) and ends each one in a booked visit. “Spirit”, an AI assistant, answers questions at any hour.",
    steps: [
      "Mapped the four kinds of visitor and what each one needs to see to book a visit",
      "Art-directed the film and the type so the site feels as premium as the horses",
      "Wrote the copy in Spanish and English, chapter by chapter",
      "Trained Spirit on the bloodlines, lessons and services, then launched",
    ],
    result: "One site that sells horses, lessons and events, with an assistant that never misses a question.",
  },
  "fogo-de-chao": {
    name: "Fogo de Chão Ventura Sur",
    sector: "Restaurant · Santa Cruz",
    url: "https://fogo-de-chao-ventura-sur.vercel.app/es",
    tags: ["Restaurant", "Reservations", "6 languages", "CMS"],
    problem:
      "A churrascaria in a mall full of tourists, with a menu that only made sense if a waiter explained it. Reservations came by phone, in one language.",
    fix: "A warm, editorial site that explains the ritual before guests arrive: the cuts, the Market Table, the weekly specials. Reservations go straight to WhatsApp, in six languages.",
    steps: [
      "Photographed the experience as a story, from fire to table",
      "Wrote the menu so a first-timer understands it in one scroll",
      "Built WhatsApp reservations and a panel to update specials",
      "Translated into six languages for the tourist traffic",
    ],
    result: "Tourists book before they arrive and already know what to order.",
  },
  helibol: {
    name: "Helibol",
    sector: "Aviation · Bolivia",
    url: "https://helibol.vercel.app/es",
    tags: ["Corporate", "Fleet", "Bilingual", "Lead generation"],
    problem:
      "A helicopter operator flying since 1988, selling to mining companies, rescue teams and VIPs, with a site that didn't say any of that clearly.",
    fix: "A bold site organised by mission (energy and mining, MEDEVAC, firefighting, cargo, VIP) with the fleet, the safety record and a 24/7 emergency line one tap away.",
    steps: [
      "Split the offer by who's buying and why",
      "Put safety and 38 years of experience above the fold",
      "Built a fleet showcase and enquiry paths per mission",
      "Added a 24/7 emergency line on every page",
    ],
    result: "Every type of buyer finds their mission and the right contact in seconds.",
  },
  macororo: {
    name: "Macororó 16 | 17",
    sector: "Real estate · Santa Cruz",
    url: "https://macororo-16-17.vercel.app/",
    tags: ["Real estate", "3D scroll", "Unit explorer"],
    problem: "Two 37-floor towers to sell off-plan. Buyers can't walk through a building that isn't finished.",
    fix: "A launch site with a 3D scroll sequence and a live explorer of floors, availability, interiors and views, all on real photography.",
    steps: [
      "Turned the renders into a 3D scroll sequence",
      "Built a floor-by-floor explorer with live availability",
      "Added views and interiors for every level",
      "Every unit ends in a visit request",
    ],
    result: "Buyers tour the building from their phone and arrive knowing which unit they want.",
  },
  "rosario-travel": {
    name: "Rosario Travel",
    sector: "Travel · Andes",
    url: "https://rosario-travel.vercel.app/",
    tags: ["Booking engine", "AI concierge", "6 languages", "Team portal"],
    problem:
      "Private journeys across the Andes sold over long email threads. Every quote took days, and travellers drifted off to agencies that answered faster.",
    fix: "A scroll-driven film follows the route, journeys book with live departures, and Rosario AI plans trips in six languages. The team runs bookings, stays and leads from its own portal.",
    steps: [
      "Turned each journey into a bookable product with live departures",
      "Built a scroll film that sells the route",
      "Trained Rosario AI to plan trips in six languages",
      "Gave the team a portal for bookings, hotels and leads",
    ],
    result: "Travellers plan and book in one visit, in their own language.",
  },
  isotek: {
    name: "ISOTEK LATAM",
    sector: "Industrial engineering · LATAM",
    url: "https://isotek-amber.vercel.app/es",
    tags: ["B2B", "Portfolio", "CMS", "Bilingual"],
    problem: "An EPC company doing serious industrial work across Latin America, presented like a brochure from 2010.",
    fix: "A bilingual site drawn like a single-line electrical diagram, with the project portfolio up front and a content studio the team updates themselves.",
    steps: [
      "Built the visual language from their own engineering drawings",
      "Organised services by what the client needs built",
      "Put finished projects front and center",
      "Handed over a studio to publish projects and news",
    ],
    result: "Engineers and procurement teams see proof first, then ask for a quote.",
  },
  "sccs-website": {
    name: "Santa Cruz Cooperative School",
    sector: "School · Santa Cruz",
    url: "https://sccs-website-eight.vercel.app/",
    tags: ["Admissions", "Dual diploma", "Tour booking", "Site search"],
    problem: "Families couldn't find admissions, fees or what makes the school special on an old site.",
    fix: "A clear admissions site: the dual diploma explained, student life and clubs, admissions in three steps and a campus tour booked in two minutes.",
    steps: [
      "Mapped what a family needs to know before they apply",
      "Explained the U.S. and Bolivian diplomas side by side",
      "Built admissions in three steps, ending in a booked tour",
      "Added instant search across the whole site",
    ],
    result: "Families find admissions and book a tour without calling the office.",
  },
  "acs-calvert": {
    name: "ACS Calvert",
    sector: "School · La Paz",
    url: "https://acs-calvert.vercel.app/en",
    tags: ["School", "Bilingual", "Admissions", "Campus tour"],
    problem: "Seventy years of history and a unique campus, hidden behind links and PDFs.",
    fix: "A bilingual site that tells the school's story since 1955, shows the campus from KG3 to Grade 12 and goes straight to apply or book a tour, with shortcuts to PowerSchool and payments.",
    steps: [
      "Told the school's story from 1955 to today",
      "Built a campus tour, level by level",
      "Put apply and book-a-tour one tap away on every page",
      "Added the shortcuts families use daily: PowerSchool and payments",
    ],
    result: "Families see the school before they visit, and the next step is always one tap away.",
  },
  "fabrizio-19": {
    name: "Fabrizio Saunero · No. 19",
    sector: "College portfolio · La Paz",
    url: "https://fabrizio-saunero-2.vercel.app/",
    tags: ["Portfolio", "Chapters", "Match footage", "English"],
    problem: "A student-athlete with a lot to tell and only an application form to tell it.",
    fix: "A cinematic portfolio in chapters, with match footage, real photos and achievements in numbers, written in English for admissions officers.",
    steps: [
      "Turned his story into chapters an admissions officer reads in minutes",
      "Cut match footage and photos into the story",
      "Animated the achievements as numbers",
      "Wrote it in English for admissions",
    ],
    result: "His application comes with a story admissions officers can watch, not just read.",
  },
  "iker-torrico": {
    name: "Iker Torrico",
    sector: "College portfolio · La Paz",
    url: "https://ikertorrico-portfolio.vercel.app/",
    tags: ["Portfolio", "Achievements library", "Motion", "English"],
    problem: "Athlete, musician and entrepreneur: too much for a 650-word essay.",
    fix: "A portfolio that shows every side, from basketball to guitar, with a library of real awards and projects.",
    steps: [
      "Sorted his life into four sides: sports, service, business and music",
      "Built a library of achievements with the real awards",
      "Added motion that keeps the reader scrolling",
      "Wrote it in English for admissions",
    ],
    result: "Admissions see the whole person, not just the essay.",
  },
  fabrizio: {
    name: "Fabrizio Saunero",
    sector: "College portfolio · La Paz",
    url: "https://fabrizios.vercel.app/",
    tags: ["Portfolio", "Editorial", "Timeline", "English"],
    problem: "A versatile profile (sports, service, business) that was hard to fit on one page.",
    fix: "A second, editorial edition with a gallery of honors and a timeline of experiences.",
    steps: [
      "Designed an editorial layout around his photos",
      "Built a gallery of honors",
      "Laid out his experience as a timeline",
      "Wrote it in English for admissions",
    ],
    result: "Every side of him on one page, in the order that tells the story.",
  },
  sarumadi: {
    name: "Sarumadi",
    sector: "Hardware store · Santa Cruz",
    url: "https://sarumadi-srl.vercel.app/",
    tags: ["E-commerce", "500 products", "AI shopping assistant", "WhatsApp orders"],
    problem:
      "500 tools from a dozen brands, and customers who know the job, not the part number. They called, waited, and often gave up.",
    fix: "An online store where shoppers search by department and brand, or just describe the job to an AI assistant that finds the right product. The cart goes to WhatsApp as a ready order.",
    steps: [
      "Structured 500 products by department and brand",
      "Trained an assistant to match a plain description to the right tool",
      "Turned the cart into a WhatsApp order with totals",
      "Added showroom visit booking for big purchases",
    ],
    result: "Customers find the right tool without calling, and orders arrive already written out.",
  },
  cosmet: {
    name: "Cosmet",
    sector: "Luxury beauty · Bolivia",
    url: "https://cosmet-sable.vercel.app/",
    tags: ["E-commerce", "Luxury", "Catalog", "Appointments"],
    problem: "Selling Chanel, Dior and Guerlain since 1975, but the website felt nothing like the stores.",
    fix: "A luxury store with 60+ houses, new arrivals, gift sets and in-store appointments across three cities, designed to feel like walking into the boutique.",
    steps: [
      "Designed an editorial look that matches the brands it sells",
      "Built the catalog by house, category and gift set",
      "Added in-store appointment booking in three cities",
      "Made new arrivals easy for the team to publish",
    ],
    result: "The online store feels as premium as the counter, and it books appointments.",
  },
  "iri-cookies": {
    name: "IriCookies",
    sector: "Bakery · Santa Cruz",
    url: "https://iri-cookies.vercel.app/",
    tags: ["E-commerce", "Build-a-box", "Scheduling", "WhatsApp"],
    problem: "Every order was a WhatsApp back-and-forth: which flavours, how many, what day, what time. Twenty messages per box.",
    fix: "A shop where customers build a box of 6 or 12, pick the day and time, and send one confirmed order to WhatsApp.",
    steps: [
      "Turned the flavour list into a build-a-box picker",
      "Added day and time slots for pickup or delivery",
      "Sent the finished box to WhatsApp as one message",
      "Kept the brand loud: pink, black and fun",
    ],
    result: "One message per order instead of twenty.",
  },
  "extracto-importado": {
    name: "Extracto Importado",
    sector: "Fragrance · Bolivia",
    url: "https://extracto-importado-beryl.vercel.app/",
    tags: ["E-commerce", "Black Friday", "Bundles", "AI assistant"],
    problem: "156 fragrances and one big selling window: Black Friday. Customers couldn't smell them online and didn't know which to pick.",
    fix: "A store built for the campaign: clear pricing, bundles of two and four, free shipping to all nine departments, and an assistant that picks the right scent from what you like.",
    steps: [
      "Built the catalog around one clear price",
      "Created bundles that raise the order value",
      "Added a scent-finder assistant",
      "Launched with free nationwide shipping for the campaign",
    ],
    result: "A store ready for its biggest week of the year, with an assistant doing the nose's job.",
  },
  bencar: {
    name: "Bencar",
    sector: "Apple reseller · Bolivia",
    url: "https://bencar-store.vercel.app/",
    tags: ["E-commerce", "3D motion", "AI receptionist", "WhatsApp checkout"],
    problem:
      "Selling Apple products next to the official store means looking just as premium, and answering every “is it original?” and “do you have it in blue?” instantly.",
    fix: "A 3D logo opens the site, the iPhone plays as you scroll, product pages turn through every angle and colour, and Kleber, an AI receptionist, answers from the live catalog. The bag goes to WhatsApp with totals in dollars and bolivianos.",
    steps: [
      "Built a 3D and scroll experience that matches Apple's standard",
      "Showed every angle and colour on product pages",
      "Trained Kleber on the full catalog and policies",
      "Sent the bag to WhatsApp with both currencies",
    ],
    result: "A store that looks the part and answers every question before the customer asks twice.",
  },
  "sccs-store": {
    name: "SCCS Store",
    sector: "School store · Santa Cruz",
    url: "https://sccs-store-app.vercel.app/",
    tags: ["E-commerce", "Kits", "Pickup"],
    problem: "Back-to-school week meant lines, wrong sizes and parents guessing what their kid needed.",
    fix: "The official school store: families shop by grade, buy discounted kits and pick up at school.",
    steps: [
      "Organised the catalog by grade level",
      "Bundled uniforms into discounted kits",
      "Set up pickup at school instead of shipping",
      "Designed it in the school's colours",
    ],
    result: "Parents order the right kit in minutes and skip the line.",
  },
  "bolivia-fitness": {
    name: "Bolivia Fitness",
    sector: "Supplements · 7 cities",
    url: "https://bolivia-fitness.vercel.app/",
    tags: ["E-commerce", "AI coach", "Campaigns", "CRM"],
    problem: "An official distributor in seven cities, competing with fakes and with sellers on social media.",
    fix: "A full store with a Black Friday campaign and countdown, a branch finder, nationwide shipping, and LeonIA, a free AI coach that builds a training plan and recommends supplements.",
    steps: [
      "Built the catalog by category and goal",
      "Added a campaign page with a live countdown",
      "Trained LeonIA to build plans and recommend products",
      "Connected branches and shipping in seven cities",
    ],
    result: "The AI coach gives value first, then recommends what to buy.",
  },
  "don-corte-fino": {
    name: "Don Corte Fino",
    sector: "Premium beef · Santa Cruz",
    url: "https://new-don-corte-fino.vercel.app/en",
    tags: ["E-commerce", "Brand story", "Cut guide", "WhatsApp ordering"],
    problem: "A new breed (Wagyu × Angus) that nobody had heard of, at a premium price.",
    fix: "A brand site and shop that explains Wangus, guides you through every cut, sells signature boxes and takes orders on WhatsApp with delivery across the city.",
    steps: [
      "Told the breed's story so the price makes sense",
      "Built an interactive cut guide",
      "Created signature boxes as easy first orders",
      "Set up WhatsApp ordering with city delivery",
    ],
    result: "Customers understand why it costs more, and order anyway.",
  },
  hattori: {
    name: "Hattori",
    sector: "Nikkei restaurant · Santa Cruz",
    url: "https://hattori-rose.vercel.app/",
    tags: ["AI ordering", "WhatsApp", "Menu", "Art direction"],
    problem: "Orders came in by WhatsApp at the busiest hour, when nobody had time to answer. Slow replies meant lost orders.",
    fix: "HattorIA, an ordering assistant, takes the full order on the website, suggests combos for the group size and sends it straight to the kitchen's WhatsApp. The menu is laid out like a card deck with real photos and prices.",
    steps: [
      "Photographed and priced the full menu",
      "Designed the menu as a card deck you swipe through",
      "Trained HattorIA on the menu, combos and delivery zones",
      "Connected finished orders to the kitchen's WhatsApp",
    ],
    result: "Orders get taken at peak hour without a person typing a word.",
  },
  "haciendas-urucu": {
    name: "Haciendas Urucú",
    sector: "Cattle genetics · Bolivia",
    url: "https://haciendas-urucu.vercel.app/es/",
    tags: ["AI assistant", "Herd catalog", "3 languages", "WhatsApp"],
    problem: "Buyers from Brazil, Paraguay and Bolivia asked the same questions about every animal, in three languages, at all hours.",
    fix: "A site that shows the herd, award-winning genetics and upcoming auctions, with an AI assistant that knows every animal on the site and connects buyers to sales on WhatsApp.",
    steps: [
      "Built a herd catalog with genetics and results",
      "Listed auctions and shows with dates",
      "Trained the assistant on every animal, in three languages",
      "Handed qualified buyers to sales on WhatsApp",
    ],
    result: "Every buyer question answered instantly. The sales team only talks to serious buyers.",
  },
  "hoteles-rosario": {
    name: "Hoteles Rosario",
    sector: "Hotels · Andes",
    url: "https://rosario-hotels.vercel.app/",
    tags: ["AI concierge", "Hotel booking", "Admin panel"],
    problem: "Four hotels, three cities, and guests asking about rooms, prices and transfers around the clock.",
    fix: "Guests check live availability and book online or on WhatsApp. Rosar-IA answers as a 24/7 concierge, and staff run bookings, arrivals and occupancy from an admin panel.",
    steps: [
      "Built live availability and pricing for four hotels",
      "Trained Rosar-IA on rooms, policies and the area",
      "Added WhatsApp booking for guests who prefer to chat",
      "Gave staff an admin panel with an occupancy calendar",
    ],
    result: "A concierge that never sleeps and a front desk that sees every booking in one place.",
  },
  "chickens-kingdom": {
    name: "Chicken's Kingdom",
    sector: "Fast-food chain · 14 branches",
    url: "https://chickens-kingdom.vercel.app/",
    tags: ["Online ordering", "AI assistant", "Promotions", "WhatsApp"],
    problem: "14 branches and one phone line. Customers didn't know which branch was open or which promo was on.",
    fix: "Combos and weekly promos up front, a live “open now” count, a branch picker for delivery or pickup, and Pollit-IA, an assistant that builds the order and sends it to the right branch's WhatsApp.",
    steps: [
      "Put the week's promos where the eye lands first",
      "Built a branch picker with live opening status",
      "Trained Pollit-IA to build orders from a chat",
      "Routed each order to the right branch",
    ],
    result: "The right order reaches the right branch, without anyone answering the phone.",
  },
  spc: {
    name: "SPC Impresores",
    sector: "Printing · Bolivia",
    url: "https://spc-3-0.vercel.app/",
    tags: ["B2B", "Quoting flow", "AI assistant"],
    problem: "Every print job is custom, so every enquiry started with ten questions before a quote was possible.",
    fix: "A services catalog, a step-by-step process and an on-site assistant that gathers the job details and sends a ready-to-quote request to WhatsApp.",
    steps: [
      "Organised services by industry: food, pharma, books",
      "Explained the process step by step",
      "Trained the assistant to collect quote details",
      "Sent complete requests to the sales team",
    ],
    result: "Quotes start with all the details, not ten questions.",
  },
  "pizza-rio": {
    name: "Pizza Río",
    sector: "Pizza chain · 21 branches",
    url: "https://pizza-rio-orpin.vercel.app/",
    tags: ["Online ordering", "AI assistant", "Admin & reports"],
    problem: "21 branches, daily promos, and no single view of what was selling where.",
    fix: "An ordering site with daily promos, a branch picker and Rio-IA for ordering, plus a private admin with reports.",
    steps: [
      "Built a promo carousel the team updates daily",
      "Added a branch picker for delivery or pickup",
      "Trained Rio-IA to take orders",
      "Built an admin with sales reports",
    ],
    result: "Customers order in a chat, and the owners see the numbers in one place.",
  },
  fuerzaflow: {
    name: "FuerzaFlow",
    sector: "Fitness app · 6 languages",
    url: "https://fuerzaflow.vercel.app/",
    tags: ["App", "AI coach", "Offline", "6 languages"],
    problem: "Strength programs are written for perfect weeks. Real weeks have bad sleep, missed days and a hotel gym.",
    fix: "An AI strength coach that builds the program around your days and equipment, adjusts every workout to how you feel, and tracks macros from a photo. It installs from the browser and works offline.",
    steps: [
      "Designed the app around one daily habit: today's workout",
      "Built the AI that adapts sessions to how you feel",
      "Added macro tracking from a food photo",
      "Shipped it installable, offline, in six languages",
    ],
    result: "A coach in your pocket that changes the plan when life does.",
  },
  firuwalk: {
    name: "FiruWalk",
    sector: "Pet marketplace · Santa Cruz",
    url: "https://firu-walk.vercel.app/",
    tags: ["App", "Marketplace", "Live GPS", "QR payments"],
    problem: "Owners didn't trust strangers with their dog. Walkers had no way to prove they'd done the walk.",
    fix: "Owners book recurring walks with verified walkers, follow each walk on live GPS, get a photo report at the end and pay by QR. Walkers get their own sign-up and dashboard.",
    steps: [
      "Designed trust first: verified walkers and live GPS",
      "Built recurring booking for owners",
      "Added photo reports and QR payment",
      "Gave walkers their own app and dashboard",
    ],
    result: "Owners watch the walk live. Trust is built into the product.",
  },
  bloom: {
    name: "Bloom",
    sector: "Habit app",
    url: "https://bloom-habits-two.vercel.app/",
    tags: ["App", "React Native", "Gamification", "Character design"],
    problem: "Habit apps get deleted in a week because they feel like homework.",
    fix: "A friendly habit tracker where a little companion grows every time you show up. Cross-platform with Expo and React Native.",
    steps: [
      "Designed a companion character people care about",
      "Kept each routine to a few minutes a day",
      "Built it once for iPhone, Android and web",
      "Made progress visible every single day",
    ],
    result: "People come back for the character, and the habit sticks.",
  },
  "sccs-sis": {
    name: "SCCS SIS",
    sector: "School system · Santa Cruz",
    url: "https://sccs-sis.vercel.app/?source=pwa",
    tags: ["Student system", "Gradebook", "Google Classroom", "Installable app"],
    problem: "Records, grades and family messages lived in five tools for two diplomas, the U.S. one and the Bolivian one.",
    fix: "One student information system for records, grades, Google Classroom and family communication, in English and Spanish, installable on any phone, with search in under 72 ms.",
    steps: [
      "Mapped how both diplomas track students",
      "Connected Google Classroom grades",
      "Built bilingual family communication",
      "Made it installable and fast on any phone",
    ],
    result: "Every student in one place, for teachers and families.",
  },
  "volt-lab": {
    name: "Volt Lab",
    sector: "EdTech game",
    url: "https://volt-lab-five.vercel.app/",
    tags: ["Game", "3D", "Classrooms"],
    problem: "Kids want to build gadgets, but a real Arduino kit is expensive, fiddly and easy to break.",
    fix: "A game where kids snap code blocks together and wire LEDs, buttons and motors on a 3D breadboard through 18 missions. Teachers create classes and track progress.",
    steps: [
      "Designed 18 missions across 6 worlds",
      "Built a 3D breadboard that behaves like the real one",
      "Added stars, XP and robot parts as rewards",
      "Gave teachers classes, homework and progress",
    ],
    result: "Kids learn real electronics without a single broken part.",
  },
  "restobar-os": {
    name: "RestoBar OS",
    sector: "Restaurant ERP · Bolivia",
    url: "https://restobar-os.vercel.app/",
    tags: ["ERP", "POS", "Kitchen display", "Roles"],
    problem: "Paper tickets, a kitchen that loses orders at peak hour, and an owner who finds out how the day went the next morning.",
    fix: "A restaurant operating system: waiters take orders on their own phones, each ticket goes to its kitchen station with a timer, invoicing is built in, and the day's close goes to the owner on WhatsApp.",
    steps: [
      "Watched a real service to find where orders get lost",
      "Built ordering on the waiters' own phones",
      "Routed tickets to each station with timers",
      "Sent the day's close to the owner's WhatsApp",
    ],
    result: "The owner runs the restaurant from their phone, even when they're not there.",
  },
  "zapi-piza": {
    name: "Zapi Piza",
    sector: "Pizza chain · 9 branches",
    url: "https://zapi-piza.vercel.app/",
    tags: ["Back office", "CRM", "Live orders", "AI assistant"],
    problem: "Orders from the website, WhatsApp and the phone, tracked in three places, and no record of who the customers were.",
    fix: "A site and back office: customers order through Zapi-IA, staff get a live orders board, manual orders, a customer CRM and an 86 list for sold-out items.",
    steps: [
      "Put every order channel on one live board",
      "Built a CRM that remembers every customer",
      "Added an 86 list so sold-out items disappear",
      "Trained Zapi-IA to take orders",
    ],
    result: "One board for every order, and a customer list the business owns.",
  },
  "sccs-student-os": {
    name: "SCCS Student OS",
    sector: "School staff system",
    url: "https://sccs-student-os.vercel.app/welcome",
    tags: ["Dashboard", "Learning support", "Bilingual"],
    problem: "Discipline, learning support and behavior tracked in spreadsheets, and accommodations lost between teachers.",
    fix: "One calm, bilingual workspace where accommodations travel with the student and a referral goes from the morning dashboard to a compliant record in under a minute.",
    steps: [
      "Mapped every referral and support process",
      "Built a morning dashboard for staff",
      "Made accommodations follow each student",
      "Kept every record compliant by default",
    ],
    result: "A referral takes under a minute, and nothing gets lost.",
  },
  "founders-ai": {
    name: "Founders AI",
    sector: "Data platform · LATAM",
    url: "https://founders-ai-bice.vercel.app/",
    tags: ["SaaS", "Data", "Search", "API"],
    problem: "Investors in Latin America had no single place to see which startups and founders were moving.",
    fix: "An intelligence platform with live data on companies, founders, investors and deals, with search, signals and an API, plus the marketing site, docs and status page.",
    steps: [
      "Designed the data model for companies, people and deals",
      "Built search and signals",
      "Opened an API for partners",
      "Launched the site, docs and status page",
    ],
    result: "One place to spot the next founders before anyone else.",
  },
};

/** AI assistants we've shipped and that are answering on live sites. AI_COUNT = ASSISTANTS.length. */
export const ASSISTANTS: { name: string; project: string; does: string }[] = [
  { name: "HattorIA", project: "hattori", does: "Takes the full order, suggests combos for the group and sends it to the kitchen's WhatsApp." },
  { name: "Kleber", project: "bencar", does: "Answers “is it original?” and “do you have it in blue?” from the live catalog." },
  { name: "Rosar-IA", project: "hoteles-rosario", does: "A 24/7 concierge for four hotels: rooms, prices and transfers." },
  { name: "Pollit-IA", project: "chickens-kingdom", does: "Builds the order in a chat and sends it to the right branch." },
  { name: "Rio-IA", project: "pizza-rio", does: "Takes orders for a 21-branch pizza chain." },
  { name: "Zapi-IA", project: "zapi-piza", does: "Takes orders straight onto the kitchen's live board." },
  { name: "LeonIA", project: "bolivia-fitness", does: "Builds a free training plan, then recommends what to buy." },
  { name: "Spirit", project: "haras-la-alhambra", does: "Answers questions about bloodlines, lessons and visits at any hour." },
  { name: "Rosario AI", project: "rosario-travel", does: "Plans private Andes journeys in six languages." },
  { name: "Urucú assistant", project: "haciendas-urucu", does: "Knows every animal in the herd, in three languages, and hands serious buyers to sales." },
  { name: "Sarumadi assistant", project: "sarumadi", does: "Finds the right tool from a plain description of the job." },
  { name: "Scent finder", project: "extracto-importado", does: "Picks a fragrance from the ones you already like." },
  { name: "SPC quote assistant", project: "spc", does: "Collects the job details and sends a ready-to-quote request." },
  { name: "FuerzaFlow coach", project: "fuerzaflow", does: "Adapts every workout to how you slept and how you feel." },
];

export const PROJECT_COUNT = Object.keys(PROJECTS).length;
export const AI_COUNT = ASSISTANTS.length;

/* ───────────────────────── Pricing ───────────────────────── */

export type CurrencyId = "USD" | "CAD" | "MXN" | "GBP" | "EUR" | "AUD";
export const CURRENCIES: { id: CurrencyId; label: string; symbol: string; factor: number }[] = [
  { id: "USD", label: "US$", symbol: "US$", factor: 1 },
  { id: "CAD", label: "CA$", symbol: "CA$", factor: 1.35 },
  { id: "MXN", label: "MX$", symbol: "MX$", factor: 8.3 },
  { id: "GBP", label: "£", symbol: "£", factor: 0.82 },
  { id: "EUR", label: "€", symbol: "€", factor: 0.92 },
  { id: "AUD", label: "A$", symbol: "A$", factor: 1.5 },
];

/** Add-ons, priced in US$. `monthly` is an extra monthly fee on top of the one-off price. */
export const ADDONS = {
  site: { label: "Website, up to 5 pages", price: 2900, listed: false },
  store: { label: "Online store & ordering", price: 1900, listed: true },
  booking: { label: "Online booking + deposits", price: 1200, listed: true },
  aiSite: { label: "AI assistant (website)", price: 1290, monthly: 69, listed: true },
  aiWhatsapp: { label: "AI WhatsApp bot", price: 1900, monthly: 149, listed: true },
  app: { label: "Installable app", price: 690, listed: true },
  panel: { label: "Edit-it-yourself panel", price: 790, listed: true },
  seo: { label: "Local SEO + Google profile", price: 690, listed: true },
  language: { label: "Extra language", price: 390, listed: true },
  brand: { label: "Brand identity", price: 1900, listed: true },
  copy: { label: "Copy written for you", price: 890, listed: true },
  page: { label: "Extra page", price: 190, listed: true },
  film: { label: "Cinematic story (scroll film)", price: 2500, listed: true },
  extras: { label: "Gift cards, events & group enquiries", price: 690, listed: true },
} as const;
export type AddonId = keyof typeof ADDONS;

export const CARE_PLANS = {
  basic: { label: "Basic Care", monthly: 129, detail: "" },
  pro: { label: "Pro Care", monthly: 249, detail: "3 h of changes, monthly report, priority WhatsApp" },
  growth: { label: "Growth Partner", monthly: 449, detail: "6 h a month, ongoing improvements, a new promo page monthly" },
} as const;
export const HOURLY_RATE = 95;

/** Free with packages, never sold separately. Value shown crossed out. */
export const BONUSES = {
  qrkit: { name: "QR kit", value: 250, d: "Print-ready cards and stickers for counters, rooms, tables or reception that open your site, booking and reviews." },
  launch: { name: "Launch promo pack", value: 450, d: "10 ready-to-post graphics and captions that announce your new site, ordering and booking." },
  switch: { name: "Go-direct kit", value: 350, d: "Inserts, emails and a short script that move repeat customers from apps and booking sites to buying from you direct." },
  calls: { name: "Growth calls", value: 600, d: "Three one-hour strategy calls in your first six months, to turn the numbers into more customers." },
} as const;
export type BonusId = keyof typeof BONUSES;

export type Package = {
  id: "presence" | "fullhouse" | "flagship";
  name: string;
  promise: string;
  /** Price per currency. US$ is the base; local prices are set by hand, not converted. */
  price: Record<CurrencyId, number>;
  weeks: string;
  featured?: boolean;
  badge?: string;
  for: string;
  highlights: string[];
  /** What's inside, used to compute the "bought separately" value. */
  includes: [AddonId, number][];
  care: { plan: keyof typeof CARE_PLANS; months: number; aiMonths?: number };
  careLabel: string;
  bonuses: BonusId[];
  /** Case study that shows this package. */
  example: { slug: string; service: CategoryId };
};

export const PACKAGES: Package[] = [
  {
    id: "presence",
    name: "Presence",
    promise: "Get found. Get chosen.",
    price: { USD: 2900, CAD: 3900, MXN: 24900, GBP: 2400, EUR: 2700, AUD: 4400 },
    weeks: "2–3 weeks",
    for: "New businesses, and anyone whose website is out of date, a PDF or a social media page.",
    highlights: [
      "A fast site that looks great on every phone",
      "Prices, menus or listings you update yourself",
      "Show up on Google Search and Google Maps",
      "Enquiries and bookings straight to your phone",
      "QR codes that turn happy customers into Google reviews",
    ],
    includes: [
      ["site", 1],
      ["panel", 1],
      ["seo", 1],
    ],
    care: { plan: "basic", months: 1 },
    careLabel: "1 month of care",
    bonuses: ["qrkit"],
    example: { slug: "helibol", service: "websites" },
  },
  {
    id: "fullhouse",
    name: "Full House",
    promise: "Fully booked. Keep 100% of every sale.",
    price: { USD: 5900, CAD: 7900, MXN: 49900, GBP: 4900, EUR: 5400, AUD: 8900 },
    weeks: "4–5 weeks",
    featured: true,
    badge: "Most popular · Best value",
    for: "Hotels, restaurants, travel agencies, schools and clinics that take bookings, orders or enrolments.",
    highlights: [
      "Everything in Presence",
      "Online bookings, orders or enrolments with card payments",
      "Deposits and reminders that stop no-shows",
      "Copy written for you, ready for Google",
      "A second language and 3 extra pages",
    ],
    includes: [
      ["site", 1],
      ["panel", 1],
      ["seo", 1],
      ["store", 1],
      ["booking", 1],
      ["copy", 1],
      ["language", 1],
      ["page", 3],
    ],
    care: { plan: "pro", months: 3 },
    careLabel: "3 months of Pro care",
    bonuses: ["qrkit", "launch", "switch"],
    example: { slug: "fogo-de-chao", service: "websites" },
  },
  {
    id: "flagship",
    name: "Flagship",
    promise: "Become the name everyone talks about.",
    price: { USD: 11900, CAD: 15900, MXN: 99900, GBP: 9900, EUR: 10900, AUD: 17900 },
    weeks: "7–9 weeks",
    for: "Hotels, destination venues, schools, groups and brands that want to lead their category.",
    highlights: [
      "Everything in Full House",
      "A cinematic site that tells your story",
      "An AI assistant that answers customers 24/7",
      "Gift cards, events and group enquiries",
      "A full brand identity, 3 languages and an installable app",
    ],
    includes: [
      ["site", 1],
      ["panel", 1],
      ["seo", 1],
      ["store", 1],
      ["booking", 1],
      ["copy", 1],
      ["language", 2],
      ["page", 3],
      ["film", 1],
      ["aiSite", 1],
      ["extras", 1],
      ["brand", 1],
      ["app", 1],
    ],
    care: { plan: "pro", months: 6, aiMonths: 3 },
    careLabel: "6 months of Pro care + 3 months of AI usage",
    bonuses: ["qrkit", "launch", "switch", "calls"],
    example: { slug: "haras-la-alhambra", service: "websites" },
  },
];

export const PRICING = {
  note: "Prices are in US$. Other markets (Canada, Mexico, the UK, Europe, Australia) are priced in their own currency.",
  custom: "Custom mobile apps, CRMs, ERPs and automations get a fixed quote after a 20-minute call. Fixed price, agreed before any work starts.",
  payment: "Pay in your own currency by card or bank transfer, in installments.",
  noRefunds: "No refunds. The guarantees below are the risk reversal: we fix it until it works.",
};

/* ───────────────────────── Guarantees, process, FAQ ───────────────────────── */

export const GUARANTEES: { t: string; d: string }[] = [
  {
    t: "The Love-It Guarantee",
    d: "You see and approve your homepage design before we build the rest. If you don't love it after two rounds of changes, we start a fresh design from scratch at no cost, and add a free upgrade on top: an extra page or a month of care, your pick.",
  },
  {
    t: "The On-Time Guarantee",
    d: "We agree on a launch date before we start. If we miss it for reasons on our side, you get a month of care free for every week we're late.",
  },
  {
    t: "The Full-House Promise",
    d: "On Full House and Flagship: if, 90 days after launch, the site isn't bringing you more direct bookings, orders or enquiries than before, we keep working on it for free, for up to 90 more days, until it is. Your part: link the site from your Google profile and social media, and put the QR kit where customers see it.",
  },
  {
    t: "Yours, forever",
    d: "No lock-in and no cut of your sales. The site, the domain, the code and your customer list belong to you, even if we stop working together.",
  },
];

export const PROCESS: { n: string; t: string; time: string; d: string; you: string }[] = [
  {
    n: "01",
    t: "Free 20-minute call",
    time: "Day 1",
    d: "We talk about your business, your customers and where you're losing money today. You leave with a plan, even if we never work together.",
    you: "20 minutes and your honest numbers.",
  },
  {
    n: "02",
    t: "Plan & fixed price",
    time: "Within 48 h",
    d: "You get a written plan: what we build, what it costs, when it launches. One fixed price. No hourly surprises.",
    you: "A yes, or questions.",
  },
  {
    n: "03",
    t: "Design you can click",
    time: "Week 1–2",
    d: "A clickable design on your phone before any code. We change it until it feels obvious to your customers.",
    you: "Feedback. Two rounds is usually enough.",
  },
  {
    n: "04",
    t: "Build & train the AI",
    time: "Week 2–5",
    d: "Fast code, real content, payments, WhatsApp, and an AI assistant trained on your business. Tested on real phones, in every language.",
    you: "Photos, prices and logins. We chase the rest.",
  },
  {
    n: "05",
    t: "Launch & grow",
    time: "Launch day →",
    d: "Go live, connect Google, watch what visitors actually do, and keep fixing what makes you money.",
    you: "Nothing. Answer the new customers.",
  },
];

export const FAQ: { q: string; a: string }[] = [
  {
    q: "How much does a website cost?",
    a: "Presence starts at US$2,900, Full House (store or bookings with payments) is US$5,900, Flagship is US$11,900. Apps, CRMs and ERPs get a fixed quote after a 20-minute call.",
  },
  {
    q: "How long does it take?",
    a: "A website is live in 2–3 weeks. A store or booking site in 4–5. A flagship in 7–9. An AI receptionist on an existing site in 1–2 weeks.",
  },
  {
    q: `Do you work outside ${STUDIO.country}?`,
    a: "Yes. Clients in the US, Canada, Mexico, the UK, Europe and Australia. Calls on Google Meet, Zoom or WhatsApp, in English or Spanish, in your time zone.",
  },
  {
    q: "What does the AI receptionist actually do?",
    a: "It answers your customers on your website or WhatsApp in seconds, in their language, using your real prices, stock and hours. It takes orders and bookings and hands the conversation to you when it should.",
  },
  { q: "Who owns the site?", a: "You do. Code, domain, content and customer data." },
  { q: "Can I pay in installments?", a: "Yes. In your own currency, by card or bank transfer." },
];

/* ───────────────────────── Page copy ───────────────────────── */

export const COPY = {
  heroWords: {
    what: ["websites", "online stores", "AI automations", "chatbots", "AI receptionists", "mobile apps", "CRMs", "ERPs", "booking systems"],
    does: ["sell.", "convert.", "think.", "book.", "scale.", "never sleep.", "get paid.", "grow."],
  },
  heroChips: ["New order · Hattori", "Booking confirmed ✓", "AI replied in 3 s"],
  manifesto:
    "You don't need a prettier website. You need more customers. Every slow page, every unanswered message and every confusing checkout is money walking to your competitor. We find where it leaks, then build the thing that plugs it.",
  ctaSub: "Book a free 20-minute call. You'll leave with a plan to get more customers from your website, even if we never work together.",
  ctaFine: "Google Meet · Zoom · WhatsApp · English or Spanish",
  pains: [
    { n: "75%", t: "judge you by your website", d: "Three in four people judge a business's credibility by its website. A dated one quietly sends them to a competitor." },
    { n: "53%", t: "leave a slow site", d: "More than half of mobile visitors leave a page that takes over three seconds to load." },
    { n: "15–30%", t: "to the middlemen", d: "Delivery apps, booking sites and marketplaces keep 15–30% of every order or booking." },
  ],
  painsFooter: "None of this needs a bigger team. It needs a website built to sell.",
  truths: [
    {
      t: "A pretty site isn't a profitable one.",
      d: "Visitors decide in about three seconds whether to stay. Speed, one clear message and one obvious next step beat any animation. We design the money path first, then make it beautiful.",
    },
    {
      t: "Speed of reply is the sale.",
      d: "The business that answers first usually wins the customer. That's why every build can come with an AI receptionist: it answers in seconds and hands you the warm ones.",
    },
    {
      t: "Own your customers.",
      d: "Marketplaces and delivery apps rent you customers and keep a cut of every sale. A store and a customer list you own pay you back every month, forever.",
    },
  ],
  comparison: {
    cols: ["Do it yourself", "All-in-one platform", "Typical agency", `${STUDIO.name} Full House`],
    rows: [
      ["Upfront", "Your nights and weekends", "$0–$1,000 setup", "$8,000–$25,000", "US$5,900"],
      ["Every month", "$16–$60", "$159–$499", "$100–$500", "3 months included, then from $249"],
      ["Cut of each sale", "Card fees", "Per-sale fees + card fees", "None", "None. Just card fees."],
      ["Who owns it", "The site builder", "The platform", "You", "You, 100%"],
      ["Live in", "Whenever you finish", "1–2 weeks", "2–4 months", "4–5 weeks"],
    ],
    note: "Typical published 2026 prices in US$, rounded.",
  },
};

/* ───────────────────────── Helpers ───────────────────────── */

export const categoryById = (id: string) => CATEGORIES.find((c) => c.id === id);

/** The first service a project is listed under (its home for deep links). */
export function homeServiceOf(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.projects.includes(slug));
}

/** Deep link to a project's case study block. */
export const caseHref = (slug: string, service?: Category) => `${(service ?? homeServiceOf(slug))?.path ?? "/work/"}#${slug}`;

export const bookHref = (topic?: string, ref?: string) => {
  const q = new URLSearchParams();
  if (topic) q.set("topic", topic);
  if (ref) q.set("ref", ref);
  const s = q.toString();
  return `/book/${s ? `?${s}` : ""}`;
};

export const hostOf = (url: string) => {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
};
