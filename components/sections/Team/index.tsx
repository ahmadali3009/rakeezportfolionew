import { Sheet } from "@/components/frame/Sheet";
import { TEAM } from "@/data/team";
import type { Dict } from "@/dictionaries/types";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/locales";

import { Row, type Portrait } from "./Row";
import styles from "./Team.module.css";

/* ---------------------------------------------------------------------------
 * § 10 — TEAM.
 *
 * A contributors' leaf: small monochrome portraits threaded along one printed
 * rule, names and roles hand-set beneath in small type.
 *
 * It follows the faq — the densest text block on the site, two columns of type
 * on a vertical axis, totally silent — so this is its opposite on every axis
 * that matters: sparse, photographic, full-bleed and horizontal, and carrying
 * the site's longest single motion. It runs into pricing, where paper becomes
 * the inverted band, photography disappears and one horizontal threading rule
 * becomes three full-height vertical ones. That is the hardest ground change on
 * the site and it is why this section is AMBER-FREE (2 of 2, with
 * technologies): pricing's single band-amber tick has to land as an event.
 *
 * So there is no amber here, no vertical rule anywhere, no circular avatar, no
 * per-person social icon, no hover overlay bio, no shadow, no radius, no role
 * badge, no "we're hiring" card, and no marker singling any individual out.
 *
 * MOTION — RULING, the section's one moment, and it lives in ./Row.tsx.
 * ------------------------------------------------------------------------- */

const TITLE_ID = "team-title";

export function Team({ dict, locale }: { dict: Dict; locale: Locale }) {
  const isAr = locale === "ar";

  const portraits: Portrait[] = TEAM.map((member) => {
    const person = dict.team[member.id];
    return {
      key: member.id,
      name: person.name,
      /* `abuhassan.designation` ships with a leading space in both
         dictionaries; a stray space before an uppercased label prints as a
         hanging indent. Trimmed at render, never edited into the copy. */
      designation: person.designation.trim(),
      file: member.file,
      w: member.w,
      h: member.h,
    };
  });

  return (
    <Sheet as="section" className={styles.section} id="team" aria-labelledby={TITLE_ID}>
      {/* HUNG AT THE START, above the row. Nothing here is centred, and the
          signature is deliberately NOT above this heading — that position is
          the one that turns a repeated mark back into an eyebrow. */}
      <div className="mb-[clamp(44px,5.2vw,72px)] [grid-column:c1/edge] galley:[grid-column:c1/c7]">
        <h2
          className={cn(styles.title, "font-display m-0 text-6 text-balance text-ink")}
          id={TITLE_ID}
          style={{
            /* Amiri carries no opsz / SOFT / WONK axes and font-synthesis is
               none, so an unsupported axis request must not be made at all. */
            fontVariationSettings: isAr
              ? undefined
              : '"opsz" 40, "wght" 400, "SOFT" 0, "WONK" 1',
          }}
        >
          {dict.team.title}
        </h2>

        <p className="font-body mt-3.5 mb-0 max-w-[46ch] text-4 leading-[var(--lh-body)] text-ink-2">
          {dict.team.description}
        </p>
      </div>

      <Row isAr={isAr} portraits={portraits} sigName={dict.sections.team} />
    </Sheet>
  );
}
