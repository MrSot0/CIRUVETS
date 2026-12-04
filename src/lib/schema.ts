import { SITE, SERVICES, type Service } from "./site";

const abs = (p: string) => new URL(p, SITE.url).toString();

export const localBusiness = () => ({
  "@context": "https://schema.org",
  "@type": "VeterinaryCare",
  "@id": abs("/#negocio"),
  name: SITE.name,
  alternateName: SITE.legalName,
  description: SITE.description,
  url: SITE.url,
  telephone: SITE.phone,
  email: SITE.email,
  image: abs("/og.png"),
  logo: abs("/favicon.svg"),
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.region,
    postalCode: SITE.address.postalCode,
    addressCountry: SITE.address.country,
  },
  geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
  openingHours: SITE.hours.map((h) => h.schema),
  areaServed: SITE.areaServed.map((name) => ({ "@type": "City", name })),
  sameAs: Object.values(SITE.social),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Servicios veterinarios",
    itemListElement: SERVICES.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.name, url: abs(`/servicios/${s.slug}`) },
    })),
  },
});

export const serviceSchema = (s: Service) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.name,
  serviceType: s.name,
  description: s.intro,
  url: abs(`/servicios/${s.slug}`),
  provider: { "@id": abs("/#negocio") },
  areaServed: SITE.areaServed.map((name) => ({ "@type": "City", name })),
});

export const faqSchema = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
});
