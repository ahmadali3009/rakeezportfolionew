"use client";

import { useCallback, useRef, useState } from "react";

import { cn } from "@/lib/cn";

import { Plate } from "./Plate";
import type { FilterItem, FilterKey, PlateData } from "./types";
import s from "./Portfolio.module.css";

/* ---------------------------------------------------------------------------
 * THE TAB SET AND THE GATHERING.
 *
 * Two grid children of the sheet, so the tab strip and the plates place
 * themselves against the same twelve columns as the head and the foot; this
 * component adds no box of its own around them.
 *
 * Every string arrives resolved from the server — this half of the section owns
 * no copy and can invent none.
 *
 * The filter is an INTERACTION, not a second scroll moment: the plates that
 * leave unmount, the grid re-places in situ, and the new arrangement crosses in
 * over 180ms. Plates already pulled are remembered for the life of the page, so
 * changing the filter never replays the impression.
 * ------------------------------------------------------------------------- */

export function Gathering({
  filters,
  plates,
  viewProject,
  href,
  labelledBy,
}: {
  filters: ReadonlyArray<FilterItem>;
  plates: ReadonlyArray<PlateData>;
  viewProject: string;
  /** Where a plate leads. There are no project pages under output:'export'. */
  href: string;
  /** The section heading names the tab set; there is no invented label. */
  labelledBy: string;
}) {
  const [active, setActive] = useState<FilterKey>("all");
  /* 0 is the page's own arrival, which must not cross-fade — the plates carry
     that moment themselves. Anything above 0 is a reader's choice. */
  const [pass, setPass] = useState(0);

  /* Which plates have already been pulled, for the life of the page. It is a
     ref and not state on purpose: nothing about it is rendered, and both of the
     accessors below are read from inside a plate's effect, never during a
     render — a plate that re-mounts under a new filter asks whether it has been
     pulled after it is on the page, not while it is being described. */
  const pulled = useRef<Set<string>>(new Set());
  const isPulled = useCallback((id: string) => pulled.current.has(id), []);
  const remember = useCallback((id: string) => {
    pulled.current.add(id);
  }, []);

  const visible =
    active === "all" ? plates : plates.filter((p) => p.category === active);

  return (
    <>
      <div className={s.tabs} role="group" aria-labelledby={labelledBy}>
        {filters.map((filter) => (
          <button
            key={filter.key}
            type="button"
            /* The ink changes AND a mark is drawn AND the state is announced:
               --mark is 2.55:1 and may never carry a state on its own. */
            aria-pressed={active === filter.key}
            className={cn("apparatus", s.tab)}
            onClick={() => {
              if (filter.key === active) return;
              setActive(filter.key);
              setPass((n) => n + 1);
            }}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Keyed by the active filter so the re-placed grid is a new box and the
          cross-fade cannot be skipped; the memory of which plates have been
          pulled lives in the ref above, which does not remount with it. */}
      <div
        key={active}
        data-motion
        data-pass={pass > 0 ? "changed" : "first"}
        className={s.plates}
      >
        {visible.map((plate, i) => (
          <Plate
            key={plate.id}
            plate={plate}
            slot={i}
            viewProject={viewProject}
            href={href}
            isPulled={isPulled}
            onShown={remember}
          />
        ))}
      </div>
    </>
  );
}
