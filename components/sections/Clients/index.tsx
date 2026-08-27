import Image from "next/image";

import { Sheet } from "@/components/frame/Sheet";
import { Signature } from "@/components/frame/Signature";
import { CLIENTS } from "@/data/clients";
import type { Dict } from "@/dictionaries/types";
import type { Locale } from "@/lib/locales";
import styles from "./Clients.module.css";

/* ---------------------------------------------------------------------------
 * § 05 CLIENTS — the acknowledgements note at the foot of a preface.
 *
 * A sentence, then the marks themselves set small and unruled beneath it, the
 * way a printer sets a run of devices he has not yet been given names for.
 *
 * This is the shortest section on the site and the only one with ZERO rules,
 * zero grid structure, no rail, no heading block, no container and no numeral
 * anywhere — which is the entire reason it can follow services (seven ruled
 * courses and twenty-one marginal notes) without reading as its sibling. The
 * block-size contrast across that boundary is roughly 12:1 and it is load-
 * bearing: do not add a heading, a rule, a card or a count to this file.
 *
 * The marks are a block-level run at the paragraph's TAIL, deliberately NOT
 * replaced elements inside its grammar. LINE 1 IS GRAMMATICALLY COMPLETE
 * WITHOUT THEM. An anonymous mark that a sentence depends on has no correct
 * alt string — alt="" breaks the sentence for a screen reader and seven
 * repetitions of "client logo" make it unspeakable — and a `vertical-align`
 * tuned to Fraunces' x-height does not survive Noto Naskh at --lh-body 1.78.
 * As built, alt="" is legitimate: the marks are genuinely decorative.
 *
 * MOTION: none. SILENT.
 * ------------------------------------------------------------------------- */

export function Clients({ dict, locale }: { dict: Dict; locale: Locale }) {
  const isAr = locale === "ar";

  return (
    /* The section carries no heading by charter, so it cannot be labelled by
       one. Without a name a <section> is not exposed as a region at all, and
       this block would be unreachable by landmark navigation between two
       labelled neighbours — so the name comes from the dictionary (translated),
       never a hardcoded string. */
    <Sheet as="section" id="clients" aria-label={dict.sections.clients}>
      {/* `span 6` rather than `c1 / c6`: the frame's template names only three
          lines — [rail], [c1] and [edge]; `repeat(12, …)` carries no per-track
          names. An unmatched end ident resolves against the IMPLICIT lines past
          the explicit grid, so `c1 / c6` silently spans the whole field plus an
          implicit track. `span 6` is exact, and named-line-independent. */}
      <div className="py-[72px] [grid-column:c1/edge] galley:[grid-column:c1_/_span_6] [max-inline-size:66ch]">
        {/* LINE 1. Composed from three dictionary slots, never concatenated —
            Arabic sets `موثوق من` against `رواد الصناعة` with its own internal
            order, and a joined string would freeze the English one. */}
        <p
          className="font-body m-0 text-5 leading-[var(--lh-body)] text-ink"
          style={
            isAr
              ? undefined
              : { fontVariationSettings: '"opsz" 22, "wght" 350, "SOFT" 0, "WONK" 0' }
          }
        >
          {dict.clientsSection.titlePrefix}{" "}
          <em className="set-ital font-display">
            {dict.clientsSection.titleHighlight}
          </em>{" "}
          {/* The em dash is direction-neutral and would migrate across the
              clause boundary in a mixed run; it gets its own explicit dir,
              which the HTML UA sheet backs with unicode-bidi: isolate. */}
          <span dir={isAr ? "rtl" : "ltr"}>&mdash;</span>{" "}
          <span className="text-4 text-ink-3">{dict.clientsSection.subtitle}</span>
          {/* The one signature on the site set inside running text. */}
          <Signature
            n={5}
            name={dict.sections.clients}
            className={`${styles.sig} ms-[0.55em] align-baseline`}
          />
        </p>

        {/* THE MARKS. One isolated unit at the paragraph's tail: `isolate`
            keeps the seven-image run from being reordered by the surrounding
            Arabic, and the measure is set narrower than the sentence so the
            run wraps to two deliberately ragged lines. */}
        <div
          aria-hidden="true"
          className={`${styles.run} mt-[18px] flex flex-wrap items-center gap-x-[0.9em] gap-y-[14px] [max-inline-size:46ch] [unicode-bidi:isolate]`}
        >
          {CLIENTS.map((client) => (
            <Image
              key={client.file}
              src={`/clients/${client.file}`}
              alt=""
              width={client.w}
              height={client.h}
              className={`${styles.mark} block h-5 w-auto`}
            />
          ))}
        </div>
      </div>
    </Sheet>
  );
}
