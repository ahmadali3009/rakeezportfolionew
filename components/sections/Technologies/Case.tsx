"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

/**
 * The case itself — one horizontal row of unequal compartments.
 *
 * `grid-auto-columns: max-content` is the whole device: cell widths are set by
 * what is IN them, so no two compartments match. There is no `repeat(8, 1fr)`
 * and no `flex-1` anywhere in this section, and there must never be.
 *
 * The row can overflow the trim, so it scrolls — and because it holds no
 * focusable child (the marks are decorative, the names are text) a keyboard
 * reader could not reach the scroll otherwise. `tabindex="0"` plus an
 * accessible name from the section's own heading fixes that without inventing
 * a label string the dictionary does not have.
 *
 * "use client" is spent here and nowhere else in the section, for exactly one
 * reason: the RTL horizontal-scroll origin. It is NOT motion — nothing in this
 * section animates.
 */
export function Case({
  labelledBy,
  className,
  children,
}: {
  labelledBy: string;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const max = el.scrollWidth - el.clientWidth;
    if (max <= 0) return;

    if (getComputedStyle(el).direction !== "rtl") {
      el.scrollLeft = 0;
      return;
    }

    /* RTL scroll origin is the one place browsers still disagree. Per CSSOM the
       inline-start of an RTL scroller is scrollLeft 0 and values run negative;
       legacy engines put inline-start at the positive maximum instead. Probe
       rather than assume: a browser that accepts -1 is spec-compliant. */
    el.scrollLeft = -1;
    el.scrollLeft = el.scrollLeft < 0 ? 0 : max;
  }, []);

  return (
    <div
      ref={ref}
      role="group"
      tabIndex={0}
      aria-labelledby={labelledBy}
      className={cn(
        "grid min-h-[128px] auto-cols-max grid-flow-col overflow-x-auto [overscroll-behavior-inline:contain]",
        className,
      )}
    >
      {children}
    </div>
  );
}
