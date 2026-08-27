"use client";

import { useEffect, useRef, useState } from "react";

import { Code } from "@/components/type/Code";
import { LEGAL, MAP_EMBED } from "@/data/site";

import s from "./Contact.module.css";

/* ---------------------------------------------------------------------------
 * THE TIPPED-IN PLATE — the map at the foot of the docket.
 *
 * Google's embed is roughly 900KB of third-party script and sets cookies the
 * moment it exists, so it is NEVER in the document on page load. The plate ships
 * as an unexposed frame carrying a drawn register mark, and a real <button>
 * asks for the image. Once it is asked for, the iframe still carries
 * `loading="lazy"` and a real translated `title` — an untitled iframe is an
 * unnamed frame in the accessibility tree and a screen reader announces it as
 * nothing at all.
 *
 * "use client" buys exactly this one boolean. Nothing here animates.
 * ------------------------------------------------------------------------- */

/**
 * A printer's register mark: two crossed hairlines and a ring. Drawn here
 * rather than pulled from an icon set, and never an emoji pin — the old site
 * used one. It is a decorative stroke, which is the only thing --mark (2.55:1)
 * is allowed to be.
 */
function RegisterMark() {
  return (
    <svg
      className={s.regMark}
      width="26"
      height="26"
      viewBox="0 0 26 26"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M13 0v26M0 13h26" />
      <circle cx="13" cy="13" r="6.5" />
    </svg>
  );
}

export function MapPlate({
  label,
  captionLabel,
}: {
  /** contact.mapPlaceholder — the plate's own name, in the reader's language. */
  label: string;
  /** contact.info.address — the caption's translated half. */
  captionLabel: string;
}) {
  const [shown, setShown] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);

  /* The button that asked for the plate is the element that gets replaced by
     it, so without this the keyboard focus it was holding is destroyed and the
     tab order restarts at the top of the document — WCAG 3.2.1 / 2.4.3. The
     iframe is focusable and carries a translated `title`, so moving focus onto
     it announces the frame the reader just asked for. */
  useEffect(() => {
    if (shown) frame.current?.focus();
  }, [shown]);

  return (
    <figure className={s.plate}>
      <div className={s.plateBox}>
        {shown ? (
          /* The frame is never mirrored — no scale-x — and its internal content
             stays LTR in both locales, which is how Google renders it anyway. */
          <iframe
            ref={frame}
            className={s.mapFrame}
            src={MAP_EMBED}
            title={label}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <button className={s.plateButton} type="button" onClick={() => setShown(true)}>
            <RegisterMark />
            {label}
          </button>
        )}
      </div>

      {/* The short address is a Latin document code inside an Arabic docket:
          isolated, or the bidi algorithm reorders the digits into something
          plausible and wrong. The separator is a drawn stroke, never a `·`. */}
      <figcaption className={s.caption}>
        <span className="apparatus">{captionLabel}</span>
        <span className={s.tick} aria-hidden="true" />
        <Code>{LEGAL.shortAddress}</Code>
      </figcaption>
    </figure>
  );
}
