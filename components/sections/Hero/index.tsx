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
 * THE ONE BOLD MOVE: the proposition set large enough to reach both trims,
 * hanging from the top of the viewport, with nothing else above it. Everything
 * else on this screen is a hairline and two links. The reference earns its
 * authority the same way — the type IS the design, and the restraint around it
 * is what reads as confidence rather than decoration.
 *
 * MOTION: the two lines rise once, on load, staggered 110ms. Pure CSS, no
 * client boundary, no observer. The base state of .line is opacity 1 and only
 * the @keyframes starts at 0, so a line that never animates still renders —
 * the inverse of the scroll-reveal pattern that once hid whole sections here.
 * ------------------------------------------------------------------------- */

/**
 * Where the h1 breaks. AUTHORED PER LOCALE, never word-count-matched: English
 * breaks after "in" because "Digital Excellence" is the phrase, and Arabic
 * breaks after its own second word for the same reason.
 *
 * TWO lines, not three. Three lines of display type fills the viewport before
 * the closing strip has anywhere to sit, and the reference sets its own
 * headline on two. Only the break points live here — every word still comes
 * from hero.subtitle in the dictionary.
 */
const HEADLINE_BREAK: Record<Locale, readonly number[]> = {
  en: [3, 2],
  ar: [2, 2],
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
          under a scrim; this is the same device using the one real image the
          project owns. Held at .16 (.10 on dark) and grayscaled, it is texture
          rather than subject — you should register that the type is sitting on
          something, not that it is sitting on a screenshot.

          It is the SAME file the Work section renders, so it costs no extra
          request. aria-hidden and alt="" because it carries no information. */}
      <div aria-hidden="true" className={styles.media}>
        <Image
          src="/portfolio/rakeez-hr.png"
          alt=""
          width={1400}
          height={900}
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
            className={styles.line}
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
