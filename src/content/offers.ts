import type { Locale } from "@/lib/i18n";
import type { Service } from "@/content/services";

/**
 * Grand-slam offers, one per service (Hormozi value equation: bigger outcome, higher certainty,
 * less time, less effort). Rendered by <OfferStack> on each service page and summarised on the home page.
 *
 * Every promise here is one the site already makes elsewhere (you see the design before paying,
 * the code is yours, delivery in weeks). Bonuses are deliverables we already produce on every project.
 *
 * TODO(launch): Marvin sets the numbers in `offerTerms` below. Anything left null stays hidden:
 * we never show an invented price, value or scarcity count.
 */

type Key = Service["key"];

export const offerTerms: {
  /** Starting price per service, shown as "Desde …" / "From …". Example: "Bs 2.900". */
  priceFrom: Record<Key, string | null>;
  /** "We only take N new projects a month." Only shown when set. */
  monthlySlots: number | null;
} = {
  priceFrom: { web: null, ai: null, automation: null, apps: null, systems: null, ux: null, content: null, social: null },
  monthlySlots: null,
};

export type Offer = {
  /** The offer's name: what people ask for by name. */
  name: string;
  /** Dream outcome, in one breath. */
  promise: string;
  /** What's included. */
  stack: { item: string; detail: string }[];
  bonuses: { item: string; detail: string }[];
  guarantee: { title: string; body: string };
  cta: string;
};

export const offerUi: Record<
  Locale,
  {
    label: string;
    included: string;
    bonus: string;
    guaranteeLabel: string;
    priceFrom: string;
    priceOnCall: string;
    slots: (n: number) => string;
    zeroRisk: string;
    homeTitle: string;
    homeBody: string;
    homeCta: string;
    seeOffer: string;
    proof: (projects: number) => string[];
  }
> = {
  es: {
    label: "La oferta",
    included: "Todo lo que incluye",
    bonus: "Bono",
    guaranteeLabel: "Garantía",
    priceFrom: "Desde",
    priceOnCall: "Tu precio exacto en 24 h, después de una llamada de 15 minutos.",
    slots: (n) => `Solo tomamos ${n} proyectos nuevos por mes para entregarlos a tiempo.`,
    zeroRisk: "Riesgo cero: si no te convence el diseño, no pagas.",
    homeTitle: "Elige tu resultado. Nosotros hacemos todo el trabajo.",
    homeBody:
      "Cada servicio viene como una oferta cerrada: qué recibes, cuándo y qué pasa si no te gusta. Tú no tocas nada técnico y no pagas hasta ver el diseño.",
    homeCta: "Quiero mi oferta",
    seeOffer: "Ver la oferta",
    proof: (n) => ["Pagas solo si te encanta el diseño", `${n} proyectos en vivo`, "El código es 100% tuyo"],
  },
  en: {
    label: "The offer",
    included: "Everything included",
    bonus: "Bonus",
    guaranteeLabel: "Guarantee",
    priceFrom: "From",
    priceOnCall: "Your exact price within 24 h, after a 15-minute call.",
    slots: (n) => `We only take ${n} new projects a month so we deliver on time.`,
    zeroRisk: "Zero risk: if you don't love the design, you don't pay.",
    homeTitle: "Pick your outcome. We do all the work.",
    homeBody:
      "Every service comes as a closed offer: what you get, when, and what happens if you don't like it. You touch nothing technical and pay nothing until you've seen the design.",
    homeCta: "Get my offer",
    seeOffer: "See the offer",
    proof: (n) => ["Pay only if you love the design", `${n} live projects`, "You own 100% of the code"],
  },
};

const designFirst = {
  es: { title: "Diseño primero, pago después", body: "Ves el diseño antes de pagar. Si no te convence, no pagas nada. Y al final, el diseño y el código son 100% tuyos." },
  en: { title: "Design first, pay later", body: "You see the design before you pay. If you don't like it, you pay nothing. And when we're done, the design and code are 100% yours." },
};

