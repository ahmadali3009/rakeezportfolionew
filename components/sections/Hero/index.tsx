import Image from "next/image";

import { Sheet } from "@/components/frame/Sheet";
import type { Dict } from "@/dictionaries/types";
import { anchor } from "@/lib/anchor";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/locales";
import styles from "./Hero.module.css";

/* ---------------------------------------------------------------------------
 * HERO — the title page.
 *
 * NO EYEBROW NUMBER. Hero and footer are the only two sections without one:
 * the numbered bars run 01-06 across the body of the document, and a title
 * page is not part of that count any more than a book's cover is chapter one.
 *
 * THE ONE BOLD MOVE: the proposition set very large, hanging from the top of
 * the viewport, with nothing else above it. Everything else on this screen is a
 * photograph held right back, a hairline and two links. The reference earns its
 * authority the same way — the type IS the design, and the restraint around it
 * is what reads as confidence rather than decoration.
 *
 * The first pass ran the type into both trims at weight 800. It won the screen
 * so completely that the photograph behind it may as well not have been there,
 * so both were pulled toward each other, over several passes: the headline is
 * at 9.4vw/600, the photograph at .38 with its own contrast lifted. The type
 * is still the loudest thing here, but it no longer has the screen to itself,
 * and that balance was arrived at by looking, not by rule.
 *
 * MOTION: the two lines rise once, on load, staggered 110ms. Pure CSS, no
 * client boundary, no observer. The base state of .line is opacity 1 and only
 * the @keyframes starts at 0, so a line that never animates still renders —
 * the inverse of the scroll-reveal pattern that once hid whole sections here.
 * ------------------------------------------------------------------------- */

/**
 * Where the h1 breaks. AUTHORED PER LOCALE, never word-count-matched. Only the
 * break points live here — every word still comes from hero.subtitle in the
 * dictionary.
 *
 * THREE lines now, one word to a line after the opening phrase. The earlier
 * note here argued for two, on the grounds that three lines of display type
 * fill the viewport before the closing strip has anywhere to sit. That was
 * true at 12vw; at 9.4vw the sums are nowhere near it — three lines plus the
 * lead-in and the strip come to roughly 640px of an 860px fold, and the tight
 * case (a 620px-tall laptop) still clears it. Re-check that arithmetic before
 * pushing the size back up, because it is the size that buys the third line.
 *
 * ARABIC FOLLOWS THE SAME SHAPE, and this one is worth a second opinion from a
 * native reader. "التميز الرقمي" is a noun and its adjective, so [2, 1, 1]
 * splits a tight grammatical pair across a line break — exactly what English
 * does to "Digital Excellence", but Arabic sets it as noun-then-adjective, so
 * the two lines land in the opposite order to the English. It reads correctly
 * and keeps both locales on the same vertical rhythm; if a reader finds the
 * break awkward, [2, 2] restores the old two-line Arabic without touching the
 * English.
 */
const HEADLINE_BREAK: Record<Locale, readonly number[]> = {
  en: [3, 1, 1],
  ar: [2, 1, 1],
};

/**
 * Which line carries the brand accent — "Excellence" and its translation.
 *
 * INDEXED PER LOCALE, and this is not pedantry: the two languages order the
 * phrase in opposite directions. English sets "Digital Excellence" — adjective
 * then noun — so the noun lands on the LAST line. Arabic sets "التميز الرقمي" —
 * noun then adjective — so التميز, which IS "excellence", is the MIDDLE line
 * and الرقمي ("digital") is last.
 *
 * A `.line:last-child` rule would therefore have accented the right word in
 * English and the wrong one in Arabic, and it would have looked completely
 * deliberate while doing it. Index from the map, never from position.
 */
const ACCENT_LINE: Record<Locale, number> = {
  en: 2,
  ar: 1,
};

