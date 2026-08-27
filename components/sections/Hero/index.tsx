import { Sheet } from "@/components/frame/Sheet";
import { Code } from "@/components/type/Code";
import { LEGAL } from "@/data/site";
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
 * THE ONE BOLD MOVE: the company's own proposition set at up to 256px, filling
 * the viewport, with nothing else competing. Everything else here is a hairline
 * and a label. The reference site earns its authority the same way — the type
 * is the design, and restraint everywhere else is what makes it read as
 * confidence rather than decoration.
 *
 * MOTION: the three lines rise once, on load, staggered 90ms. Pure CSS, no
 * client boundary, no observer. The base state of .line is opacity 1 and only
 * the @keyframes starts at 0, so a line that never animates still renders —
 * the inverse of the scroll-reveal pattern that once hid whole sections here.
 * ------------------------------------------------------------------------- */

/**
 * Where the h1 breaks. AUTHORED PER LOCALE, never word-count-matched: English
 * breaks after "in" because "Digital Excellence" is the phrase, and Arabic
 * breaks after its own second word for the same reason. Only the break points
 * live here — every word still comes from hero.subtitle in the dictionary.
 */
const HEADLINE_BREAK: Record<Locale, readonly number[]> = {
  en: [3, 1, 1],
  ar: [2, 1, 1],
};

/**
 * The imprint. A printer's marks on a title page — a place of printing and a
 * year — not copy, so they are locale-independent Latin codes and live beside
 * the component exactly as the footer's CR and VAT do. Each goes through Code,
 * so an Arabic page cannot reorder them.
 */
const IMPRINT = {
  city: "RIYADH",
  country: "KSA",
  established: "EST. 2020",
} as const;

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
      {/* THE IMPRINT BAR. Translated name at the reading edge, Latin document
          codes at the fore-edge. The name is set in .apparatus (which remaps to
          IBM Plex Sans Arabic); the codes are <Code>, isolated LTR. Mixing
          those two up is the most common defect in this codebase's history. */}
      <div className={styles.imprint}>
        <span className="apparatus text-2 text-ink">{dict.hero.title}</span>

        <span className={cn(styles.codes, "text-2")}>
          <Code>{IMPRINT.city}</Code>
          <span aria-hidden="true" className={styles.sep} />
          <Code>{IMPRINT.country}</Code>
          <span aria-hidden="true" className={styles.sep} />
          <Code>{IMPRINT.established}</Code>
          <span aria-hidden="true" className={styles.sep} />
          <Code>CR&nbsp;{LEGAL.cr}</Code>
        </span>
      </div>

      {/* THE HEADLINE. hero.subtitle, uppercased by .display and broken into
          three line-blocks at authored points. */}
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

      {/* THE CLOSING STRIP, pinned to the bottom of the viewport: the
          proposition on the reading side, the two ways forward on the other,
          divided by one hairline. */}
      <div className={styles.strip}>
        <p className={cn("text-4 leading-[var(--lh-body)]", styles.lede)}>
          {dict.hero.description}
        </p>

        <div className={styles.actions}>
          <a href={anchor("contact")} className={cn("apparatus text-2", styles.primary)}>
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