export const offers: Record<Key, Record<Locale, Offer>> = {
  web: {
    es: {
      name: "La Web que Vende",
      promise: "Una web que convierte visitas en pedidos por WhatsApp, hecha por nosotros de punta a punta. Tú solo apruebas.",
      stack: [
        { item: "Diseño a medida, cero plantillas", detail: "Hecho para tu marca y para vender, no para verse bonito en un portafolio." },
        { item: "Botón a WhatsApp con mensaje listo", detail: "En cada página. El cliente toca y ya te está escribiendo con lo que quiere." },
        { item: "Rápida y pensada para el celular", detail: "Donde están tus clientes. Carga en segundos, aunque la señal sea mala." },
        { item: "Lista para Google", detail: "Bien armada para que te encuentren cuando buscan lo que vendes en tu ciudad." },
        { item: "Tienda o carta online, si la necesitas", detail: "Productos, precios y pedidos sin depender de Instagram." },
      ],
      bonuses: [
        { item: "Textos de venta escritos por nosotros", detail: "No te damos una web vacía: escribimos lo que convence a tu cliente." },
        { item: "Medición de visitas y clics a WhatsApp", detail: "Sabes cuánta gente entra y cuántos te escriben. Sin adivinar." },
        { item: "Te enseñamos a cambiar textos y fotos", detail: "Para que no dependas de nadie para lo del día a día." },
      ],
      guarantee: designFirst.es,
      cta: "Quiero mi web que vende",
    },
    en: {
      name: "The Website That Sells",
      promise: "A website that turns visits into WhatsApp orders, built by us end to end. You just approve.",
      stack: [
        { item: "Custom design, zero templates", detail: "Built for your brand and to sell, not to look pretty in a portfolio." },
        { item: "WhatsApp button with a ready message", detail: "On every page. Customers tap and they're already writing what they want." },
        { item: "Fast and made for phones", detail: "Where your customers are. Loads in seconds, even on a bad signal." },
        { item: "Ready for Google", detail: "Built so people find you when they search for what you sell in your city." },
        { item: "Online store or menu, if you need one", detail: "Products, prices and orders without depending on Instagram." },
      ],
      bonuses: [
        { item: "Sales copy written by us", detail: "You don't get an empty site: we write what convinces your customer." },
        { item: "Visits and WhatsApp clicks tracked", detail: "You know how many people visit and how many message you. No guessing." },
        { item: "We teach you to edit text and photos", detail: "So you don't depend on anyone for day-to-day changes." },
      ],
      guarantee: designFirst.en,
      cta: "I want my website that sells",
    },
  },

  ai: {
    es: {
      name: "La Recepcionista que Nunca Duerme",
      promise: "Cada mensaje respondido en segundos, a las 3 de la tarde o a las 3 de la mañana. Agenda, captura datos y te pasa los casos importantes.",
      stack: [
        { item: "Entrenada con tu información", detail: "Precios, horarios, requisitos, ubicación: responde como alguien de tu equipo." },
        { item: "En tu WhatsApp y en tu web", detail: "Donde tus clientes ya te escriben." },
        { item: "Agenda y captura datos", detail: "Nombre, teléfono y lo que necesitan, listo para que cierres la venta." },
        { item: "Pasa a una persona cuando hace falta", detail: "Los casos delicados llegan a tu equipo, no se pierden." },
        { item: "Habla como tu marca", detail: "Con tu tono, en español y en inglés." },
      ],
      bonuses: [
        { item: "La pruebas antes de lanzarla", detail: "Le haces tus preguntas más difíciles y ajustamos hasta que responda como quieres." },
        { item: "Reporte de lo que más preguntan", detail: "Ves qué quieren tus clientes y dónde se te escapan ventas." },
        { item: "Ajustes de entrenamiento en el arranque", detail: "Corregimos sus respuestas con conversaciones reales." },
      ],
      guarantee: { title: "La pruebas antes de pagar", body: "Te mostramos cómo responde a tus preguntas reales antes de que pagues. Si no te convence, no pagas nada." },
      cta: "Quiero mi recepcionista con IA",
    },
    en: {
      name: "The Receptionist Who Never Sleeps",
      promise: "Every message answered in seconds, at 3 in the afternoon or 3 in the morning. Books, captures details and hands you the important cases.",
      stack: [
        { item: "Trained on your information", detail: "Prices, hours, requirements, location: it answers like someone on your team." },
        { item: "On your WhatsApp and your website", detail: "Where your customers already message you." },
        { item: "Books and captures details", detail: "Name, phone and what they need, ready for you to close the sale." },
        { item: "Hands off to a person when needed", detail: "Sensitive cases reach your team instead of getting lost." },
        { item: "Speaks like your brand", detail: "In your tone, in Spanish and English." },
      ],
      bonuses: [
        { item: "Test it before launch", detail: "Throw your hardest questions at it and we tune it until it answers your way." },
        { item: "Report of what people ask most", detail: "See what customers want and where sales slip away." },
        { item: "Training tweaks during launch", detail: "We correct its answers using real conversations." },
      ],
      guarantee: { title: "Test it before you pay", body: "We show you how it answers your real questions before you pay. If you don't like it, you pay nothing." },
      cta: "I want my AI receptionist",
    },
  },

  automation: {
    es: {
      name: "Recupera tus Horas",
      promise: "Las tareas que tu equipo repite todos los días corren solas. Seguimientos, reportes y recordatorios sin que nadie tenga que acordarse.",
      stack: [
        { item: "Diagnóstico de tus procesos", detail: "Encontramos las tareas que más horas te comen y empezamos por ahí." },
        { item: "Tus herramientas conectadas", detail: "Formularios, planillas, WhatsApp, correo y sistemas hablando entre sí." },
        { item: "Seguimientos automáticos", detail: "Ningún cliente, cobro o recordatorio depende de la memoria de alguien." },
        { item: "Reportes que se arman solos", detail: "Los números de tu semana listos cuando los necesitas." },
        { item: "IA donde de verdad suma", detail: "Clasificar, resumir y responder, sin humo." },
      ],
      bonuses: [
        { item: "Mapa de tus procesos, tuyo para siempre", detail: "Sabes cómo funciona tu negocio, aunque cambie tu equipo." },
        { item: "Documentado paso a paso", detail: "Nada queda en una caja negra." },
        { item: "Capacitación para tu equipo", detail: "Lo usan desde el primer día." },
      ],
      guarantee: { title: "Ves el flujo antes de pagar", body: "Te mostramos cómo va a funcionar cada automatización antes de que pagues. Si no te convence, no pagas nada." },
      cta: "Quiero recuperar mis horas",
    },
    en: {
      name: "Get Your Hours Back",
      promise: "The tasks your team repeats every day run on their own. Follow-ups, reports and reminders without anyone having to remember.",
      stack: [
        { item: "Process diagnosis", detail: "We find the tasks eating most of your hours and start there." },
        { item: "Your tools connected", detail: "Forms, spreadsheets, WhatsApp, email and systems talking to each other." },
        { item: "Automatic follow-ups", detail: "No customer, payment or reminder depends on someone's memory." },
        { item: "Reports that build themselves", detail: "Your week's numbers ready when you need them." },
        { item: "AI where it actually helps", detail: "Sorting, summarising and replying, without the hype." },
      ],
      bonuses: [
        { item: "A map of your processes, yours to keep", detail: "You know how your business runs, even if your team changes." },
        { item: "Documented step by step", detail: "Nothing is left in a black box." },
        { item: "Training for your team", detail: "They use it from day one." },
      ],
      guarantee: { title: "See the flow before you pay", body: "We show you how each automation will work before you pay. If you don't like it, you pay nothing." },
      cta: "I want my hours back",
    },
  },

  apps: {
    es: {
      name: "Tu App en las Tiendas",
      promise: "De la idea en tu cabeza a una app publicada en iPhone y Android, con panel para manejarla. Nosotros hacemos todo.",
      stack: [
        { item: "Estrategia de producto", detail: "Definimos la primera versión que de verdad necesitas, sin inflarla." },
        { item: "Diseño UX/UI completo", detail: "Fácil de usar desde el primer toque." },
        { item: "iOS y Android", detail: "Una sola app para los dos." },
        { item: "Panel de administración", detail: "Manejas usuarios, contenido y pedidos sin llamar a un programador." },
        { item: "Publicación en App Store y Google Play", detail: "Nos encargamos del proceso de revisión de punta a punta." },
      ],
      bonuses: [
        { item: "Prototipo que puedes tocar", detail: "La pruebas en tu celular antes de que escribamos una línea de código." },
        { item: "Textos y capturas para las tiendas", detail: "Tu ficha en las tiendas lista para convencer." },
        { item: "Medición de uso", detail: "Sabes qué usan tus clientes y qué no." },
      ],
      guarantee: designFirst.es,
      cta: "Quiero mi app",
    },
    en: {
      name: "Your App in the Stores",
      promise: "From the idea in your head to an app live on iPhone and Android, with a panel to run it. We do all of it.",
      stack: [
        { item: "Product strategy", detail: "We define the first version you actually need, without bloat." },
        { item: "Full UX/UI design", detail: "Easy to use from the first tap." },
        { item: "iOS and Android", detail: "One app for both." },
        { item: "Admin panel", detail: "Manage users, content and orders without calling a developer." },
        { item: "Published on the App Store and Google Play", detail: "We handle the review process end to end." },
      ],
      bonuses: [
        { item: "A prototype you can tap", detail: "Try it on your phone before we write a line of code." },
        { item: "Store copy and screenshots", detail: "Your store listing ready to convince." },
        { item: "Usage tracking", detail: "Know what your customers use and what they don't." },
      ],
      guarantee: designFirst.en,
      cta: "I want my app",
    },
  },

  systems: {
    es: {
      name: "Todo tu Negocio en un Solo Lugar",
      promise: "Ventas, inventario, alumnos o pedidos en un sistema hecho a tu medida. Se acabaron las planillas sueltas y el «¿quién tiene ese dato?».",
      stack: [
        { item: "Diseñado sobre cómo trabajas tú", detail: "El sistema se adapta a tu negocio, no al revés." },
        { item: "CRM, ERP, SIS o POS, lo que necesites", detail: "Clientes, inventario, colegio o caja, en un solo lugar." },
        { item: "Accesos por rol", detail: "Cada persona ve y hace solo lo que le toca." },
        { item: "Funciona en computadora y celular", detail: "Revisas tu negocio desde donde estés." },
        { item: "Seguro y rápido", detail: "Tus datos protegidos y respaldados." },
      ],
      bonuses: [
        { item: "Migramos tus datos actuales", detail: "Tus planillas pasan al sistema; no empiezas de cero." },
        { item: "Capacitación para tu equipo", detail: "Todos lo usan bien desde la primera semana." },
        { item: "Reportes del dueño", detail: "Los números que te importan, en una pantalla." },
      ],
      guarantee: designFirst.es,
      cta: "Quiero ordenar mi negocio",
    },
    en: {
      name: "Your Whole Business in One Place",
      promise: "Sales, inventory, students or orders in a system built around you. No more scattered spreadsheets and “who has that number?”.",
      stack: [
        { item: "Designed around how you work", detail: "The system fits your business, not the other way round." },
        { item: "CRM, ERP, SIS or POS, whatever you need", detail: "Customers, inventory, school or till, in one place." },
        { item: "Role-based access", detail: "Everyone sees and does only what's theirs." },
        { item: "Works on desktop and phone", detail: "Check your business from wherever you are." },
        { item: "Secure and fast", detail: "Your data protected and backed up." },
      ],
      bonuses: [
        { item: "We move your current data in", detail: "Your spreadsheets go into the system; you don't start from zero." },
        { item: "Training for your team", detail: "Everyone uses it properly from week one." },
        { item: "Owner reports", detail: "The numbers you care about, on one screen." },
      ],
      guarantee: designFirst.en,
      cta: "I want my business organised",
    },
  },

  ux: {
    es: {
      name: "Diseño que se Usa",
      promise: "Tu app, sistema o web rediseñados para que la gente los entienda sin explicación, y vuelva.",
      stack: [
        { item: "Investigación con tus usuarios", detail: "Descubrimos dónde se traban y por qué se van." },
        { item: "Flujos y arquitectura", detail: "Cada pantalla con un objetivo claro." },
        { item: "Prototipo interactivo", detail: "Lo pruebas antes de programar nada." },
        { item: "Diseño visual de primer nivel", detail: "Que se vea a la altura de lo que cobras." },
        { item: "Sistema de diseño", detail: "Tu equipo construye rápido y consistente." },
      ],
      bonuses: [
        { item: "Pruebas con usuarios reales", detail: "Evidencia, no opiniones." },
        { item: "Entrega lista para programar", detail: "Tu equipo o el nuestro la construye sin adivinar." },
        { item: "Revisión de lo que ya tienes", detail: "Una lista priorizada de qué arreglar primero." },
      ],
      guarantee: designFirst.es,
      cta: "Quiero un diseño que se use",
    },
    en: {
      name: "Design People Actually Use",
      promise: "Your app, system or site redesigned so people get it without explanation, and come back.",
      stack: [
        { item: "Research with your users", detail: "We find where they get stuck and why they leave." },
        { item: "Flows and architecture", detail: "Every screen with one clear goal." },
        { item: "Interactive prototype", detail: "Try it before anything gets built." },
        { item: "World-class visual design", detail: "Looks as good as what you charge." },
        { item: "Design system", detail: "Your team builds fast and consistently." },
      ],
      bonuses: [
        { item: "Testing with real users", detail: "Evidence, not opinions." },
        { item: "Developer-ready handoff", detail: "Your team or ours builds it without guessing." },
        { item: "A review of what you have", detail: "A prioritised list of what to fix first." },
      ],
      guarantee: designFirst.en,
      cta: "I want design people use",
    },
  },

  content: {
    es: {
      name: "Contenido sin Estudio",
      promise: "Videos, fotos de producto y piezas para anuncios todas las semanas, sin modelos, sin estudio y sin esperar a la próxima sesión de fotos.",
      stack: [
        { item: "Videos estilo UGC", detail: "Como los que funcionan en Reels y TikTok." },
        { item: "Fotos de producto", detail: "Tus productos en escenas que venden." },
        { item: "Imágenes de campaña", detail: "Para lanzamientos, fechas y promociones." },
        { item: "Variaciones para anuncios", detail: "Muchas versiones para probar qué vende más." },
        { item: "Guiones y textos", detail: "El mensaje listo, no solo la imagen." },
      ],
      bonuses: [
        { item: "Guía de tu estilo visual", detail: "Todo se ve de tu marca, pieza tras pieza." },
        { item: "Formatos para cada red", detail: "Historias, feed y anuncios, cada uno a su medida." },
        { item: "Uso responsable de IA", detail: "Sin engañar a tu cliente ni usar caras ajenas." },
      ],
      guarantee: { title: "Ves las piezas antes de pagar", body: "Te mostramos las primeras piezas con tu producto antes de que pagues. Si no te convencen, no pagas nada." },
      cta: "Quiero mi contenido",
    },
    en: {
      name: "Content Without a Studio",
      promise: "Videos, product photos and ad creative every week, with no models, no studio and no waiting for the next shoot.",
      stack: [
        { item: "UGC-style videos", detail: "Like the ones that work on Reels and TikTok." },
        { item: "Product photos", detail: "Your products in scenes that sell." },
        { item: "Campaign images", detail: "For launches, holidays and promotions." },
        { item: "Ad variations", detail: "Many versions to test what sells best." },
        { item: "Scripts and copy", detail: "The message ready, not just the picture." },
      ],
      bonuses: [
        { item: "Your visual style guide", detail: "Every piece looks like your brand." },
        { item: "A format for every channel", detail: "Stories, feed and ads, each at its own size." },
        { item: "Responsible AI use", detail: "No misleading your customers, no borrowed faces." },
      ],
      guarantee: { title: "See the pieces before you pay", body: "We show you the first pieces with your product before you pay. If you don't like them, you pay nothing." },
      cta: "I want my content",
    },
  },

  social: {
    es: {
      name: "Redes que Venden",
      promise: "Menos publicar por publicar, más gente que te escribe para comprar. Estrategia, contenido, comunidad y anuncios, en nuestras manos.",
      stack: [
        { item: "Estrategia de marca", detail: "Qué decir, a quién y para qué." },
        { item: "Calendario de contenido", detail: "Sabes qué sale cada semana, sin improvisar." },
        { item: "Diseño y producción", detail: "Piezas que se ven de tu marca." },
        { item: "Gestión de comunidad", detail: "Comentarios y mensajes respondidos." },
        { item: "Campañas pagadas", detail: "Tu presupuesto en anuncios que traen clientes." },
      ],
      bonuses: [
        { item: "Revisión de tus redes actuales", detail: "Qué funciona, qué no y qué cambiar primero." },
        { item: "Reporte claro cada mes", detail: "Resultados en palabras simples, no métricas de vanidad." },
        { item: "Mensajes que llevan a WhatsApp", detail: "Cada publicación pensada para que te escriban." },
      ],
      guarantee: { title: "Apruebas antes de publicar", body: "Nada sale sin tu visto bueno. Ves el plan y las primeras piezas antes de pagar; si no te convencen, no pagas nada." },
      cta: "Quiero redes que vendan",
    },
    en: {
      name: "Social That Sells",
      promise: "Less posting for the sake of it, more people messaging you to buy. Strategy, content, community and ads, in our hands.",
      stack: [
        { item: "Brand strategy", detail: "What to say, to whom and why." },
        { item: "Content calendar", detail: "You know what goes out each week, no improvising." },
        { item: "Design and production", detail: "Pieces that look like your brand." },
        { item: "Community management", detail: "Comments and messages answered." },
        { item: "Paid campaigns", detail: "Your ad budget in ads that bring customers." },
      ],
      bonuses: [
        { item: "A review of your current accounts", detail: "What works, what doesn't and what to change first." },
        { item: "A clear monthly report", detail: "Results in plain words, not vanity metrics." },
        { item: "Posts that lead to WhatsApp", detail: "Every post built to get people messaging you." },
      ],
      guarantee: { title: "You approve before anything goes out", body: "Nothing posts without your OK. You see the plan and the first pieces before paying; if you don't like them, you pay nothing." },
      cta: "I want social that sells",
    },
  },
};
