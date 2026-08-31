"use client";

import { useSyncExternalStore } from "react";
import { THEME_STORAGE_KEY } from "@/components/chrome/ThemeScript";
import { Code } from "@/components/type/Code";
import { cn } from "@/lib/cn";
import styles from "./ThemeInk.module.css";

type Mode = "light" | "dark" | "system";

const MODES = ["light", "dark", "system"] as const;

/**
 * The labels are the CSS colour-scheme keywords, not prose — the dictionary
 * carries no theme strings, and inventing three is forbidden. Treated as Latin
 * document codes exactly like CR / VAT: set in Martian Mono inside
 * <bdi dir="ltr"> so an RTL run cannot reorder the row, and written in caps in
 * the source rather than by text-transform, since `.apparatus` drops
 * text-transform under :lang(ar) and the codes must not change case by locale.
 */
const CODE: Record<Mode, string> = {
  light: "LIGHT",
  dark: "DARK",
  system: "SYSTEM",
};

/* --- a store, not local state ------------------------------------------- *
   This used to be rendered twice — once at the fore-edge, once in the
   collapsed panel — and the store existed so the hidden copy could not drift
   across a resize. It is now printed once, in the colophon, but the store
   stays: it is what lets `apply` write the attribute and the storage in one
   place, and a second call site would otherwise reintroduce the same bug. */

let mode: Mode = "system";
let hydrated = false;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): Mode {
  if (!hydrated) {
    hydrated = true;
    try {
      const stored = localStorage.getItem(THEME_STORAGE_KEY);
      if (stored === "light" || stored === "dark") mode = stored;
    } catch {
      /* private mode or blocked storage — system is the correct default */
    }
  }
  return mode;
}

/* Static export: the server render has no storage to read, so it always prints
   the system state and useSyncExternalStore corrects it after hydration. */
const getServerSnapshot = (): Mode => "system";

function apply(next: Mode) {
  mode = next;
  const root = document.documentElement;
  try {
    if (next === "system") {
      // Removing the attribute hands control back to prefers-color-scheme,
      // which is what makes "system" a real third state.
      root.removeAttribute("data-theme");
      localStorage.removeItem(THEME_STORAGE_KEY);
    } else {
      root.setAttribute("data-theme", next);
      localStorage.setItem(THEME_STORAGE_KEY, next);
    }
  } catch {
    if (next === "system") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", next);
  }
  for (const listener of listeners) listener();
}

/* wdth 80 narrows Martian Mono enough for three codes to sit in one deck cell
   without crowding the copyright slug beside them. It rides on the button and
   inherits into <Code>: font-variation-settings inherits, and <Code>'s own
   inline style would be replaced wholesale by a style prop passed to it. */
const AXES = { fontVariationSettings: '"wdth" 80, "wght" 400' } as const;

/**
 * This carries no ground of its own and must not grow one. It prints on the
 * colophon's INVERTED band, where Footer.module.css's `.band` has already
 * remapped --ink, --ink-4 and --rule onto the --band-* set for the whole
 * subtree. Reading the ink tokens is therefore correct on either ground, and a
 * `tone` prop naming the band explicitly would be a second, hand-maintained
 * copy of a mapping the stylesheet already does — wrong the first time the
 * control moves.
 */
export function ThemeInk({ className }: { className?: string }) {
  const current = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <div className={cn(styles.row, className)}>
      {MODES.map((m) => (
        <button
          key={m}
          type="button"
          onClick={() => apply(m)}
          aria-pressed={current === m}
          style={AXES}
          className={cn(styles.ink, current === m && styles.inkOn)}
        >
          <Code>{CODE[m]}</Code>
        </button>
      ))}
    </div>
  );
}
