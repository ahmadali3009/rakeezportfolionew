import type { Dict } from "@/dictionaries/types";
import type { Locale } from "@/lib/locales";

import { Sheet } from "@/components/frame/Sheet";
import { Rail } from "@/components/frame/Rail";
import { Signature } from "@/components/frame/Signature";
import { SERVICES } from "@/data/services";
import { LANDMARKS, type SectionId } from "@/data/sections";
import { cn } from "@/lib/cn";

import { isolateCodes } from "./isolateCodes";
import s from "./Services.module.css";

/* ---------------------------------------------------------------------------
 * § 04  SERVICES
 *
 * The body of a chapter set with shoulder-notes: seven paragraphs of running
 * text with their sub-points printed in the margin beside them, the way a
 * scholarly edition prints its apparatus alongside rather than beneath.
 *
 * The bold move is the seven titles stacking into one continuous ragged column
 * of display type at c1–c5 — unboxed, un-iconed and deliberately UN-NUMBERED,
 * because seven services offered in parallel are not a printed sequence — with
 * twenty-one marginal notes running down the margin beside them.
 *
 * The section immediately above (technologies) is also a hairline-divided run
 * of content, so three things separate them and none of them may be softened:
 * that one is full-bleed with an EMPTY rail and this one is inside the sheet
 * with a fully loaded one; its rules are vertical cell dividers and these are
 * horizontal course separators; and it has no heading block at all where this
 * opens with a text-8 display head.
 *
 * The legacy services.webDev / customSoftware / mobileApps / uiux / ecommerce /
 * consulting set in the dictionaries is an earlier copy pass and is ignored
 * entirely — data/services.ts is the running order of record.
 * ------------------------------------------------------------------------- */

const SECTION_ID = "services" satisfies SectionId;

/** The foot link targets the coupon at § 12; both ids are checked against the
    running order, so a renamed landmark fails the build rather than the page. */
const CONTACT_ID = "contact" satisfies SectionId;

/** The printed folio comes from the running order, never from a literal here. */
const SECTION_N = LANDMARKS.find((l) => l.id === SECTION_ID)?.n ?? 4;

/**
 * Fraunces carries this section's hierarchy on the optical-size axis rather
 * than on weight. Amiri has no opsz/SOFT/WONK axis at all and `font-synthesis`
 * is disabled globally, so under :lang(ar) the settings are omitted outright —
 * requesting an axis a face does not have is how a locale silently loses its
 * display face.
 */
const HEAD_AXES = '"opsz" 96, "wght" 320, "SOFT" 0, "WONK" 1';
const TITLE_AXES = '"opsz" 48, "wght" 360, "SOFT" 0, "WONK" 0';

export function Services({ dict, locale }: { dict: Dict; locale: Locale }) {
  const isAr = locale === "ar";
  const headingId = `${SECTION_ID}-title`;

  return (
    <Sheet
      as="section"
      id={SECTION_ID}
      aria-labelledby={headingId}
      className={s.section}
    >
      {/* ---- head: signature in the margin, title and lede on the field ---- */}
      <div className={s.head}>
        {/* Rail head at galley. Below it the frame re-flows .rail as a
            horizontal strip at row 1 — which would park the § signature
            directly above the h2, the one position global rule 10 forbids
            because it turns the mark back into an eyebrow. .headRail re-places
            it under the lede instead; the device is not lost in either. */}
        <Rail
          className={s.headRail}
          items={[
            <Signature
              key="sig"
              n={SECTION_N}
              name={dict.sections[SECTION_ID]}
            />,
          ]}
        />

        <h2
          id={headingId}
          className={s.headTitle}
          style={{ fontVariationSettings: isAr ? undefined : HEAD_AXES }}
        >
          {dict.services.subtitle}
        </h2>

        <p className={s.headLede}>{dict.services.description}</p>
      </div>

      {/* ---- seven courses ------------------------------------------------- */}
      {SERVICES.map((service, i) => {
        /* The seven groups carry different sub-item key names, so the keys are
           listed in data/services.ts rather than derived; the group is read as
           a string map so one lookup serves all seven shapes. */
        const group: Record<string, string> = dict.services[service.id];
        const noteKeys: readonly string[] = service.items;

        return (
          <div
            key={service.id}
            data-motion
            className={cn(s.course, i === SERVICES.length - 1 && s.courseLast)}
          >
            {/* Title first, description second, marginalia last: that is the
                order a reader wants read aloud, and grid placement puts the
                notes back in the margin without touching the DOM. */}
            <h3
              className={s.title}
              style={{ fontVariationSettings: isAr ? undefined : TITLE_AXES }}
            >
              {group.title}
            </h3>

            <p className={s.desc}>{group.description}</p>

            {/* A GRID TRACK, never position:absolute — so it swaps to the
                right margin under RTL for free, and `border-inline-end` keeps
                facing the text in both directions. */}
            <Rail
              className={s.notes}
              items={noteKeys.map((key) =>
                isAr ? isolateCodes(group[key]) : group[key],
              )}
            />
          </div>
        );
      })}

      {/* ---- foot: the section's one call, printed once -------------------- */}
      <p className={s.foot}>
        {dict.services.ctaText}
        <span className={s.sep} aria-hidden="true" />
        <a className={s.footLink} href={`#${CONTACT_ID}`}>
          {dict.cta.requestQuote}
        </a>
      </p>
    </Sheet>
  );
}
