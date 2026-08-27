import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/locales";
import { getDictionary } from "@/lib/dictionary";

import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Technologies } from "@/components/sections/Technologies";
import { Services } from "@/components/sections/Services";
import { Clients } from "@/components/sections/Clients";
import { About } from "@/components/sections/About";
import { Features } from "@/components/sections/Features";
import { Portfolio } from "@/components/sections/Portfolio";
import { Faq } from "@/components/sections/Faq";
import { Team } from "@/components/sections/Team";
import { Pricing } from "@/components/sections/Pricing";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { ReplyCard } from "@/components/chrome/ReplyCard";

/* ---------------------------------------------------------------------------
 * The document, in its running order.
 *
 * The order here IS the charter's order (docs/CHARTER.md) — its whole
 * anti-sibling contract is a rule about ADJACENT sections, so reordering these
 * silently breaks the thing the charter exists to guarantee. Each section owns
 * its own landmark, its own geometry and its own signature; this file only
 * decides sequence.
 * ------------------------------------------------------------------------- */

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const locale = lang as Locale;
  const dict = await getDictionary(locale);

  return (
    <>
      {/* First tab stop. The header is sticky, so without this a keyboard user
          walks the whole nav before reaching any content. */}
      <a
        href="#hero"
        className="apparatus sr-only text-1 focus:not-sr-only focus:absolute focus:z-[60] focus:m-3 focus:bg-ink focus:px-3 focus:py-2 focus:text-paper"
      >
        {dict.nav.home}
      </a>

      <Header dict={dict} locale={locale} />

      <main>
        <Hero dict={dict} locale={locale} />
        <Technologies dict={dict} locale={locale} />
        <Services dict={dict} locale={locale} />
        <Clients dict={dict} locale={locale} />
        <About dict={dict} locale={locale} />
        <Features dict={dict} locale={locale} />
        <Portfolio dict={dict} locale={locale} />
        <Faq dict={dict} locale={locale} />
        <Team dict={dict} locale={locale} />
        <Pricing dict={dict} locale={locale} />
        <Contact dict={dict} locale={locale} />
      </main>

      {/* Outside <main>: the colophon is not part of the document's body. */}
      <Footer dict={dict} locale={locale} />

      <ReplyCard dict={dict} />
    </>
  );
}