function breakHeadline(subtitle: string, counts: readonly number[]) {
  const words = subtitle.trim().split(/\s+/);
  const spare = words.length - counts.reduce((a, b) => a + b, 0);

  const lines: string[] = [];
  let cursor = 0;
  counts.forEach((count, i) => {
    /* Any words the authored break does not account for join the opening line,
       so a later dictionary edit lengthens line 1 rather than dropping copy. */
    const take = i === 0 ? count + Math.max(0, spare) : count;
    lines.push(words.slice(cursor, cursor + take).join(" "));
    cursor += take;
  });
  if (cursor < words.length) {
    lines[lines.length - 1] += ` ${words.slice(cursor).join(" ")}`;
  }

  return lines.filter(Boolean);
}

export function Hero({ dict, locale }: { dict: Dict; locale: Locale }) {
  const lines = breakHeadline(dict.hero.subtitle, HEADLINE_BREAK[locale]);

  return (
    <Sheet
      as="section"
      id="hero"
      aria-labelledby="hero-headline"
      className={styles.hero}
    >
      {/* THE GROUND. The reference sets its hero on a photograph at opacity .3
          under a scrim; this is the same device on the skyline the practice
          actually works in — KAFD, Riyadh, at golden hour. Chosen over the two
          night shots of the same district because its top third is empty sky,
          and that is exactly the band the headline occupies; the night frames
          grayscale down to an even smudge with no silhouette left in them.

          Held at .38 (.24 on dark), mostly desaturated and tinted warm. Far
          enough forward that the skyline reads AS a skyline, and warm enough to
          sit in the logo's own amber family rather than bringing a second hue
          onto the page. Both were client-directed; the rationale lives with the
          numbers in Hero.module.css.

          2000px WIDE ON PURPOSE, from a 1200px original. The source is small,
          so at full-bleed the browser was upscaling it — bilinearly, which is
          what made the towers read as a smear as soon as the opacity came up
          far enough to see them. Pre-scaling with lanczos3 and an unsharp pass
          moves that resample to build time and does it with a better kernel:
          no new detail is invented, but the edges that survive are edges. That
          is what buys the visibility; without it, .38 is just a bigger blur.
          Do not swap this back to a smaller file to save the bytes.

          219KB, against the 511KB original. images.unoptimized is on for the
          static export, so whatever sits in public/ is byte-for-byte what the
          browser downloads, and this one carries priority.

          aria-hidden and alt="" because it carries no information. */}
      <div aria-hidden="true" className={styles.media}>
        <Image
          src="/hero/riyadh-kafd.jpg"
          alt=""
          width={2000}
          height={1047}
          priority
          className={styles.mediaImg}
        />
        <span className={styles.scrim} />
      </div>

      {/* THE HEADLINE, hanging from the top with all the slack below it. */}
      <h1 id="hero-headline" className={cn("display", styles.headline)}>
        {lines.map((line, i) => (
          <span
            key={i}
            className={cn(
              styles.line,
              i === ACCENT_LINE[locale] && styles.accent,
            )}
            style={{ "--i": i } as React.CSSProperties}
          >
            {line}
          </span>
        ))}
      </h1>

      {/* THE CLOSING STRIP, pinned to the fold: the proposition on the reading
          side, the two ways forward on the other, six and six, divided by one
          hairline. */}
      <div className={styles.strip}>
        <p className={cn("text-4 leading-[var(--lh-body)]", styles.lede)}>
          {dict.hero.description}
        </p>

        <div className={styles.actions}>
          <a
            href={anchor("contact")}
            className={cn("apparatus text-2", styles.primary)}
          >
            {dict.hero.cta.primary}
            <span aria-hidden="true" className={styles.arrow}>
              &rarr;
            </span>
          </a>

          {/* The underline draws from the reading edge on hover AND on focus —
              a hover-only affordance is invisible to a keyboard. */}
          <a
            href={anchor("portfolio")}
            className={cn("hover-line apparatus text-2", styles.secondary)}
          >
            {dict.hero.cta.secondary}
          </a>
        </div>
      </div>
    </Sheet>
  );
}
