import type { Dict } from "@/dictionaries/types";
import type { Locale } from "@/lib/locales";

import { Rail } from "@/components/frame/Rail";
import { Sheet } from "@/components/frame/Sheet";
import { Signature } from "@/components/frame/Signature";
import { Code } from "@/components/type/Code";
import { LANDMARKS, type SectionId } from "@/data/sections";

import s from "./Faq.module.css";

/* ---------------------------------------------------------------------------
 * § 09  FAQ — a printed transcript.
 *
 * The question hung in the narrow measure like a speaker's line, the answer in
 * the wide measure, the whole exchange OPEN on the page. A printed Q&A does not
 * fold, so there is no <details>, no accordion, no chevron, no `+`, no
 * one-open-at-a-time, no search box and no category tabs anywhere in this
 * directory — the single most templated component on the internet is refused
 * outright, and thirteen questions set as a two-column transcript is the
 * densest text block on the site.
 *
 * The <dl> IS THE SEMANTIC OF RECORD. It pairs each question with its answer
 * for a screen reader with no ARIA to get wrong, which is a HIGHER floor than a
 * thirteen-row disclosure widget rather than a lower one — and it deletes the
 * measured-height / `interpolate-size` problem entirely.
 *
 * ADJACENCY. Portfolio above is six full-bleed image plates at six ratios with
 * one crossing the trim, and team below is five portraits threaded on a
 * full-bleed hairline; both MOVE. This section has no image, a fixed two-column
 * measure, maximum text density and total stillness. Image / pure-type / image,
 * and moving / silent / moving — so nothing here may acquire a scroll reveal, a
 * hover response, a tint or a box.
 *
 * MOTION: none. SILENT — thirteen items on a staggered reveal is precisely the
 * generated-design tell, and refusing it is the point. There is no `data-motion`
 * in this file and no transition in the stylesheet.
 * ------------------------------------------------------------------------- */

const SECTION_ID = "faq" satisfies SectionId;

/** The printed folio comes from the running order, never from a literal here. */
const SECTION_N = LANDMARKS.find((l) => l.id === SECTION_ID)?.n ?? 9;

/**
 * Fraunces carries the question's weight on the optical-size axis rather than
 * on weight, at the size the questions are actually set — 18px, so `opsz` 20
 * and the wonky forms off. Amiri has no opsz/SOFT/WONK axis at all and
 * `font-synthesis` is disabled globally, so under :lang(ar) the settings are
 * omitted outright: requesting an axis a face does not have is how a locale
 * silently loses its display face.
 */
const Q_AXES = '"opsz" 20, "wght" 400, "SOFT" 0, "WONK" 0';

export function Faq({ dict, locale }: { dict: Dict; locale: Locale }) {
  const isAr = locale === "ar";
  const headingId = `${SECTION_ID}-title`;

  /* ORDER IS DATA. The two dictionaries deliberately order the same thirteen
     keys differently — `refund` is tenth in en.json and third in ar.json — so
     the running order is read off the dictionary at render time and a hardcoded
     key array would silently impose the English sequence on the Arabic page.
     It is also why nothing here is numbered: a printed numeral would contradict
     itself between the two locales. */
  const exchanges = Object.entries(dict.faq.items);

  return (
    <Sheet
      as="section"
      id={SECTION_ID}
      aria-labelledby={headingId}
      className={s.section}
    >
      {/* THE MARGIN. Three lines and no prose note — that absence is what keeps
          this rail from reading as the services rail five sections upstream,
          which carries twenty-one. Sticky above the galley breakpoint, so the
          apparatus stays beside the reader through a very long column; below
          it, globals.css re-flows the same DOM as one horizontal strip whose
          items are joined by drawn 1px rules rather than a `·`. */}
      <Rail
        className={s.margin}
        items={[
          <Signature
            key="sig"
            n={SECTION_N}
            name={dict.sections[SECTION_ID]}
            className={s.sig}
          />,

          /* The heading is set at apparatus scale and lives in the margin —
             there is no heading block over the field at all — but it is a real
             <h2> so the outline holds and `aria-labelledby` points at something
             true. `.apparatus` supplies the face, tracking and casing and
             zeroes both under :lang(ar); adding `font-label` or `uppercase`
             beside it would outrank that correction from the utilities layer. */
          <h2 key="title" id={headingId} className={`apparatus ${s.title}`}>
            {dict.faq.title}
          </h2>,

          /* The count, derived from the data rather than written down, so it
             cannot disagree with the transcript beneath it. It is a FIGURE and
             not the word "thirteen": the dictionaries ship no count string, and
             inventing one in two languages inside a component is exactly what
             the copy rule forbids. Western digits in both locales per
             lib/digits.ts, and <Code> isolates the run so an Arabic context
             cannot reorder it.

             aria-hidden, on the Signature's own precedent for `§ NN`: the
             dictionaries ship no caption for it, so exposed it is an
             unlabelled figure sitting between the section name and the
             heading — and the <dl> beneath already announces its own item
             count. It is printed apparatus, not content. */
          <Code key="count" aria-hidden="true" className={s.count}>
            {exchanges.length}
          </Code>,
        ]}
      />

      <dl className={s.transcript}>
        {exchanges.map(([key, item]) => (
          <div key={key} className={s.exchange}>
            <dt
              className={s.q}
              style={{ fontVariationSettings: isAr ? undefined : Q_AXES }}
            >
              {/* The hanging speaker mark. Drawn from CSS `content` so the
                  Latin `Q` never leaks into the Arabic transcript, and
                  aria-hidden because the <dt>/<dd> pairing already carries the
                  meaning. It hangs into the margin by `inset-inline-start`,
                  which flips natively — no conditional, no translateX. */}
              <span aria-hidden="true" className={s.speaker} />
              {/* The Arabic questions already end in `؟` in the dictionary.
                  Never append punctuation in code. */}
              {item.q}
            </dt>

            <dd className={s.a}>{item.a}</dd>
          </div>
        ))}
      </dl>
    </Sheet>
  );
}
