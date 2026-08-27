import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/locales";
import { getDictionary } from "@/lib/dictionary";
import { anchor } from "@/lib/anchor";

import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { TechBand, ClientBand } from "@/components/sections/Bands";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Portfolio } from "@/components/sections/Portfolio";
import { Faq } from "@/components/sections/Faq";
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
 * its own landmark and its own geometry; this file only decides sequence.
 *
 * SIX BODY SECTIONS, down from eleven. The reference this design follows works
 * partly because it is short: the same rhythm applied eleven times stops
 * reading as discipline and starts reading as a filing cabinet. `technologies`
 * and `clients` became the two bands below, `features` merged into `about`,
 * and `team` was removed at the client's request.
 *
 * The bands are deliberately placed between the three LONGEST sections, where
 * a reader most needs the page to change register.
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
        href={anchor("hero")}
        className="apparatus sr-only text-2 focus:not-sr-only focus:absolute focus:z-[60] focus:m-3 focus:bg-ink focus:px-3 focus:py-2 focus:text-paper"
      >
        {dict.nav.home}
      </a>

      <Header dict={dict} locale={locale} />

      <main>
        <Hero dict={dict} locale={locale} />

        {/* The bands are not sections and carry no number. They separate the
            three long sections around them and hold what `technologies` and
            `clients` used to spend a screen each on. */}
        <TechBand dict={dict} />

        <About dict={dict} locale={locale} />
        <Services dict={dict} locale={locale} />

        <ClientBand dict={dict} />

        <Portfolio dict={dict} locale={locale} />
        <Pricing dict={dict} locale={locale} />
        <Faq dict={dict} locale={locale} />
        <Contact dict={dict} locale={locale} />
      </main>

      {/* Outside <main>: the colophon is not part of the document's body. */}
      <Footer dict={dict} locale={locale} />

      <ReplyCard dict={dict} />
    </>
  );
}
