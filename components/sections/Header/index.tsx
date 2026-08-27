import type { Dict } from "@/dictionaries/types";
import type { Locale } from "@/lib/locales";
import { Sheet } from "@/components/frame/Sheet";
import { GuideWord } from "./GuideWord";
import { LocaleSwitch } from "./LocaleSwitch";
import { NavBar } from "./NavBar";
import { ThemeInk } from "./ThemeInk";
import styles from "./Header.module.css";

/**
 * § 01 — THE RUNNING HEAD.
 *
 * A dictionary's guide word: the chrome names what is under the reader's eye
 * right now, not what exists. It is the one piece of apparatus that prints
 * OTHER sections' signatures, which is exactly why it carries none of its own —
 * the header is absent from LANDMARKS for that reason.
 *
 * The bold move is a placement, not an effect: the wordmark stands in the 170px
 * RAIL TRACK rather than in the text field, so the first 46px of the document
 * silently declares the margin that governs all thirteen sections. Everything
 * else is quiet — one solid ink rule, no lockup, no icon set, no blur, no
 * shadow, no radius, no floating pill, no CTA, and no change of any kind on
 * scroll. 46px and a rule is the entire chrome, which is what lets the hero's
 * 138px display land as a 12x scale jump across a single line.
 */
export function Header({ dict, locale }: { dict: Dict; locale: Locale }) {
  return (
    <header className="sticky top-0 z-50 h-[46px] border-b border-ink bg-paper">
      <Sheet className="h-full items-center">
        {/* The wordmark, set in the margin. font-display at text-5 is the only
            large element in the strip; its opsz/wght axes live in the module so
            :lang(ar) can drop them — Amiri is a static family and would render
            nothing at all under font-synthesis: none. */}
        <a
          href={`/${locale}/`}
          /* Plain string, not cn(): tailwind-merge groups `text-5` with
             `text-ink` and would drop the size. */
          className={`${styles.wordmark} self-center whitespace-nowrap font-display text-5 text-ink [grid-column:c1/c7] galley:[grid-column:rail]`}
        >
          {dict.hero.title}
        </a>

        <NavBar
          labels={dict.nav}
          menuLabel={dict.common.menu}
          closeLabel={dict.common.close}
          locale={locale}
        />

        <GuideWord names={dict.sections} />

        {/* Fore-edge: the edition on one line, the ink in use on the next.
            Stacked rather than strung out, so the pair fits the two fore-edge
            columns at every galley width without reaching the guide word. */}
        <div className="hidden galley:flex galley:flex-col galley:items-end galley:justify-center galley:gap-[4px] galley:[grid-column:c11/edge]">
          <LocaleSwitch locale={locale} />
          <ThemeInk />
        </div>
      </Sheet>
    </header>
  );
}
