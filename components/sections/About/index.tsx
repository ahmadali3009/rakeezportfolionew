import type { Dict } from "@/dictionaries/types";
import type { Locale } from "@/lib/locales";

import { Sheet } from "@/components/frame/Sheet";
import { Signature } from "@/components/frame/Signature";
import { Code } from "@/components/type/Code";
import { LANDMARKS } from "@/data/sections";
import { STATS } from "@/data/stats";

import { Annals, type Annal } from "./Annals";
import styles from "./About.module.css";

const ABOUT = LANDMARKS.find((l) => l.id === "about")!;

/**
 * WHY THERE IS NO `cn()` IN THIS SECTION.
 *
 * `cn()` runs tailwind-merge, and tailwind-merge does not know this project's
 * type scale: `text-1` … `text-8` are not t-shirt sizes, so it files them under
 * text-COLOUR and silently deletes the size whenever a colour is present in the
 * same merged string. Verified against the installed tailwind-merge:
 *
 *   twMerge("font-display text-8 text-ink")  ->  "font-display text-ink"
 *
 * Every className here is therefore a plain string, which React passes through
 * untouched. The one place a merge is unavoidable is inside <Signature> and
 * <Code>, which call `cn()` themselves — see the note on the Signature below.
 */

/**
 * THE FIGURES — see data/stats.ts.
 *
 * They live in `data/` rather than here because they are claims about the
 * client's business, not layout decisions, and because two of them were
 * previously derived in this file ("30+" clients, "5+" years) from reasoning
 * about the timeline rather than from any source. The published values on the
 * old site are 50 / 50 / 3 / 100; those are the only attested numbers, they are
 * stale, and they are flagged for the client in data/stats.ts.
 */
const FIGURES = STATS;

/**
 * Track widths are set by LABEL LENGTH, so the figure line reads optically even
 * rather than mechanically equal. The Arabic labels are a different set of
 * lengths, so the ratio is re-authored per locale instead of being reused and
 * hoped for.
 */
const FIGURE_TRACKS: Record<Locale, string> = {
  en: "1.15fr 1fr 0.85fr 1.1fr",
  ar: "1fr 1.1fr 1.25fr 1.05fr",
};

/**
 * Real years, in order. This is a genuine sequence, so it is genuinely
 * numbered — and the gap between 2021 and 2023 is left visible rather than
 * being smoothed into 01 / 02 / 03 / 04.
 */
const YEARS = ["2020", "2021", "2023", "2025"] as const satisfies ReadonlyArray<
  keyof Dict["about"]["timeline"]
>;

/** The run-in sidehead's gap. An em space — not two spaces, not a colon. */
const EM_SPACE = "\u2003";

/** Shared by the four figures and the four labels hanging beneath them. */
const FIGURE_PAD = "pe-[clamp(12px,2vw,26px)]";

/**
 * A run-in sidehead: the label set inline in the same paragraph as its text,
 * the way a chronicle prints a marginal head that has run into the measure.
 * Deliberately not three cards, not a 3-up grid, not three icons — and with no
 * superscript marker, which in Arabic is readable as a diacritic.
 */
function Credo({ head, body }: { head: string; body: string }) {
  return (
    <p className="font-body text-4 leading-[var(--lh-body)] text-ink-2">
      <span className="apparatus font-label text-2 text-ink">{head}</span>
      {EM_SPACE}
      {body}
    </p>
  );
}

