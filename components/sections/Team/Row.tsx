"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { Signature } from "@/components/frame/Signature";
import { cn } from "@/lib/cn";

import styles from "./Team.module.css";

export type Portrait = {
  /** Dictionary key — stable, and never the filename. */
  key: string;
  /** Also the alt text: a portrait's only correct description is who it is. */
  name: string;
  designation: string;
  file: string;
  w: number;
  h: number;
};

/**
 * THE ROW.
 *
 * Five constant-scale portraits at two block-axis offsets, threaded on one
 * continuous full-bleed hairline, with TWO EMPTY GRID COLUMNS breaking the
 * rhythm — the inverse of every avatar row ever shipped. c5 and c10 carry no
 * portrait; c5 carries the signature, c10 carries nothing at all and must stay
 * that way.
 *
 * Placements are written out literally rather than composed, because Tailwind's
 * scanner reads source text: a template string emits no class at build time.
 *
 * Above galley all five sit in ONE grid row at the charter's columns. Below it
 * the rail track is zero, the row re-flows 2 + 2 + 1, the block-axis offsets
 * are preserved, and the threading rule is dropped (see the module CSS).
 *
 * THE PORTRAITS DO NOT FADE. They used to, staggered by a progress-keyed
 * `--fade-delay`, released by an IntersectionObserver — and measured in a
 * browser the observer never reported, so all five sat at opacity 0 forever.
 * Content is no longer gated on an observer anywhere in this section; only the
 * threading rule is, and its failure mode is simply "already drawn".
 * See the note above `.figure` in Team.module.css.
 */
const BLOCKS = [
  {
    place:
      "[grid-column:c1/c7] [grid-row:1] galley:[grid-column:c1/c3] galley:[grid-row:1]",
    offset: false,
  },
  {
    place:
      "[grid-column:c7/edge] [grid-row:1] galley:[grid-column:c3/c5] galley:[grid-row:1]",
    offset: true,
  },
  {
    place:
      "[grid-column:c1/c7] [grid-row:2] galley:[grid-column:c6/c8] galley:[grid-row:1]",
    offset: false,
  },
  {
    place:
      "[grid-column:c7/edge] [grid-row:2] galley:[grid-column:c8/c10] galley:[grid-row:1]",
    offset: true,
  },
  {
    place:
      "[grid-column:c1/c7] [grid-row:3] galley:[grid-column:c11/edge] galley:[grid-row:1]",
    offset: false,
  },
] as const;

export function Row({
  portraits,
  sigName,
  isAr,
}: {
  portraits: ReadonlyArray<Portrait>;
  sigName: string;
  isAr: boolean;
}) {
  const strip = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = strip.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }

    setArmed(true);

    let frame = 0;
    const io = new IntersectionObserver(
      (records) => {
        if (!records.some((r) => r.isIntersecting)) return;
        io.disconnect();
        // One frame of daylight: a strip already on screen at mount would arm
        // and resolve inside the same paint, and the draw would never be seen.
        frame = requestAnimationFrame(() => setShown(true));
      },
      { threshold: 0.2 },
    );

    io.observe(node);
    return () => {
      io.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    /*
      FULL-BLEED. `.bleed` placed at `rail / edge` resolves its 50% against the
      whole sheet, so the strip is exactly 100vw in both directions with no
      direction branch. It is the containing block for the threading rule.
    */
    <div
      ref={strip}
      className={cn(
        "bleed relative [grid-column:rail/edge]",
        armed && styles.armed,
        shown && styles.shown,
      )}
    >
      {/* The thread. First in DOM and unpositioned relative to the portraits,
          which ARE positioned — so tree order alone puts the opaque plates over
          the hairline and it visibly threads behind them. No z-index needed,
          and none may be added: a stacking context here would trap the rule. */}
      <span aria-hidden="true" className={styles.thread} data-motion />

      {/* The 12-column field returns inside the bleed. */}
      <div className="sheet gap-y-[46px] galley:gap-y-0">
        {portraits.map((person, i) => (
          <figure
            className={cn(
              styles.figure,
              BLOCKS[i].place,
              /* Block axis only — the one axis that does not flip. */
              BLOCKS[i].offset && "mt-[34px]",
              "relative m-0",
            )}
            data-motion
            key={person.key}
            /* No inline style: the portraits no longer fade, so the progress-keyed
               --fade-delay they consumed is gone with it. The rule still sweeps. */
          >
            <Image
              alt={person.name}
              className={cn(styles.portrait, "block h-auto w-full")}
              height={person.h}
              src={`/team/${person.file}`}
              width={person.w}
            />

            <figcaption className="pt-3">
              <span
                className={cn(
                  styles.name,
                  "font-display block text-balance text-ink",
                  /* Amiri renders visibly smaller than Fraunces at one size. */
                  isAr ? "text-5" : "text-4",
                )}
              >
                {person.name}
              </span>
              <span
                className={cn(
                  styles.designation,
                  "apparatus mt-1.5 block max-w-[18ch] text-ink-4",
                  /* font-label resolves to Plex Arabic with tracking zeroed,
                     which loses the weight Martian Mono carried; 9.5px Arabic
                     is under this site's legibility floor. */
                  isAr ? "text-2" : "text-1",
                )}
              >
                {person.designation}
              </span>
            </figcaption>
          </figure>
        ))}

        {/* c5 — empty of people, and the signature's ninth distinct position on
            the site. It sits ON the threading rule; c10 stays wholly empty.
            Below galley the cell is static and the mark closes the section. */}
        <div
          className={cn(
            styles.sigCell,
            "mt-[10px] [grid-column:c1/edge] [grid-row:4]",
            "galley:mt-0 galley:[grid-column:c5/c6] galley:[grid-row:1]",
          )}
        >
          <Signature className={cn(styles.sigMark, styles.sig)} n={10} name={sigName} />
        </div>
      </div>
    </div>
  );
}
