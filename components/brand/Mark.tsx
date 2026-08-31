/**
 * THE RAKEEZ MARK.
 *
 * Redrawn, not imported. `public/brand/logo.svg` is a 60-path auto-trace of
 * the raster: it carries a baked #fefefe background rectangle and 46 fills,
 * among them pure neutral greys (#808080, #707070, #c2c2c2) that are
 * anti-aliasing artefacts. Every neutral on this site sits at hue 40-46 and
 * scripts/audit.mjs errors on a raw hex in a component, so that file can never
 * be inlined; dropped into the chrome it also paints a white box the moment
 * the theme goes dark. `public/brand/logo.webp` — byte-identical to the one
 * https://rakeezsolutions.sa/ serves today — is raster, so it neither inverts
 * nor stays sharp at 26px.
 *
 * THE GEOMETRY IS MEASURED, NOT EYEBALLED. The first version of this file was
 * traced by eye off a 4x crop and was wrong in two structural ways: it broke
 * the shared right edge into two paths with a gap at y 38-43, and it broke the
 * mid horizontal into two with a gap at x 108-113. Both of those are single
 * unbroken lines in the artwork, and the breaks are what made the glyph read
 * as not-quite-the-logo. The coordinates below come from classifying every
 * pixel of the raster and fitting runs to the strokes; the result matches the
 * original on 88.3% of inked pixels against 84.8% for the eyeballed version,
 * with the missing-ink count halved. The rest is anti-aliasing fringe on a
 * 3px stroke and cannot be closed by a vector.
 *
 * The strokes take `currentColor`, so the glyph inverts with whatever ink its
 * parent is set in and needs no dark-mode branch. The block stays --mark in
 * both themes, which is correct and not an oversight: --mark is 1.47:1 on
 * paper and could never be TEXT there, but this is a filled shape, and the
 * logo has always been read against both grounds.
 *
 * WHY THE ARTWORK'S OWN WORDMARK IS NOT HERE. The lockup sets "RAKEEZ
 * SOLUTIONS / CONSULTING" in a face that is not Archivo, and at chrome size
 * its second line would be about 3px tall. The running head resets the name in
 * the display voice beside the glyph instead, which keeps the page at two
 * faces and keeps the name legible.
 */

/**
 * `sw` is the OPTICAL stroke weight of the outlines, in viewBox units.
 *
 * The artwork's own proportion is 3, which is right at display sizes and wrong
 * in the chrome: at 26px tall the glyph scales by 0.22, so a 3 lands at 0.66px
 * and the mark greys out into a smudge. The running head asks for 6 (~1.3px),
 * which reads as a hairline of the same weight as every rule around it.
 *
 * The two GROUND segments are heavier than the outlines in the original —
 * measured at 4-5px against 2-3px — so they scale at 1.5x. That weight
 * difference is the reason the mark sits on its baseline rather than floating,
 * and flattening it to one weight is what made the first redraw look generic.
 */
export function Mark({
  className,
  sw = 3,
  title,
}: {
  className?: string;
  sw?: number;
  /** Only for a standalone use with no labelled parent. */
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 189 119"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : "true"}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}

      {/* The one filled shape, drawn first: both buildings and the long
          diagonal cross over it, exactly as in the artwork. */}
      <rect x="43" y="29" width="55" height="90" fill="var(--mark)" />

      <g fill="none" stroke="currentColor" strokeLinecap="butt">
        <g strokeWidth={sw}>
          {/* the tower: left edge, top edge */}
          <path d="M71.5 0 L71.5 105" />
          <path d="M70 1 L113 1" />

          {/* THE SHARED EDGE. One unbroken line from the tower's top to the
              ground — it is the tower's right side and the pitched block's
              left side at once, which is what makes the two read as one
              massing rather than two drawings. */}
          <path d="M111.5 0 L111.5 118" />

          {/* THE SHARED FLOOR, likewise one line under both. */}
          <path d="M70 105 L152 105" />

          {/* the long diagonal, and the step it lands on */}
          <path d="M111 38 L27 76" />
          <path d="M26.5 76 L26.5 118" />

          {/* the pitched block: roof, then right edge */}
          <path d="M112 43 L150.5 66.5" />
          <path d="M150.5 66 L150.5 105" />
        </g>

        {/* The ground, in the heavier weight. Two segments, because the amber
            block interrupts the line — that gap is in the original. */}
        <g strokeWidth={sw * 1.5}>
          <path d="M0 116 L28 116" />
          <path d="M110 116.5 L189 116.5" />
        </g>
      </g>
    </svg>
  );
}