export function About({ dict, locale }: { dict: Dict; locale: Locale }) {
  const about = dict.about;

  const annals: ReadonlyArray<Annal> = YEARS.map((year) => ({
    year,
    title: about.timeline[year].title,
    description: about.timeline[year].description,
  }));

  return (
    <Sheet
      as="section"
      id={ABOUT.id}
      aria-labelledby="about-statement"
      className={styles.section}
    >
      {/* ---- GROUP A — the statement -------------------------------------
          The rail is EMPTY in this section: the apparatus moves to the
          FORE-EDGE for the first and only time in the document. The signature
          sits on the heading's own grid row at c11, never above it — above a
          heading is the one position that would turn it back into an eyebrow.
          Below the galley breakpoint the fore-edge has nowhere to go, so it
          re-flows as a ruled strip, matching the frame's collapsed rail.

          `text-[length:var(--text-1)]` is not belt-and-braces: <Signature> sets
          its own `text-1` through cn(), where tailwind-merge drops it against
          the component's own `text-ink-4`. An arbitrary length IS recognised as
          a font-size and survives that merge, restoring the intended 9.5px
          without reaching into a shared component this section does not own. */}
      <Signature
        n={ABOUT.n}
        name={dict.sections.about}
        className={
          "text-[length:var(--text-1)] [grid-row:1] [grid-column:c1/edge] mb-[18px] " +
          "border-b border-rule pb-[10px] " +
          "galley:[grid-column:c11/edge] galley:mb-0 galley:[justify-self:end] " +
          "galley:self-start galley:border-b-0 galley:pb-0"
        }
      />

      <h2
        id="about-statement"
        className={`${styles.statementTitle} [grid-row:2] [grid-column:c1/edge] text-ink font-display text-8 text-balance galley:[grid-row:1] galley:[grid-column:c1/c9]`}
      >
        {about.subtitle}
      </h2>

      {/* Drop cap 2 of 2 on the whole site — the last one. globals.css disables
          it under :lang(ar), where a floated first glyph would detach from its
          joining run; nothing here substitutes a decorative first line. */}
      <p className="lede [grid-row:3] [grid-column:c1/edge] mt-[26px] max-w-[58ch] text-ink-2 font-body text-5 leading-[1.62] galley:[grid-row:2] galley:[grid-column:c1/c7] galley:mt-[clamp(30px,3.4vw,46px)]">
        {about.description}
      </p>

      <div className="[grid-row:4] [grid-column:c1/edge] mt-[30px] space-y-[18px] galley:[grid-row:2] galley:[grid-column:c7/edge] galley:mt-[clamp(30px,3.4vw,46px)]">
        <Credo head={about.mission} body={about.missionText} />
        <Credo head={about.vision} body={about.visionText} />
        <Credo head={about.values} body={about.valuesText} />
      </div>

      {/* ---- GROUP B — the figure line ------------------------------------
          One ink rule; the four figures sit ON it and the four labels hang
          BENEATH it. No vertical dividers and no cap rule above, which is what
          keeps this from reading as technologies' compartment row at another
          scale, or as pricing's full-height ledger columns. */}
      {/* A real <dl>: each figure and its label are ONE pair in the DOM, so a
          screen reader reads "Projects Completed — 50+" four times instead of
          four bare numerals followed, much later, by four orphaned labels. The
          pair's wrapper is `display: contents`, so both cells stay direct grid
          items of this row and the visual order (figure on the rule, label
          hanging beneath) is set by explicit row/column, not by DOM order.
          Column indices are plain numbers and flip with the grid under RTL. */}
      <dl
        className="[grid-row:5] [grid-column:c1/edge] mt-[clamp(62px,7.4vw,100px)] grid gap-x-0 galley:[grid-row:3]"
        style={{ gridTemplateColumns: FIGURE_TRACKS[locale] }}
      >
        {FIGURES.map((f, i) => {
          /* The fore-edge cell carries no trailing space — the rule ends where
             the sheet ends. "Last" is the last DOM pair, which is the inline-end
             cell in both directions. */
          const pad = i === FIGURES.length - 1 ? "" : FIGURE_PAD;
          return (
            <div key={f.key} className="contents">
              <dt
                className={`apparatus pt-[12px] ${pad} text-ink-4 font-label text-1`}
                style={{ gridColumn: `${i + 1}`, gridRow: "2" }}
              >
                {about.stats[f.key]}
              </dt>
              <dd
                className={`self-end border-b border-ink pb-[4px] ${pad}`}
                style={{ gridColumn: `${i + 1}`, gridRow: "1" }}
              >
                {/* `+` and `%` are neutral-direction characters and would migrate
                    to the wrong side of the numeral in an Arabic run — <Code>
                    isolates each figure. wght 600, never 700: font-synthesis is
                    none and IBM Plex Sans Arabic is loaded at 400/500/600, so a
                    700 request degrades silently in Arabic rather than failing
                    loudly. */}
                <Code
                  className={`${styles.figureValue} text-ink`}
                  style={{
                    fontFamily: "var(--f-grot)",
                    fontSize: "var(--text-8)",
                    fontVariationSettings: '"wdth" 92, "wght" 600',
                    fontVariantNumeric: "tabular-nums slashed-zero",
                  }}
                >
                  {f.value}
                </Code>
              </dd>
            </div>
          );
        })}
      </dl>

      {/* ---- GROUP C — the annals ----------------------------------------- */}
      {/* The section's one amber mark, and the global budget's reason for it:
          the audit permits exactly two amber-free sections (technologies, team)
          and about is not one of them. A ¶ is the mark a chronicle actually
          uses to open a new run of text, it is --amber as TEXT (4.75:1 light /
          9.53:1 dark, never --mark), it carries no state, and it exists
          identically in both locales. It is a neutral-direction glyph, so it
          takes its own span with an explicit dir — `[dir]` gets
          `unicode-bidi: isolate` from the UA sheet — and it is aria-hidden so
          the heading's accessible name stays the translated string alone. */}
      <h3 className="apparatus [grid-row:6] [grid-column:c1/edge] mt-[clamp(62px,7.4vw,100px)] mb-[24px] text-ink font-label text-2 galley:[grid-row:4] galley:[grid-column:c1/c5]">
        <span aria-hidden="true" dir="ltr" className="me-[0.5em] text-amber">
          ¶
        </span>
        {about.journeyTitle}
      </h3>

      <Annals entries={annals} />
    </Sheet>
  );
}
