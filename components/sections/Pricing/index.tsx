import type { Dict } from "@/dictionaries/types";
import type { Locale } from "@/lib/locales";

import { Sheet } from "@/components/frame/Sheet";
import { Signature } from "@/components/frame/Signature";
import { Code } from "@/components/type/Code";
import { LANDMARKS, type SectionId } from "@/data/sections";
import { TIERS } from "@/data/pricing";
import { cn } from "@/lib/cn";

import s from "./Pricing.module.css";

/* ---------------------------------------------------------------------------
 * § 11  PRICING
 *
 * A trade catalogue's scale of charges, printed on the heavier stock bound into
 * the back: a ruled schedule in which COLUMN WIDTH IS ITSELF THE MEASURE OF
 * SCOPE. 3fr / 4fr / 5fr maps basic / professional / enterprise and matches the
 * real 7 / 7 / 9 feature counts and the 2000 / 5000 / 10,000 ladder, so the
 * table cannot be read as three equal pricing cards — it is one table.
 *
 * This is the FIRST of only two sections that change the ground (the footer is
 * the other), so the heavier stock appears exactly twice and its return at the
 * foot reads as a bookend. The section immediately above (team) is paper and
 * photographic, threaded by ONE horizontal hairline and deliberately amber-free;
 * this is the inverted band, purely tabular, ruled by THREE full-height
 * verticals and capped by TWO 2px rules, and it carries the band's only amber.
 * The section below (contact) returns to paper, becomes the only interactive
 * one, and opens on a dashed horizontal cut rule.
 *
 * SILENT. Nothing here reveals on scroll and nothing responds to hover: an
 * estimate does not animate, the band's arrival IS the effect, and this silence
 * is also what keeps team's RULING moment from landing next to another one.
 *
 * EXACTLY ONE CALL TO ACTION for the whole table, printed once below the bottom
 * cap. Three buttons is the residue of three pricing cards and is the single
 * thing this section exists to refuse. The tier name is not a link either, so
 * the section holds exactly one interactive element and nothing carries an
 * invisible affordance.
 * ------------------------------------------------------------------------- */

const SECTION_ID = "pricing" satisfies SectionId;

/** The coupon at § 12 — the document's one place to answer a price. */
const CONTACT_ID = "contact" satisfies SectionId;

/** The printed folio comes from the running order, never a literal here. */
const SECTION_N = LANDMARKS.find((l) => l.id === SECTION_ID)?.n ?? 11;

/**
 * Fraunces carries the head on the optical-size axis. This is a catalogue
 * heading, not a chapter opener, so it is cut firmer and less wonky than the
 * services head at the same size. Amiri has no opsz/SOFT/WONK axis and
 * `font-synthesis` is none globally, so the settings are omitted outright under
 * :lang(ar) — asking a face for an axis it does not carry is how a locale
 * silently loses its display face.
 */
const HEAD_AXES = '"opsz" 72, "wght" 380, "SOFT" 0, "WONK" 0';

/**
 * The dictionary ships the price as ONE string — "2000 SAR" / "2000 ريال" —
 * and it is split on the last space at render. It is never concatenated in
 * code: a currency word is translated copy and belongs in the dictionary, and
 * the two locales do not agree on which side of the numeral it sits.
 *
 * Splitting is also what lets the currency print on its own LINE beneath the
 * numeral, which designs the numeral/currency bidi adjacency out of existence
 * instead of patching it — there is no mixed run left to reorder.
 */
function splitPrice(raw: string) {
  const value = raw.trim();
  const cut = value.lastIndexOf(" ");
  return cut === -1
    ? { amount: value, currency: "" }
    : { amount: value.slice(0, cut).trim(), currency: value.slice(cut + 1).trim() };
}

