import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GoogleAnalytics } from "@next/third-parties/google";
import "../globals.css";
import { LOCALES, dirOf, isLocale, type Locale } from "@/lib/locales";
import { latinFontVars, arabicFontVars } from "@/lib/fonts";
import { organizationJsonLd } from "@/lib/jsonld";
import { ThemeScript } from "@/components/chrome/ThemeScript";
import { JsonLd } from "@/components/seo/JsonLd";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://rakeezsolutions.sa";

/* Inlined at build time. There is no runtime env under a static export. */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};

  const isAr = lang === "ar";

  return {
    metadataBase: new URL(SITE_URL),
    title: isAr
      ? "حلول راكيز | تطوير المواقع والتطبيقات في الرياض"
      : "Rakeez Solutions | Website & App Development in Riyadh",
    description: isAr
      ? "تقدم حلول راكيز تصميم المواقع وتطوير التطبيقات وحلول تقنية المعلومات في جميع أنحاء المملكة العربية السعودية."
      : "Rakeez Solutions offers professional website design, app development, and IT solutions across Saudi Arabia.",
    alternates: {
      canonical: `/${lang}/`,
      languages: { en: "/en/", ar: "/ar/", "x-default": "/" },
    },
    openGraph: {
      type: "website",
      siteName: "Rakeez Solutions",
      url: `/${lang}/`,
      locale: isAr ? "ar_SA" : "en_US",
      alternateLocale: isAr ? "en_US" : "ar_SA",
    },
    verification: {
      google: "vtMBZ1rgHMEfbWzhkM1V6GiRyYgPLxn1Laco4_TaKOw",
    },
  };
}

export default async function LangLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const locale = lang as Locale;
  const fontVars = locale === "ar" ? arabicFontVars : latinFontVars;

  return (
    // suppressHydrationWarning: ThemeScript may add data-theme before React runs.
    <html
      lang={locale}
      dir={dirOf(locale)}
      className={fontVars}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
        <JsonLd data={organizationJsonLd(locale)} />
      </head>
      <body className="min-h-dvh">
        {children}

        {/* Omitted entirely when unset rather than rendered with a blank id —
            an empty gaId still injects gtag.js and reports to no property.
            NOTE: this loads before any consent gate. Saudi PDPL and the site's
            EU visitors may require one; that is a client decision, and the
            single env var is the switch. */}
        {GA_ID ? <GoogleAnalytics gaId={GA_ID} /> : null}
      </body>
    </html>
  );
}
