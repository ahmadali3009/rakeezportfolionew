import Image from "next/image";

import { Sheet } from "@/components/frame/Sheet";
import { Signature } from "@/components/frame/Signature";
import { Code } from "@/components/type/Code";
import { TECHNOLOGIES } from "@/data/technologies";
import type { Dict } from "@/dictionaries/types";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/locales";

import { Case } from "./Case";
import styles from "./Technologies.module.css";

/* ---------------------------------------------------------------------------
 * § 03 — TECHNOLOGIES
 *
 * A compositor's type case laid on its side: unequal compartments holding the
 * sorts that are actually in the shop, with the specimen's own heading set as
 * the FIRST COMPARTMENT rather than above the row.
 *
 * That is the one move that makes "centred title plus logo strip" structurally
 * impossible, and it is why this section has no heading block at all. The hero
 * above it is 100svh of air with a loaded rail and 138px display type; this is
 * a compressed full-bleed band with a DELIBERATELY EMPTY rail and nothing above
 * text-6. The services section below it is inside the sheet with a fully loaded
 * rail and horizontal course rules; the only rules here are VERTICAL cell
 * dividers.
 *
 * SILENT. Nothing in this section moves — the stillness immediately after the
 * hero's ruled draw is what makes that draw read as one event rather than a
 * house animation style.
 *
 * AMBER-FREE (1 of 2, with team), so that services' rail tick and pricing's
 * band amber each land as an event.
 * ------------------------------------------------------------------------- */

const TITLE_ID = "technologies-title";

/**
 * Every mark in public/logos is drawn on a square viewBox — verified per file:
 * aws 16/16, docker 32/32, python 32/32, react 32/32, typescript 256/256,
 * postgresql 264/264, mongodb 512/512, nodejs 512/512 — so one intrinsic box
 * serves all eight. Images are `unoptimized` under output:'export', and an
 * <Image> with no dimensions reflows the row as each file decodes.
 */
const MARK_BOX = 34;

/**
 * Cell widths come from content and are therefore all different. The shared
 * chrome is only the divider and the padding; there is no width here, no
 * `flex-1`, and no `repeat(8, 1fr)`.
 */
const CELL =
  "flex flex-col border-e border-rule px-[clamp(20px,3.6vw,52px)] py-5 last:border-e-0";

export function Technologies({ dict, locale }: { dict: Dict; locale: Locale }) {
  const isAr = locale === "ar";

  return (
    <Sheet as="section" id="technologies" aria-labelledby={TITLE_ID}>
      {/*
        Full-bleed, and the rail track is deliberately left EMPTY — the first
        time on the page the margin carries nothing. Placing the bleed at
        `rail / edge` means its 50% resolves against the whole sheet, so the
        band is exactly 100vw in both directions with no direction branch.

        The two 1px --ink caps sit out here rather than on the scroller, so they
        run the full viewport width and stay put while the case scrolls under
        them. They are the top and bottom edges of the case.
      */}
      <div className="bleed border-y border-ink [grid-column:rail/edge]">
        <Case labelledBy={TITLE_ID}>
          {/* CELL 0 — the heading, set as the first compartment. */}
          <div className={cn(CELL, "justify-start")}>
            <h2
              className={cn(
                "font-display m-0 text-6 text-ink",
                isAr ? "leading-[1.34]" : "tracking-[-0.02em] leading-[0.98]",
              )}
              id={TITLE_ID}
              style={{
                /* Amiri carries no opsz / SOFT / WONK axes, and font-synthesis
                   is none — an unsupported axis request must not be made. */
                fontVariationSettings: isAr
                  ? undefined
                  : '"opsz" 48, "wght" 400, "SOFT" 0, "WONK" 1',
              }}
            >
              <span className="block">{dict.technologies.titlePrefix}</span>
              <span className="set-ital font-display block">
                {dict.technologies.titleHighlight}
              </span>
            </h2>

            <p
              className={cn(
                "font-body mt-2.5 mb-0 max-w-[30ch] text-ink-3",
                /* Noto Naskh at 13px sits under this site's legibility floor —
                   its dot clusters close up. Arabic takes the next step. */
                isAr ? "text-4 leading-[1.66]" : "text-3 leading-[1.45]",
              )}
            >
              {dict.technologies.subtitle}
            </p>

            {/* CELL FOOT — never above the heading; that position is an eyebrow.
                Previous signature was at the hero's RAIL FOOT, so this moves. */}
            <Signature
              className={cn(styles.sig, "mt-auto pt-6")}
              n={3}
              name={dict.sections.technologies}
            />
          </div>

          {/* CELLS 1–8 — the sorts. */}
          {TECHNOLOGIES.map((tech) => (
            <div
              className={cn(CELL, "items-center justify-center")}
              key={tech.file}
            >
              <Image
                /* Decorative: the name is printed beneath in text, so the mark
                   carries no information a reader would otherwise lose. */
                alt=""
                className={cn(styles.mark, "h-[34px] w-auto")}
                height={MARK_BOX}
                src={`/logos/${tech.file}`}
                width={MARK_BOX}
              />
              {/* Latin product names inside an Arabic document: each is a code,
                  isolated with <bdi dir="ltr"> so the run cannot reorder. */}
              <span className="mt-3.5 block text-1 whitespace-nowrap text-ink-4">
                <Code>{tech.name}</Code>
              </span>
            </div>
          ))}
        </Case>
      </div>
    </Sheet>
  );
}
