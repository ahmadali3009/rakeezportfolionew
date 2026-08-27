"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import { Code } from "@/components/type/Code";
import { cn } from "@/lib/cn";

import type { PlateData } from "./types";
import s from "./Portfolio.module.css";

/* ---------------------------------------------------------------------------
 * ONE PLATE, tipped in at its own size.
 *
 * The slot decides the placement, the aspect ratio and the block-axis offset —
 * never the record, so a filtered view that yields three plates takes the first
 * three slot definitions and the composition never collapses into a ragged
 * half-grid. Slot 4 (index 3) is the document's ONE overrun of the trim.
 *
 * "use client" is spent here for the IntersectionObserver and nothing else.
 * There is no hover state in this file, no lightbox, no zoom, and no colour:
 * the image is inked monochrome at rest and stays inked.
 * ------------------------------------------------------------------------- */

const SLOTS = [s.p1, s.p2, s.p3, s.p4, s.p5, s.p6] as const;

/** Slot 4 in the charter's numbering — the site's only overrun-the-trim plate. */
const OVERRUN_SLOT = 3;

type Impression = "rest" | "pending" | "shown";

export function Plate({
  plate,
  slot,
  viewProject,
  href,
  isPulled,
  onShown,
}: {
  plate: PlateData;
  slot: number;
  /** portfolio.viewProject — the affordance's name, never a sixth printed button. */
  viewProject: string;
  href: string;
  /** Asked once, from inside the effect below — never during a render. */
  isPulled: (id: string) => boolean;
  onShown: (id: string) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [impression, setImpression] = useState<Impression>("rest");
  const descriptionId = `portfolio-${plate.id}-description`;

  const remember = useCallback(() => onShown(plate.id), [onShown, plate.id]);

  useEffect(() => {
    const el = ref.current;
    /* A plate that has already been pulled stays pulled: re-running the
       impression on a filter change would turn one scroll moment into a
       repeatable animation, which is the thing the motion budget exists to
       prevent. */
    if (!el || isPulled(plate.id)) return;

    /* A plate already under the reader's eye when the page arrives has nothing
       to reveal. Hiding it now and wiping it back in would be a flash, not an
       impression — so it is simply recorded as pulled. This is also what keeps
       the section correct with no script at all: the rest state is the
       finished state, and `pending` is only ever set from here. */
    if (el.getBoundingClientRect().top < window.innerHeight * 0.88) {
      remember();
      return;
    }

    setImpression("pending");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          setImpression("shown");
          remember();
          observer.disconnect();
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isPulled, plate.id, remember]);

  return (
    <figure
      className={cn(
        s.plate,
        SLOTS[slot],
        /* globals.css: escape the END trim only, used exactly once in the whole
           document. The section carries .clip-x so it costs no scrollbar, and
           the module drops it below the galley breakpoint. */
        slot === OVERRUN_SLOT && "overrun-end",
      )}
    >
      {plate.src ? (
        <div ref={ref} data-motion data-plate={impression} className={s.frame}>
          <Image
            src={plate.src}
            /* Alt comes from the dictionary, never from a Latin filename — so it
               is bilingual for free. It is the only description the record has. */
            alt={plate.description}
            width={plate.w ?? undefined}
            height={plate.h ?? undefined}
            className={s.img}
          />
        </div>
      ) : (
        /* No honest image exists for this piece (see data/projects.ts). The
           observer target moves onto the caption so the reveal still fires, and
           the plate reads as a ruled entry rather than a hole in the page. */
        <div ref={ref} data-motion data-plate={impression} className={s.ruled} aria-hidden="true" />
      )}

      <figcaption className={s.caption}>
        {/* Line 1: portfolio.categories.* — the caption's title line and the
            link target. The dictionary supplies no project title, so nothing
            here is invented; the affordance's own name is carried for a screen
            reader rather than printed six times as a button. */}
        <a className={s.capLink} href={href} aria-describedby={descriptionId}>
          {plate.title}
          <span className="sr-only"> {viewProject}</span>
        </a>

        {/* The kind of work. It used to BE the title, back when the dictionary
            supplied no project name; now it sits under the real name. */}
        <span className={s.capKind}>{plate.categoryLabel}</span>

        {/* Line 2: the client, rendered only when there is one to name. */}
        {plate.client && <span className={s.capClient}>{plate.client}</span>}

        <p id={descriptionId} className={s.capDesc}>
          {plate.description}
        </p>

        {/* Line 4: the stack. A list, not a sentence — the separators are drawn
            strokes and aria-hidden, so as prose the run would be announced as
            one unpunctuated string, and no comma may be invented into it. */}
        <ul className={s.tags}>
          {plate.stack.map((tech, i) => (
            <li key={tech} className={s.tag}>
              {i > 0 && <span aria-hidden="true" className={s.tagSep} />}
              <Code>{tech}</Code>
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}
