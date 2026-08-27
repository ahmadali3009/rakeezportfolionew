"use client";

import { useSyncExternalStore } from "react";
import { THEME_STORAGE_KEY } from "@/components/chrome/ThemeScript";
import { Code } from "@/components/type/Code";
import { cn } from "@/lib/cn";
import styles from "./Header.module.css";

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

/* --- a store, not three copies of one useState -------------------------- *
   This control is rendered twice — once at the fore-edge, once in the
   collapsed panel — and only one is ever visible. Local state would let the
   hidden one drift out of date across a resize; one module-level value with
   subscribers cannot. */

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

/* wdth 80 narrows Martian Mono enough for three codes to sit inside the two
   fore-edge columns without reaching the guide word. It rides on the button and
   inherits into <Code>: font-variation-settings inherits, and <Code>'s own
   inline style would be replaced wholesale by a style prop passed to it. */
const AXES = { fontVariationSettings: '"wdth" 80, "wght" 400' } as const;

export function ThemeInk({ className }: { className?: string }) {
  const current = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <div className={cn("flex items-center gap-[8px]", className)}>
      {MODES.map((m) => (
        <button
          key={m}
          type="button"
          onClick={() => apply(m)}
          aria-pressed={current === m}
          style={AXES}
          className={`${styles.ink} ${
            current === m
              ? `${styles.inkOn} text-ink`
              : "text-ink-4 hover:text-ink-2"
          }`}
        >
          <Code>{CODE[m]}</Code>
        </button>
      ))}
    </div>
  );
}
