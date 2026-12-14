import { CATEGORIES, CONTACT, FAQ, STUDIO, type Category } from "@/content/kb";
import { site } from "./site";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export const orgJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${site.url}/#org`,
  name: STUDIO.name,
  url: site.url,
  description: STUDIO.oneLiner,
  telephone: `+${CONTACT.whatsapp}`,
  founder: { "@type": "Person", name: STUDIO.founder },
  address: { "@type": "PostalAddress", addressLocality: "Santa Cruz de la Sierra", addressCountry: "BO" },
  areaServed: ["US", "CA", "MX", "GB", "EU", "AU", "BO"],
  knowsLanguage: ["en", "es"],
  makesOffer: CATEGORIES.map((c) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: c.title, url: `${site.url}${c.path}` } })),
});

export const serviceJsonLd = (c: Category) => {
  const amount = c.price.match(/US\$([\d,]+)/)?.[1]?.replace(/,/g, "");
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${c.title} ${c.em}`,
    description: c.pitch,
    url: `${site.url}${c.path}`,
    provider: { "@id": `${site.url}/#org`, "@type": "ProfessionalService", name: STUDIO.name },
    areaServed: "Worldwide",
    offers: amount
      ? { "@type": "Offer", priceCurrency: "USD", price: amount, description: `${c.price}. ${c.time}.`, url: `${site.url}/book/?topic=${c.id}` }
      : { "@type": "Offer", description: `${c.price}. ${c.time}.`, url: `${site.url}/book/?topic=${c.id}` },
  };
};

export const breadcrumbJsonLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${site.url}${it.path}` })),
});

export const faqJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
