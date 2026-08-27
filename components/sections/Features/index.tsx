import type { Dict } from "@/dictionaries/types";
import type { Locale } from "@/lib/locales";

import { Rail } from "@/components/frame/Rail";
import { Sheet } from "@/components/frame/Sheet";
import { Signature } from "@/components/frame/Signature";
import { Code } from "@/components/type/Code";
import { cn } from "@/lib/cn";

import styles from "./Features.module.css";

/**
 * § 07 — FEATURES.
 *
 * The footnote apparatus at the foot of a page: set below a SHORT rule, in the
 * smallest type on the site, in two columns divided by one hairline column
 * rule, keyed by reference marks. It lands immediately after about's text-8
 * figures, so the whole section is a single scale inversion — boldness spent on
 * restraint, which is the only answer to "six features" that an icon grid
 * cannot survive.
 *
 * SILENT. No scroll reveal, no interaction response, no hover, no numbering of
 * the six (they are not a sequence), no icons, no cards, no enclosing rectangle.
 */

/** Dictionary order, and the only order. */
const ENTRIES = [
  "fastDelivery",
  "support247",
  "modernTech",
  "scalable",
  "pricing",
  "agile",
] as const;

/**
 * The Latin reference-mark series. It has no Arabic counterpart — the Arabic
 * footnote convention is a parenthesised numeral — so the series is swapped
 * wholesale under `ar` rather than transliterated. Deliberately NOT Arabic-Indic
 * (١)…(٦): this site renders Western digits in Arabic because the translator
 * wrote them into ar.json, and mixing two numeral conventions inside one page is
 * worse than committing to either.
 */
const MARKS_LATIN = ["*", "\u2020", "\u2021", "\u00A7", "\u2016", "\u00B6"] as const;

const ADDITIONAL = ["quality", "security", "analytics"] as const;

/** U+2003 EM SPACE — the printed gap between a run-in head and its text. */
const EM_SPACE = "\u2003";

/**
 * A reference mark. Both forms are neutral-direction glyphs, so each takes an
 * explicit `dir` of its own: the Arabic parentheses would otherwise mirror
 * around the numeral, and a bare dagger can migrate to the wrong side of the
 * run-in head it belongs to. `aria-hidden`, because the mark keys nothing a
 * screen reader can follow — the entry it marks is the next thing in the same
 * paragraph, which is exactly why the run-in setting is the accessible one.
 */
function RefMark({ index, locale }: { index: number; locale: Locale }) {
  return (
    <span aria-hidden="true" className="me-[0.34em] align-super text-1 text-amber">
      {locale === "ar" ? (
        <Code>({index + 1})</Code>
      ) : (
        <span dir="ltr" className="font-label">
          {MARKS_LATIN[index]}
        </span>
      )}
    </span>
  );
}

/** A drawn 1px x 10px stroke. Never a `·` — a neutral glyph jumps sides. */
function Tick() {
  return (
    <span aria-hidden="true" className="inline-block h-[10px] w-px shrink-0 bg-mark" />
  );
}

export function Features({ dict, locale }: { dict: Dict; locale: Locale }) {
  const t = dict.features;
  const isAr = locale === "ar";

  /* Naskh at 13px — dots below the baseline, marks above — is under the
     legibility floor, so the footnote body rises one step in Arabic and the
     section is simply accepted as roughly 20% taller. */
  const bodySize = isAr ? "text-4" : "text-3";

  /* Naskh stacks dots below the baseline and marks above it; 1.6 collides.
     --lh-body is already 1.78 under :root:lang(ar) for exactly this reason. */
  const bodyLeading = isAr ? "leading-[var(--lh-body)]" : "leading-[1.6]";

  return (
    <Sheet
      as="section"
      id="features"
      aria-labelledby="features-title"
      className={cn(styles.footnotes, "pt-[26px]")}
    >
      {/* The margin carries the badge and nothing else. No prose note, and no
          signature — § 07 is printed on the short rule instead. */}
      <Rail items={[t.badge]} />

      <h2
        id="features-title"
        className="apparatus mb-[10px] font-label text-2 text-ink [grid-column:c1_/_span_6]"
      >
        {t.title}
      </h2>

      <p
        className={cn(
          "set-ital max-w-[54ch] font-body text-4 text-ink-3 [grid-column:c1_/_span_6]",
          isAr && "leading-[var(--lh-body)]",
        )}
      >
        {t.subtitle}
      </p>

      {/* THE SHORT RULE. A footnote rule is a third of the measure and never the
          full one — the partial rule is the entire signal that what follows is
          apparatus rather than text. The signature sits ON it at its inline-end
          terminus, breaking it the way a printed folio breaks a border. */}
      <div className="mt-[30px] mb-[26px] [grid-column:c1_/_span_10]">
        <div className="relative w-1/3 min-w-[160px] border-t border-ink">
          <Signature
            n={7}
            name={dict.sections.features}
            className="absolute end-0 -top-[6px] bg-paper ps-[12px] leading-none"
          />
        </div>
      </div>

      {/* THE APPARATUS FIELD. One uninterrupted wall of text at one size in one
          ink, flowing through two columns divided by a single hairline. There
          are no rules between the entries at all. Below the galley breakpoint
          the measure cannot carry two columns and the field sets as one. */}
      <div
        className={cn(
          "[grid-column:c1_/_span_10]",
          "galley:columns-2 galley:[column-gap:var(--gut)] galley:[column-rule:1px_solid_var(--rule)]",
        )}
      >
        {ENTRIES.map((key, i) => {
          const entry = t[key];
          return (
            <p
              key={key}
              className={cn(
                "mb-[18px] break-inside-avoid font-body text-ink-2",
                bodySize,
                bodyLeading,
              )}
            >
              <RefMark index={i} locale={locale} />
              <span className="apparatus font-label text-2 text-ink">
                {entry.title}
              </span>
              {EM_SPACE}
              {entry.description}
            </p>
          );
        })}
      </div>

      {/* The overflow line, set as a compositor's slip: three names on --field
          ground joined by drawn ticks. No pill, no radius, no border, no count. */}
      <div className="mt-[30px] border-t border-rule pt-[20px] [grid-column:c1_/_span_10]">
        <h3 className="apparatus font-label text-1 text-ink-4">
          {t.additionalTitle}
        </h3>

        {/* A list, not a paragraph. The ticks between the three names are
            aria-hidden strokes, so as prose the run would be announced as one
            unpunctuated string — and the copy is fixed, so a comma cannot be
            invented. `<ul>` restores the boundary for free; Tailwind's preflight
            already strips the marker and the box stays inline-flex, so nothing
            about the slip changes visually. */}
        <ul className="mt-[12px] inline-flex max-w-full flex-wrap items-center gap-x-[14px] gap-y-[8px] bg-field px-[16px] py-[10px] font-label text-2 text-ink-2">
          {ADDITIONAL.map((key, i) => (
            <li key={key} className="inline-flex items-center gap-x-[14px]">
              {i > 0 && <Tick />}
              {t.additional[key]}
            </li>
          ))}
        </ul>
      </div>
    </Sheet>
  );
}
