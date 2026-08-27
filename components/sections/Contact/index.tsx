import { Sheet } from "@/components/frame/Sheet";
import { Signature } from "@/components/frame/Signature";
import { Code } from "@/components/type/Code";
import { LANDMARKS, type SectionId } from "@/data/sections";
import { SITE, SOCIALS } from "@/data/site";
import type { Dict } from "@/dictionaries/types";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/locales";

import { Coupon } from "./Coupon";
import { MapPlate } from "./MapPlate";
import s from "./Contact.module.css";

/* ---------------------------------------------------------------------------
 * § 12  CONTACT — the reply coupon bound into the back of a trade catalogue.
 *
 * A dotted cut line, ruled blanks to write on, and a docket carrying the
 * address with a tipped-in map plate.
 *
 * THE ONE BOLD MOVE is the message blank: a textarea whose baselines are
 * PRINTED, so typing into it looks like writing on a form. It costs one
 * gradient and no JavaScript, and it is the reason everything around it is kept
 * at absolute quiet — no boxed inputs, no filled fields, no floating labels, no
 * icons inside fields, no card around the form, no gradient submit, no floating
 * WhatsApp bubble, no captcha badge, no map pin card.
 *
 * WHAT SEPARATES IT FROM PRICING, DIRECTLY ABOVE. Both are ruled and
 * start-aligned, which was the real risk. Four things answer it: the ground
 * returns from the inverted band to paper; pricing's rules are full-height
 * VERTICAL column dividers capped by 2px caps, these are HORIZONTAL writing
 * lines with generous space above each of them; pricing is read-only where this
 * is the only interactive section in the document; and the section opens with a
 * DASHED cut rule — the only dashed line on the site — which announces a
 * different class of printed object before a word of it is read.
 *
 * AND FROM THE FOOTER, DIRECTLY BELOW. The docket and the footer's registration
 * block are both small labelled data blocks, and they were reading as the same
 * object printed twice. Here the values are font-body SERIF at text-4 on
 * --field, stacked VERTICALLY in one narrow column that terminates in a map
 * plate; there the register is font-label tabular at text-1/2 on the inverted
 * band, laid out HORIZONTALLY as four cells with no image. Same category of
 * content, opposite face, ground, scale and axis.
 *
 * MOTION: none on scroll. The only responses in the section are the focus
 * treatment on a blank and the two link affordances, all at 120ms — see
 * Contact.module.css. That restraint is what lets the ruled paper be noticed.
 * ------------------------------------------------------------------------- */

const SECTION_ID = "contact" satisfies SectionId;

/** The printed folio comes from the running order, never from a literal here. */
const SECTION_N = LANDMARKS.find((l) => l.id === SECTION_ID)?.n ?? 12;

/** The docket's one link. A brand name, so it lives in data, not the dictionary. */
const WHATSAPP = SOCIALS.find((social) => social.id === "whatsapp");

/**
 * Splits a translated string on its runs of Western digits so each run can be
 * isolated. `contact.info.hoursValue` sets `9` and `5` inside an otherwise
 * Arabic sentence, and an un-isolated numeral in an RTL run is reordered by the
 * bidi algorithm into something that reads plausibly and is wrong.
 *
 * Only applied under `ar`. In English the whole string is already one Latin run
 * — isolating `9` inside `9AM` would break a single token across two faces.
 */
function isolateDigits(text: string, on: boolean): React.ReactNode {
  if (!on) return text;

  return text
    .split(/(\d+(?:[:.,]\d+)*)/g)
    .map((part, i) => (/^\d/.test(part) ? <Code key={i}>{part}</Code> : part));
}

export function Contact({ dict, locale }: { dict: Dict; locale: Locale }) {
  const t = dict.contact;
  const isAr = locale === "ar";
  const headingId = `${SECTION_ID}-title`;

  return (
    <Sheet as="section" id={SECTION_ID} aria-labelledby={headingId} className={s.section}>
      {/* THE CUT RULE. It spans rail→edge, because a coupon is cut out of the
          whole leaf and not out of the text block. § 12 is printed ON it and
          breaks it — indented to c2 and sitting on a rule, so it reads as a
          mark on the cut rather than as an eyebrow over the heading below,
          which is the one position the signature may never occupy. */}
      <div className={s.cut}>
        <Signature
          n={SECTION_N}
          name={dict.sections[SECTION_ID]}
          className={s.cutSig}
        />
      </div>

      {/* ---- the coupon --------------------------------------------------- */}
      <div className={s.coupon}>
        {/* text-6, not text-8: this is a form, not a chapter opener — and
            contact.badge is dropped rather than set as a pill. */}
        <h2 id={headingId} className={s.title}>
          {t.title}
        </h2>

        <p className={s.subtitle}>{t.subtitle}</p>

        <Coupon dict={dict} />
      </div>

      {/* ---- the docket --------------------------------------------------- */}
      <div className={s.docket}>
        <div className={s.docketInner}>
          <dl className={s.register}>
            <div className={s.row}>
              <dt className={cn("apparatus", s.rowLabel)}>{t.info.address}</dt>
              <dd className={s.rowValue}>{t.info.addressValue}</dd>
            </div>

            <div className={s.row}>
              <dt className={cn("apparatus", s.rowLabel)}>{t.info.email}</dt>
              <dd className={s.rowValue}>
                {/* Latin identifiers inside an Arabic docket. Isolated, and the
                    affordance is an ink change AND a mark rule — never amber
                    alone, which is 2.55:1 and cannot carry a state. */}
                <a className={s.valueLink} href={`mailto:${SITE.email}`}>
                  <Code>{SITE.email}</Code>
                </a>
              </dd>
            </div>

            <div className={s.row}>
              <dt className={cn("apparatus", s.rowLabel)}>{t.info.phone}</dt>
              <dd className={s.rowValue}>
                <a className={s.valueLink} href={`tel:${SITE.phone}`}>
                  <Code>{SITE.phoneLabel}</Code>
                </a>
              </dd>
            </div>

            <div className={s.row}>
              <dt className={cn("apparatus", s.rowLabel)}>{t.info.hours}</dt>
              <dd className={s.rowValue}>{isolateDigits(t.info.hoursValue, isAr)}</dd>
            </div>
          </dl>

          {WHATSAPP ? (
            <a
              className={s.whatsapp}
              href={WHATSAPP.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Code>{WHATSAPP.label}</Code>
            </a>
          ) : null}

          {/* The third-party embed is deferred to an explicit request — it is
              never fetched on page load. */}
          <MapPlate label={t.mapPlaceholder} captionLabel={t.info.address} />
        </div>
      </div>
    </Sheet>
  );
}
