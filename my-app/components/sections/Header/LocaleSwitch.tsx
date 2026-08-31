import { LOCALE_LABEL, type Locale } from "@/lib/locales";
import styles from "./Header.module.css";

/**
 * The other edition of the same document. An endonym, never a flag and never a
 * two-letter country code — a flag is a country, not a language.
 *
 * `lang` on the anchor is load-bearing twice over: it tells the screen reader
 * to switch voice, and it makes the `:lang(ar) .apparatus` correction in
 * globals.css apply to this one element, so the Arabic endonym loses the
 * 0.045em tracking that would otherwise sever its joins on the English page.
 */
export function LocaleSwitch({ locale }: { locale: Locale }) {
  const other: Locale = locale === "ar" ? "en" : "ar";

  return (
    <a
      href={`/${other}/`}
      hrefLang={other}
      lang={other}
      /* Plain string, not cn(): tailwind-merge reads `text-1` and `text-ink-3`
         as one group and would drop the size. */
      className={`apparatus font-label text-1 text-ink-3 hover:text-ink border-b border-rule pb-[2px]${
        other === "ar" ? ` ${styles.endonymAr}` : ""
      }`}
    >
      <bdi>{LOCALE_LABEL[other]}</bdi>
    </a>
  );
}
