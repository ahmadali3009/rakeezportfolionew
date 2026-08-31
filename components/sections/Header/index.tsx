import type { Dict } from "@/dictionaries/types";
import type { Locale } from "@/lib/locales";
import { Mark } from "@/components/brand/Mark";
import { ThemeInk } from "@/components/chrome/ThemeInk";
import { Sheet } from "@/components/frame/Sheet";
import { GuideWord } from "./GuideWord";
import { LocaleSwitch } from "./LocaleSwitch";
import { NavBar } from "./NavBar";
import styles from "./Header.module.css";

/**
 * § 01 — THE RUNNING HEAD.
 *
 * A dictionary's guide word: the chrome names what is under the reader's eye
 * right now, not what exists. It is the one piece of apparatus that prints
 * OTHER sections' signatures, which is exactly why it carries none of its own —
 * the header is absent from LANDMARKS for that reason.
 *
 * THE FORE-EDGE IS ONE ROW, NOT TWO. The endonym and the three ink modes used
 * to be STACKED inside a 46px strip, two rows of 9.5px in a two-column track,
 * which is what made a stored preference the most visually complex object in
 * the chrome. They now sit on a single line across three columns, separated by
 * a drawn rule. Nothing was removed from the header to achieve that — the room
 * came from the mark returning to the rail and the guide word standing down at
 * narrow galley widths.
 *
 * The ink also prints in the colophon, on the deck that mirrors this strip.
 * Both read one module-level store, so the two can never disagree; that store
 * is the whole reason this control was never plain useState.
 *
 * THE MARK STANDS IN THE RAIL, and the reason it is not on c1 is measured, not
 * aesthetic. Pinning it to the text field was right for the TEXT wordmark it
 * replaced: 18px of nowrap display type nearly filled the 88px track at the
 * breakpoint and floated with 140px of dead air before the first nav link on a
 * wide display. A 42px glyph has neither problem — it sits inside an 88px rail
 * with room at the breakpoint and reads as margin content at 220px, which is
 * what every other section puts there.
 *
 * It also could not stay on c1. The five nav labels set 468px of ink; from c3
 * they overflowed their track and ran into the guide word at every width below
 * 1280px. Measured, not estimated — see the note on the nav's gap in
 * Header.module.css. Returning the mark to the rail hands those two columns
 * back to the text field, which is what the rail is for.
 *
 * There is no rail rule. One was drawn down the gutter while the track stood
 * empty; with the lockup spanning rail/c2 that boundary falls inside the
 * wordmark, and the hairline cut through "SOLUTIONS". Occupying the margin
 * declares it more plainly than a rule beside it did.
 *
 * Everything else stays quiet: one solid ink rule, no icon set, no blur, no
 * shadow, no radius, no floating pill, no CTA, and no change of any kind on
 * scroll. 46px and a rule is still the entire chrome, which is what lets the
 * hero's display land as a twelve-fold scale jump across a single line.
 */
export function Header({ dict, locale }: { dict: Dict; locale: Locale }) {
  return (
    <header className="sticky top-0 z-50 h-[46px] border-b border-ink bg-paper">
      <Sheet className="h-full items-center">
        {/* THE LOCKUP — the glyph and the name, standing across the margin and
            the first column.

            The glyph is the brand asset redrawn as geometry; see
            components/brand/Mark.tsx for why neither file in public/brand could
            be inlined. sw=6 is the optical weight for 26px, since the logo's
            true proportion of 3 lands under a pixel at chrome size and greys
            out.

            THE NAME IS RESET, NOT TRACED. The artwork sets "RAKEEZ SOLUTIONS /
            CONSULTING" in a face that is not Archivo, and at 26px the second
            line would be about 3px tall — illegible at any honest size in a
            46px strip. So the glyph carries the chrome and the name is reset in
            the display voice beside it, which keeps the page at two faces and
            keeps the wordmark legible. It reads dict.hero.title, so it is
            translated and cannot drift from the name printed anywhere else.

            It spans rail/c2 rather than the rail alone: the rail is 88px at the
            breakpoint and the lockup measures more than that. */}
        <a
          href={`/${locale}/`}
          className={`${styles.mark} self-center [grid-column:c1/c7] galley:[grid-column:rail/c2]`}
        >
          <Mark className={styles.markGlyph} sw={6} />
          <span className={styles.markWord}>{dict.hero.title}</span>
        </a>

        <NavBar
          labels={dict.nav}
          menuLabel={dict.common.menu}
          closeLabel={dict.common.close}
          locale={locale}
        />

        <GuideWord names={dict.sections} />

        {/* Fore-edge: the other edition, then the ink in use, on ONE line
            across three columns. Three columns rather than two because the row
            measures ~154px at the breakpoint and c11/edge gives 112px — the
            old two-column track is exactly why this pair was stacked.

            The separator is a drawn rule, never a `·` or a `/`: a neutral glyph
            is direction-neutral and the bidi algorithm moves it to the wrong
            side of a mixed Arabic/Latin run. A 1px box cannot move. */}
        <div className="hidden galley:flex galley:items-center galley:justify-end galley:gap-[10px] galley:[grid-column:c10/edge]">
          <LocaleSwitch locale={locale} />
          <span aria-hidden="true" className={styles.foreSep} />
          <ThemeInk />
        </div>
      </Sheet>
    </header>
  );
}
