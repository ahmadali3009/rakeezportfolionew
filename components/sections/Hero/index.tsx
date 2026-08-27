import { Rail } from "@/components/frame/Rail";
import { Sheet } from "@/components/frame/Sheet";
import { Signature } from "@/components/frame/Signature";
import { Code } from "@/components/type/Code";
import { LEGAL } from "@/data/site";
import type { Dict } from "@/dictionaries/types";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/locales";
import styles from "./Hero.module.css";

/* ---------------------------------------------------------------------------
 * § 02 HERO — the title page of the proof, and specifically the galley's ruled
 * bed with the printer's baseline grid still showing under the type.
 *
 * THE ONE BOLD MOVE: the three headline baselines bleed past the type, past the
 * sheet, and off BOTH viewport trims, while the type itself sits back at c1-c10
 * on an inner .sheet and never crosses a trim. This replaced the earlier idea of
 * an overrunning third display LINE, which could only ever have existed in
 * English — the Arabic third line is six glyphs and reaches no trim at any
 * clamp value. A rule is structural, so the move is identical in both locales.
 * That is the standard every bold move on this site is held to.
 *
 * WHAT STAYS QUIET: three hairlines, one vertical rail rule, and nothing else.
 * No image, no gradient, no illustration, no particles, no scroll-cue chevron,
 * no badge, no background object of any kind. Amber appears exactly twice above
 * the fold — the pilcrow before the imprint line and the secondary CTA rule.
 *
 * hero.title is NOT set at display size. It prints once, small, above the first
 * rule: the wordmark is already in the header's rail track 46px higher up, and
 * printing it again at 138px would spend the whole page on a name.
 *
 * MOTION: RULING, once, on load — 1 of the 4 moments the whole document spends,
 * and the reason technologies immediately below is at absolute zero. It is pure
 * CSS in Hero.module.css so that it needs no client boundary, and every animated
 * element carries data-motion, which is the single hook globals.css uses to
 * disable all of it under prefers-reduced-motion.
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
 * The imprint. These are a printer's marks on a title page — a place of
 * printing and a year — not copy, so they are locale-independent Latin codes
 * and live beside the component exactly as the footer's CR and VAT do. Each one
 * goes through Code, so an Arabic page cannot reorder them.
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
  const isAr = locale === "ar";
  const lines = breakHeadline(dict.hero.subtitle, HEADLINE_BREAK[locale]);
  const last = lines.length - 1;

  /* Fraunces' optical-size, SOFT and WONK axes are Latin-only. Amiri carries
     none of them and font-synthesis:none is global, so asking for them on an
     Arabic page is at best ignored and at worst a silent fallback face. */
  const displayAxes = isAr
    ? undefined
    : { fontVariationSettings: '"opsz" 144, "wght" 300, "SOFT" 0, "WONK" 1' };

  return (
    <Sheet
      as="section"
      id="hero"
      aria-labelledby="hero-headline"
      className={styles.hero}
    >
      {/* THE IMPRINT LINE — hero.title, printed once and small, above rule 1.
          It is translated copy, so it is set in font-label (which remaps to IBM
          Plex Sans Arabic) and never in the Latin mono stack.

          The --ink-4 colour is set in the module, NOT as `text-ink-4` here.
          tailwind-merge classifies `text-1` and `text-ink-4` into the SAME
          conflict group (the scale step "1" is not a t-shirt size, so it falls
          through to text-colour) and silently drops the size — the imprint
          would print at inherited body size, which is the eyebrow Rule 0 bans. */}
      <p
        className={cn(
          "apparatus font-label text-1",
          "[grid-row:2] [grid-column:c1/c10]",
          styles.imprint,
        )}
      >
        {/* The pilcrow is a direction-NEUTRAL glyph: in a mixed run the bidi
            algorithm can move it to the far side of the words it introduces.
            Its own span with an explicit dir pins it to the reading edge. */}
        <span
          aria-hidden="true"
          dir={isAr ? "rtl" : "ltr"}
          className={styles.pilcrow}
        >
          &para;
        </span>
        {dict.hero.title}
      </p>

      {/* THE HEADLINE. hero.subtitle is the h1, broken into three line-blocks.
          Each block bleeds to 100vw and carries the hairline; the type inside
          sits back on an inner .sheet at c1-c10. */}
      <h1
        id="hero-headline"
        className={cn("[grid-row:3/6] [grid-column:rail/edge]", styles.headline)}
        style={displayAxes}
      >
        {lines.map((line, i) => (
          <span
            key={i}
            className={cn("bleed", styles.line)}
            style={{ "--i": i } as React.CSSProperties}
          >
            <span className={styles.rule} data-motion aria-hidden="true" />
            <span className="sheet">
              {/* c1-c10 at the galley. Below it the twelve tracks are ~7px
                  wide and c1-c10 cannot hold the opening line at the 44px
                  floor of --t-display, so the type takes the full measure —
                  still inside the sheet, so it still never crosses a trim. */}
              <span
                className={cn(
                  "[grid-column:c1/edge] galley:[grid-column:c1/c10]",
                  styles.type,
                )}
                data-motion
              >
                {i === last ? <em className="set-ital">{line}</em> : line}
              </span>
            </span>
          </span>
        ))}
      </h1>

      {/* THE LEDE — drop cap 1 of exactly 2 on the whole site (the other is
          about's description). globals.css disables it under :lang(ar), where a
          floated first glyph would detach from its joining run. */}
      <p
        className={cn(
          /* --ink-2 is in the module: `text-5` and `text-ink-2` collide in
             tailwind-merge and the size loses, taking the drop cap's cap-height
             with it. See the note on the imprint above. */
          "lede font-body text-5 leading-[var(--lh-body)]",
          "[grid-row:7] [grid-column:c1/edge] galley:[grid-column:c1/c6]",
          styles.lede,
        )}
        style={
          isAr ? undefined : { fontVariationSettings: '"opsz" 22, "wght" 350' }
        }
      >
        {dict.hero.description}
      </p>

      {/* Below galley the CTAs cannot share row 7 with a full-measure lede, so
          they take their own row; above galley they sit on the lede's block
          row at c7-c10, baseline-aligned to it. */}
      <div
        className={cn(
          "[grid-row:8] [grid-column:c1/edge] mt-[30px]",
          "galley:[grid-row:7] galley:[grid-column:c7/c10] galley:mt-0",
          styles.ctas,
        )}
      >
        <a
          href="#contact"
          className={cn("apparatus font-label text-2", styles.primary)}
        >
          {dict.hero.cta.primary}
        </a>
        {/* Ink AND mark: the underline is --mark, but the label is full --ink.
            --mark is 2.55:1 and may never carry an affordance on its own. */}
        <a
          href="#portfolio"
          className={cn("apparatus font-label text-2", styles.secondary)}
        >
          {dict.hero.cta.secondary}
        </a>
      </div>

      {/* THE MARGIN — the imprint hangs from rule 1 (see the row map in the
          module) and § 02 sits at the rail FOOT. Below galley the same DOM
          re-flows above the section as one horizontal strip. */}
      <Rail
        className={cn("galley:[grid-row:4/8]", styles.rail)}
        items={[
          <span key="place">
            <Code>{IMPRINT.city}</Code>
            {/* A drawn 1px rule, never a middle dot: a dot is direction-neutral
                and jumps sides in a mixed Arabic/Latin run. */}
            <span className={styles.railSep} aria-hidden="true" />
            <Code>{IMPRINT.country}</Code>
          </span>,
          <Code key="est">{IMPRINT.established}</Code>,
          <Code key="cr">CR&nbsp;{LEGAL.cr}</Code>,
          <Signature key="sig" n={2} name={dict.sections.hero} />,
        ]}
      />
    </Sheet>
  );
}
