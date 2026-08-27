"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Sheet } from "@/components/frame/Sheet";
import { Code } from "@/components/type/Code";
import { folio } from "@/data/sections";
import type { Locale } from "@/lib/locales";
import { cn } from "@/lib/cn";
import { DEFAULT_NAV_ID, HEADER_LINKS, type NavId } from "./links";
import { LocaleSwitch } from "./LocaleSwitch";
import { ThemeInk } from "./ThemeInk";
import styles from "./Header.module.css";

const PANEL_ID = "header-menu";
const GALLEY = "(width >= 61.25rem)";

/**
 * The five destinations: a row in the bar above the galley breakpoint, a ruled
 * table of contents below it.
 *
 * The current item is driven by the FRAGMENT, not by scroll position. The guide
 * word is this document's only scroll-progress affordance and it replaces every
 * other one; a nav that also tracked the scroll would be a second, and the two
 * would disagree at every section boundary. So the bar answers "where did you
 * ask to go" and the guide word answers "what is under your eye".
 *
 * The current item changes the INK as well as drawing the amber rule: --mark is
 * 2.55:1 and may never be the sole carrier of a state. `aria-current` carries it
 * for anyone who sees neither.
 *
 * NOTE ON className: where an element needs both a size token and an ink token,
 * the class list is a plain template string rather than cn(). tailwind-merge
 * groups `text-2` with `text-ink-3` and drops the size — verified.
 */
export function NavBar({
  labels,
  menuLabel,
  closeLabel,
  locale,
}: {
  labels: Record<NavId, string>;
  menuLabel: string;
  closeLabel: string;
  locale: Locale;
}) {
  const [current, setCurrent] = useState<NavId>(DEFAULT_NAV_ID);
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const read = () => {
      const hash = window.location.hash.slice(1);
      const hit = HEADER_LINKS.find((l) => l.target === hash);
      setCurrent(hit ? hit.id : DEFAULT_NAV_ID);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  useEffect(() => {
    if (!open) return;

    /* The panel is an opaque, full-viewport sheet and the page scroll is
       locked behind it, so a Tab that walked past the last row would land on
       content the reader cannot see and cannot scroll to. The cycle is taken
       from the <header> itself rather than from the panel alone, which keeps
       it in DOM order and keeps the two controls that stay VISIBLE in the
       46px strip — the wordmark and the close trigger — reachable.
       `getClientRects()` drops the bar nav, which is display:none here. */
    const cycle = () => {
      const root = trigger.current?.closest("header");
      if (!root) return [];
      return Array.from(
        root.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      ).filter((el) => el.getClientRects().length > 0);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;

      const stops = cycle();
      if (stops.length < 2) return;
      const here = document.activeElement;
      const at = here instanceof HTMLElement ? stops.indexOf(here) : -1;

      if (e.shiftKey) {
        if (at <= 0) {
          e.preventDefault();
          stops[stops.length - 1].focus();
        }
      } else if (at === -1 || at === stops.length - 1) {
        e.preventDefault();
        stops[0].focus();
      }
    };

    const mq = window.matchMedia(GALLEY);
    // Crossing back into the galley restores the bar; leaving the panel mounted
    // would strand it behind `hidden` with focus inside it.
    const onGalley = () => {
      if (mq.matches) setOpen(false);
    };

    // Locked on <html>, never on <body>: globals.css keeps body at overflow-x
    // clip precisely so it does not become a scroll container, which would
    // silently kill the sticky header.
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";

    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onGalley);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onGalley);
      root.style.overflow = previous;
    };
  }, [open]);

  // A click on the fragment that is already current fires no hashchange.
  const go = useCallback((id: NavId) => {
    setCurrent(id);
    setOpen(false);
  }, []);

  return (
    <>
      <nav
        aria-label={menuLabel}
        className={cn(
          styles.nav,
          "hidden gap-[28px] galley:flex galley:items-center galley:[grid-column:c1/c7]",
        )}
      >
        {HEADER_LINKS.map((l) => (
          <a
            key={l.id}
            href={`#${l.target}`}
            onClick={() => go(l.id)}
            aria-current={current === l.id ? "page" : undefined}
            className={`apparatus font-label text-2 ${styles.link} ${
              current === l.id ? styles.linkOn : "text-ink-3 hover:text-ink"
            }`}
          >
            {labels[l.id]}
          </a>
        ))}
      </nav>

      <button
        ref={trigger}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={PANEL_ID}
        className="apparatus font-label text-2 text-ink hover:text-ink-2 justify-self-end self-center [grid-column:c9/edge] galley:hidden"
      >
        {open ? closeLabel : menuLabel}
      </button>

      {open ? (
        <div
          id={PANEL_ID}
          className="fixed inset-0 z-40 overflow-y-auto bg-paper pt-[46px]"
        >
          <Sheet>
            {/* A table of contents, not a centred stack of large links: one
                56px course per destination, hairline-ruled, with the
                destination's printed signature set at the fore-edge. Printing
                other sections' signatures is the whole job of the running head,
                which is why it carries none of its own. */}
            <div className="pt-2 pb-10 [grid-column:c1/edge]">
              <nav aria-label={menuLabel}>
                {HEADER_LINKS.map((l) => (
                  <a
                    key={l.id}
                    href={`#${l.target}`}
                    onClick={() => go(l.id)}
                    aria-current={current === l.id ? "page" : undefined}
                    className={`flex h-[56px] items-center justify-between border-b border-rule apparatus font-label text-3 ${
                      current === l.id ? "text-ink" : "text-ink-3"
                    }`}
                  >
                    <span
                      className={cn(
                        styles.course,
                        current === l.id && styles.linkOn,
                      )}
                    >
                      {labels[l.id]}
                    </span>
                    <Code className={styles.folio} aria-hidden="true">
                      §&nbsp;{folio(l.n)}
                    </Code>
                  </a>
                ))}
              </nav>

              <div className="mt-9 flex items-center justify-between">
                <LocaleSwitch locale={locale} />
                <ThemeInk />
              </div>
            </div>
          </Sheet>
        </div>
      ) : null}
    </>
  );
}
