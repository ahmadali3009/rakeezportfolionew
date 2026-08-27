"use client";

import { Fragment, useEffect, useRef } from "react";
import { Code } from "@/components/type/Code";
import styles from "./About.module.css";

export type Annal = {
  /** A real year, not an index. The 2021 → 2023 gap stays visible. */
  year: string;
  title: string;
  description: string;
};

/**
 * Class strings are plain, not run through `cn()` — see the note at the top of
 * index.tsx. tailwind-merge does not recognise this project's `text-1` …
 * `text-8` scale as font sizes and deletes them against any text colour in the
 * same merged string.
 */

/**
 * Row placement, written out literally so Tailwind's scanner can see every
 * class it has to emit; a template string would produce nothing at build time.
 *
 * Above the galley breakpoint THE YEAR OCCUPIES THE c11 CELL OF THE SAME GRID
 * ROW AS ITS ENTRY. That is the entire keying mechanism: there are no vertical
 * offsets, so nothing can drift at --lh-body 1.78 and a year can never fall out
 * of the fore-edge. Below it the fore-edge collapses and each pair takes two
 * rows, year first, so the year reads as its entry's opening line.
 *
 * Sheet rows 1-4 hold the statement, the figure line and the sidehead, so the
 * annals begin at row 5 on the galley and at row 7 collapsed.
 */
const ROWS = [
  { year: "[grid-row:7] galley:[grid-row:5]", entry: "[grid-row:8] galley:[grid-row:5]" },
  { year: "[grid-row:9] galley:[grid-row:6]", entry: "[grid-row:10] galley:[grid-row:6]" },
  { year: "[grid-row:11] galley:[grid-row:7]", entry: "[grid-row:12] galley:[grid-row:7]" },
  { year: "[grid-row:13] galley:[grid-row:8]", entry: "[grid-row:14] galley:[grid-row:8]" },
] as const;

const YEAR_CLASS =
  "[grid-column:c1/edge] border-t border-rule pt-[20px] text-start " +
  "galley:[grid-column:c11/edge] galley:self-start galley:border-t-0 galley:pt-[22px] galley:text-end";

const ENTRY_CLASS =
  "[grid-column:c1/edge] border-t-0 border-rule pb-[22px] " +
  "galley:[grid-column:c1/c10] galley:border-t galley:pt-[22px]";

/**
 * GROUP C — the annals, and the only motion this section is permitted.
 *
 * RULING: the c11 dateline rule scales 0 → 1 on the block axis, and the four
 * year marks fade in at 80ms offsets as it passes them. `once: true` by
 * construction — the observer disconnects on first intersection. The figures in
 * Group B explicitly do not count up, and nothing else in this section moves.
 *
 * The draw is on the BLOCK axis, the only axis that does not flip, so it reads
 * identically in both locales with no direction branch anywhere. Every animated
 * node carries `data-motion`, so the single `prefers-reduced-motion` query in
 * globals.css lands the rule and all four years in their end state.
 *
 * The two state classes are added to the DOM imperatively rather than through
 * React state: this component re-renders nothing, and — more importantly — the
 * server-rendered markup is the FINISHED frame. A client with JS disabled, or
 * one where hydration never completes, shows the rule and all four years rather
 * than four blank cells and an invisible margin.
 *
 * The wrapper is `display: contents`: it carries the state class the two
 * cascades in About.module.css hang off, while its children remain direct grid
 * items of the sheet — which is what lets a year share a grid row with its
 * entry instead of being positioned against it.
 */
export function Annals({ entries }: { entries: ReadonlyArray<Annal> }) {
  const wrap = useRef<HTMLDivElement>(null);
  const first = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = wrap.current;
    const node = first.current;
    if (!box || !node || typeof IntersectionObserver === "undefined") return;

    box.classList.add(styles.armed);

    let frame = 0;
    const io = new IntersectionObserver(
      (records) => {
        if (!records.some((r) => r.isIntersecting)) return;
        io.disconnect();
        // One frame of daylight: a group already on screen at mount would arm
        // and resolve inside the same paint, and the draw would never be seen.
        frame = requestAnimationFrame(() => box.classList.add(styles.shown));
      },
      { threshold: 0.15 },
    );

    io.observe(node);
    return () => {
      io.disconnect();
      if (frame) cancelAnimationFrame(frame);
      box.classList.remove(styles.armed, styles.shown);
    };
  }, []);

  return (
    <div ref={wrap} className="contents">
      {/* The dateline: a continuous hairline down c11's inline-start edge,
          spanning all four annal rows. It moves to the other margin under RTL
          because the named grid line does, not because anything compensates. */}
      <span
        data-motion
        aria-hidden="true"
        className={`${styles.annalRule} hidden w-px [justify-self:start] bg-rule galley:block galley:[grid-column:c11/c12] galley:[grid-row:5/9]`}
      />

      {entries.map((entry, i) => (
        <Fragment key={entry.year}>
          <div
            data-motion
            style={{ transitionDelay: `${i * 80}ms` }}
            className={`${styles.year} ${ROWS[i].year} ${YEAR_CLASS}`}
          >
            {/* Western digits in Arabic too, per lib/digits.ts — a year is a
                figure the translator already wrote that way. <Code> isolates the
                run so an RTL paragraph cannot reorder it, and the face and size
                come from the section's own custom properties, so the collapse to
                a run-in date needs no second DOM node to read the year twice. */}
            <Code
              className="text-ink"
              style={{
                fontFamily: "var(--year-face)",
                fontSize: "var(--year-size)",
                fontVariationSettings: '"wdth" 92, "wght" 600',
                fontVariantNumeric: "tabular-nums slashed-zero",
              }}
            >
              {entry.year}
            </Code>
          </div>

          <div
            ref={i === 0 ? first : undefined}
            className={`${ROWS[i].entry} ${ENTRY_CLASS}`}
          >
            <h4 className="text-ink font-display text-5 text-balance">{entry.title}</h4>
            <p className="mt-2 max-w-[52ch] text-ink-2 font-body text-4 leading-[var(--lh-body)]">
              {entry.description}
            </p>
          </div>
        </Fragment>
      ))}
    </div>
  );
}