export function Pricing({ dict, locale }: { dict: Dict; locale: Locale }) {
  const isAr = locale === "ar";
  const t = dict.pricing;
  const headingId = `${SECTION_ID}-title`;

  return (
    <Sheet
      as="section"
      id={SECTION_ID}
      aria-labelledby={headingId}
      /* `.on-band` switches the focus ring to --band-focus; without it every
         ring inside this section is drawn in the paper palette and vanishes. */
      className={cn("on-band", s.section)}
    >
      {/* ---- head: side by side, never stacked and centred ---------------- */}
      <h2
        id={headingId}
        className={s.title}
        style={{ fontVariationSettings: isAr ? undefined : HEAD_AXES }}
      >
        {t.title.trim()}
      </h2>

      <p className={s.subtitle}>{t.subtitle.trim()}</p>

      {/* ---- the schedule -------------------------------------------------
          One table, capped above and below by a 2px --band-rule — heavier than
          any hairline elsewhere on the site, because this is the heavier stock.
          The prices hang ABOVE the top cap in their own row, so the silhouette
          is stepped rather than flush.

          `3fr 4fr 5fr` flips under RTL so enterprise leads from the right. That
          is correct and intended — scope should widen away from the reading
          edge — so the array is never reversed and nothing here compensates for
          direction. ------------------------------------------------------- */}
      <div className={s.table}>
        {TIERS.map(({ id, recommended }) => {
          const tier = t[id];
          const { amount, currency } = splitPrice(tier.price);

          return (
            <div className={s.tier} key={id}>
              {/* THE PRICE, above the cap. The numeral is a Latin code even in
                  Arabic — <Code> isolates it with <bdi dir="ltr"> so "10,000"
                  cannot be reordered around its comma — but a price is set in
                  the grotesk's tabular figures, not in the mono, so the family
                  is overridden inline: Code sets its own inline fontFamily and
                  only another inline value can beat it. */}
              <p className={s.price}>
                <Code
                  className={cn("font-grot whitespace-nowrap", s.amount)}
                  style={{
                    fontFamily: "var(--f-grot)",
                    /* WEIGHT IS ASKED FOR AS `font-weight`, NEVER AS A `wght`
                       AXIS. lib/fonts.ts requests IBM Plex Sans Arabic with an
                       explicit `weight: ["400","500","600"]`, which ships STATIC
                       instances — a static face carries no axes, so
                       `font-variation-settings: "wght" 600` is a silent no-op on
                       it and the Arabic price would set at 400 while the English
                       one set at 600. `font-weight: 600` picks the real 600 file
                       in Arabic AND drives Archivo's wght axis in Latin, so one
                       property serves both faces with no branch and no
                       synthesis (font-synthesis is none globally, and 600 is
                       loaded — 700 is not, and must never be asked for).

                       Only `wdth` is branched: Archivo carries that axis, the
                       Arabic face does not, and asking a face for an axis it
                       does not have is how a locale loses its figures. */
                    fontWeight: 600,
                    fontVariationSettings: isAr ? undefined : '"wdth" 92',
                  }}
                >
                  {amount}
                </Code>
                {/* Translated, so font-label — which remaps to IBM Plex Sans
                    Arabic. On its own line, never inline with the numeral. */}
                <span className={s.currency}>{currency}</span>
              </p>

              <div className={s.body}>
                {recommended && (
                  <>
                    {/* THE PROOFREADER'S TICK — the band's only amber, printed
                        once, in the gutter on the cap rule at professional's
                        start edge. It is --band-amber and never --mark: --mark
                        is #f0a93b, and in the dark theme the band ground is the
                        light #edeae0, where that stroke falls under 3:1.

                        It is never the only signal either — the tier name below
                        changes ink to --band-amber at the same moment (9.13:1
                        on the dark band, 5.25:1 on the light one). */}
                    <span aria-hidden="true" className={s.tick} />

                    {/* § 11 sits in the same gutter, hanging back across the
                        divider so it prints ON the cap rule and breaks it — a
                        marginal annotation beside its mark. The previous
                        signature (§ 10) stood in team's empty c5 column, and
                        this one is neither in a column nor above a heading. */}
                    <Signature
                      className={s.sig}
                      n={SECTION_N}
                      name={dict.sections[SECTION_ID]}
                    />
                  </>
                )}

                {/* The dictionary ships a stray space on all three names (and a
                    LEADING one on the Arabic enterprise name); trim at render
                    rather than editing the copy of record. */}
                <h3
                  className={cn("apparatus", s.name, recommended && s.nameMarked)}
                >
                  {tier.name.trim()}
                </h3>

                <p className={s.desc}>{tier.description}</p>

                {/* The feature schedule. Each feature is its own ruled row —
                    no checkmark, no bullet, no icon and no glyph of any kind in
                    front of it. The three lists are 7 / 7 / 9, so the columns
                    end at three different depths: that rag is the honest shape
                    of the offer and is never equalised with a min-block-size. */}
                <ul className={s.schedule}>
                  {tier.features.map((feature) => (
                    <li className={s.row} key={feature}>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>

      {/* ---- the one call, below the bottom cap --------------------------- */}
      <a className={cn("apparatus", s.cta)} href={`#${CONTACT_ID}`}>
        {t.button.trim()}
      </a>
    </Sheet>
  );
}
