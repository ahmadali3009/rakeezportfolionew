"use client";

import { Eyebrow } from "@/components/frame/Eyebrow";
import { LANDMARKS, type SectionId } from "@/data/sections";
import { useActiveLandmark } from "./active";
import styles from "./Header.module.css";

/**
 * THE GUIDE WORD.
 *
 * A dictionary's running head names what is under the reader's eye right now,
 * not what exists — so this prints `NN — NAME` of the section currently in the
 * band just below the ink rule. It is the header's whole reason for carrying no
 * signature of its own: it is the apparatus that prints every other section's.
 *
 * It is also the site's only scroll-progress affordance. There is no progress
 * bar, no dot column, no section counter and no scroll-linked background —
 * this replaces all of them.
 *
 * THE OBSERVER MOVED TO active.ts and is now shared with the nav, which reads
 * the same value one altitude coarser. That is not a refactor for its own
 * sake: two indicators sitting three columns apart in a 46px strip must be
 * reading the same number, and while this one observed and the nav read the
 * URL fragment they disagreed for the whole of every scroll. The nav names the
 * region and this names the section.
 */
export function GuideWord({ names }: { names: Record<SectionId, string> }) {
  const active = useActiveLandmark();
  const landmark = LANDMARKS.find((l) => l.id === active) ?? LANDMARKS[0];

  return (
    /* c8-c10, and `text-align: start` — never left. The guide word hangs off
       the same edge the text field starts from, in both directions.

       IT STANDS DOWN BETWEEN 980px AND 1180px. The nav needs c1-c8 to set five
       labels without overflowing, and at those widths the columns are narrow
       enough that the row reaches into c8 anyway — measured, not estimated.
       The guide word is apparatus, and apparatus yields to the destinations:
       a collision between them costs both, while dropping this one costs a
       reading the reader can still get from the section's own eyebrow bar
       a few pixels below. It returns the moment the columns can carry both. */
    <div className="hidden text-start whitespace-nowrap wide:block wide:self-center wide:[grid-column:c8/c10]">
      {/* Keyed so the 140ms fade replays on every change. `data-motion` hands
          the whole thing to the reduced-motion query in globals.css, which
          swaps it for an instant change rather than removing the guide word. */}
      <span key={active} data-motion className={styles.guideFade}>
        <Eyebrow variant="inline" n={landmark.n} name={names[active]} />
      </span>
    </div>
  );
}
