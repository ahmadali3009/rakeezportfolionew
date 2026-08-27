/* Metadata routes are treated as dynamic by default; under output:'export' they
   must opt in to static generation or the build fails collecting page data. */
export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { LOCALES } from "@/lib/locales";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://rakeezsolutions.sa";

/**
 * The whole site is one page per locale, so the sitemap is two URLs plus the
 * x-default root — not a crawl of routes that do not exist. The old site shipped
 * a hand-written sitemap.xml alongside a stray `sitemap-ar.xml.txt`; generating
 * it from LOCALES means it cannot drift from the routes that actually build.
 *
 * `trailingSlash: true` is on, so every URL here ends in `/` and matches the
 * canonical emitted by generateMetadata exactly. A mismatch is a duplicate-URL
 * warning in Search Console.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const languages = Object.fromEntries(
    LOCALES.map((l) => [l, `${SITE_URL}/${l}/`]),
  );

  return LOCALES.map((locale) => ({
    url: `${SITE_URL}/${locale}/`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 1,
    alternates: {
      languages: { ...languages, "x-default": `${SITE_URL}/` },
    },
  }));
}
