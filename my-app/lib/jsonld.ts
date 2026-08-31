import { SITE, LEGAL, SOCIALS, MAP_LINK } from "@/data/site";
import type { Locale } from "./locales";

/**
 * One Organization node, emitted per locale at build time.
 *
 * The old site scattered partial schema across index.html and TeamPhotos.tsx,
 * with the two disagreeing about the address. There is one source here, built
 * from data/site.ts, so it cannot drift from what the footer renders.
 *
 * Modelled as ProfessionalService (a LocalBusiness subtype) rather than plain
 * Organization: there is a physical Riyadh address, opening hours and a service
 * area, all of which only carry meaning on a LocalBusiness.
 */
export function organizationJsonLd(locale: Locale) {
  const isAr = locale === "ar";

  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE.url}/#organization`,
    name: isAr ? "حلول راكيز" : SITE.name,
    legalName: isAr
      ? "شركة راكيز للحلول الاستشارية"
      : "Rakeez Solutions Consulting Company",
    url: `${SITE.url}/${locale}/`,
    email: SITE.email,
    telephone: SITE.phone,
    image: `${SITE.url}/brand/logo.webp`,
    logo: `${SITE.url}/brand/logo.svg`,
    hasMap: MAP_LINK,

    /* ZATCA VAT registration and the Commercial Registration number. */
    vatID: LEGAL.vat,
    taxID: LEGAL.vat,
    identifier: [
      { "@type": "PropertyValue", name: "Commercial Registration", value: LEGAL.cr },
      { "@type": "PropertyValue", name: "National Short Address", value: LEGAL.shortAddress },
    ],

    address: {
      "@type": "PostalAddress",
      streetAddress: isAr
        ? "مبنى 4308، شارع الطرفاء، حي قرطبة"
        : "Building 4308, Al Tarfa St, Qurtubah District",
      addressLocality: isAr ? "الرياض" : "Riyadh",
      addressRegion: isAr ? "منطقة الرياض" : "Riyadh Province",
      postalCode: "13248",
      addressCountry: "SA",
    },

    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.geo.lat,
      longitude: SITE.geo.lng,
    },

    /* Sat–Thu 09:00–17:00. The Saudi working week ends Thursday. */
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "09:00",
        closes: "17:00",
      },
    ],

    areaServed: { "@type": "Country", name: "Saudi Arabia" },
    availableLanguage: [
      { "@type": "Language", name: "Arabic", alternateName: "ar" },
      { "@type": "Language", name: "English", alternateName: "en" },
    ],

    sameAs: SOCIALS.map((s) => s.href),
  };
}

/**
 * FAQPage from the dictionary itself, so the rich result can never list a
 * question the page does not show. Google requires the answer text to be
 * visible on the page — it is: the accordion ships expanded in the HTML and is
 * collapsed by script.
 */
export function faqJsonLd(items: ReadonlyArray<{ q: string; a: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}
