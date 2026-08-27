"use client";

import { useEffect, useRef, useState } from "react";
import { Eyebrow } from "@/components/frame/Eyebrow";
import { LANDMARKS, type SectionId } from "@/data/sections";
import styles from "./Header.module.css";

/**
 * THE GUIDE WORD.
 *
 * A dictionary's running head names what is under the reader's eye right now,
 * not what exists — so this prints `§ NN NAME` of the section currently in the
 * band just below the ink rule. It is the header's whole reason for carrying no
 * signature of its own: it is the apparatus that prints every other section's.
 *
 * It is also the site's only scroll-progress affordance. There is no progress
 * bar, no dot column, no section counter and no scroll-linked background —
 * this replaces all of them.
 *
 * The observation band starts 47px down (the chrome's own height plus its rule)
 * and ends at 45% of the viewport, and the LAST landmark intersecting it wins:
 * a long section whose head has already passed the rule still holds the guide
 * word until the next section's head crosses it.
 */
export function GuideWord({ names }: { names: Record<SectionId, string> }) {
  const [active, setActive] = useState<SectionId>(LANDMARKS[0].id);
  const seen = useRef<Set<string>>(new Set());

  useEffect(() => {
    const observed = LANDMARKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (observed.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) seen.current.add(entry.target.id);
          else seen.current.delete(entry.target.id);
        }
        for (let i = LANDMARKS.length - 1; i >= 0; i--) {
          if (seen.current.has(LANDMARKS[i].id)) {
            setActive(LANDMARKS[i].id);
            return;
          }
        }
      },
      { rootMargin: "-47px 0px -45% 0px", threshold: 0 },
    );

    for (const el of observed) io.observe(el);
    return () => io.disconnect();
  }, []);

  const landmark = LANDMARKS.find((l) => l.id === active) ?? LANDMARKS[0];

  return (
    /* c8-c10, and `text-align: start` — never left. The guide word hangs off
       the same edge the text field starts from, in both directions. */
    <div className="hidden text-start whitespace-nowrap galley:block galley:self-center galley:[grid-column:c8/c10]">
      {/* Keyed so the 140ms fade replays on every change. `data-motion` hands
          the whole thing to the reduced-motion query in globals.css, which
          swaps it for an instant change rather than removing the guide word. */}
      <span key={active} data-motion className={styles.guideFade}>
        <Eyebrow variant="inline" n={landmark.n} name={names[active]} />
      </span>
    </div>
  );
}
