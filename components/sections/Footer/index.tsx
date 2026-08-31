import type { Dict } from "@/dictionaries/types";
import type { Locale } from "@/lib/locales";

import { Sheet } from "@/components/frame/Sheet";
import { Eyebrow } from "@/components/frame/Eyebrow";
import { Code } from "@/components/type/Code";
import { ThemeInk } from "@/components/chrome/ThemeInk";
import { NAV } from "@/data/nav";
import { SIG, type SectionId } from "@/data/sections";
import { SERVICES } from "@/data/services";
import { LEGAL, SOCIALS } from "@/data/site";
import { anchor } from "@/lib/anchor";
import { interpolate } from "@/lib/interpolate";

import s from "./Footer.module.css";

/* ---------------------------------------------------------------------------
 * § 13  FOOTER — the colophon and the statutory imprint on the last leaf.
 *
 * Who published this and under what registration, closing on the same line of
 * type the document opened with, and trimmed through the wordmark.
 *
 * THERE IS NO CLOSING CTA. The coupon at § 12 directly above IS the call to
 * action, and services.ctaText was already spent at the services foot; a third
 * ask printed here would be the terminal item of Rule 0's banned running order.
 * Nothing in this file may become a band that asks for the project again — not
 * a newsletter capture, not a back-to-top control, not a second language
 * switcher, not a row of partner badges.
 *
 * GROUND. This is the second and last of the document's two ground changes and
 * it is a bookend: the stock that arrived at § 11 returns here, so the reader
 * meets the heavier paper exactly twice. Against pricing — the only other band
 * section, one apart — the stock is shared and the density is opposite: pricing
 * carries display figures and three full-height columns of schedule, while
 * nothing here exceeds text-6 except the trimmed wordmark and everything else
 * reads at 9.5-11px. No vertical structure spans the decks. Same paper,
 * opposite voice.
 *
 * AGAINST CONTACT, immediately above: contact's docket sets its values in the
 * BODY SERIF at text-4 on --field, stacked VERTICALLY in one column that ends
 * in a map plate. The register below sets the same category of content as
 * tabular Latin codes at text-1/2 on the inverted band, laid out HORIZONTALLY
 * as four cells with no image. Different face, ground, scale and axis — the two
 * data blocks must never read as the same object printed twice.
 *
 * SILENT. No scroll reveal, no transition, no hover lift, nothing that moves.
 * The colophon is the last thing printed and the first thing that should feel
 * finished; the page comes to rest here, mirroring the header's stillness. The
 * links change INK on hover and focus, instantly — an ink change is not motion.
 * ------------------------------------------------------------------------- */

const SECTION_ID = "footer" satisfies SectionId;

const SECTION_N = SIG[SECTION_ID];

/**
 * The five nav destinations. Only `home` is not called the same thing in both
 * places — it points at the hero — and every target is checked against the
 * running order, so a renamed landmark fails the build rather than the page.
 */
const NAV_TARGET = {
  home: "hero",
  services: "services",
  about: "about",
  portfolio: "portfolio",
  contact: "contact",
} as const satisfies Record<(typeof NAV)[number]["id"], SectionId>;

/**
 * A translated string that carries Latin figures — the national address
 * (`مبنى 4308، شارع الطرفاء، حي قرطبة، الرياض 13248`) and the copyright's
 * interpolated year.
 *
 * The charter asks for every registry value to go through <Code>, and the three
 * pure codes below do. This one cannot go through it WHOLE: <Code> is
 * font-mono, --f-mono is deliberately not remapped under :lang(ar), and Martian
 * Mono has no Arabic coverage — the address would render in a fallback face.
 * So the figure runs alone are isolated and the Arabic keeps font-label. Each
 * numeral group becomes its own <bdi dir="ltr">, which is exactly what the
 * scrambling risk needs: `4308` sits against an Arabic comma and `13248` ends
 * an RTL run, and without isolation the bidi algorithm reorders both into
 * something that looks plausible and is wrong.
 *
 * In English --f-label already IS Martian Mono, so this is a no-op there.
 */
function Figures({ text }: { text: string }) {
  const parts = text.split(/(\d+(?:[.,:/-]\d+)*)/g).filter(Boolean);

  return (
    <>
      {parts.map((part, i) =>
        /^\d/.test(part) ? (
          <Code className={s.figure} key={i}>
            {part}
          </Code>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

/** A drawn 1px x 10px stroke. Never a `·`: a neutral glyph jumps to the wrong
    side of a mixed Arabic/Latin run, and these runs are entirely mixed. */
function Tick({ className }: { className: string }) {
  return <span aria-hidden="true" className={className} />;
}

/**
 * The wordmark's width axis, matching the running head's so the trimmed
 * wordmark reads as the same piece of type rather than a bigger copy of it.
 *
 * This used to read `"opsz" 144, "wght" 300` for Fraunces. Archivo has no opsz
 * axis so that half was inert, but `"wght" 300` was not — and
 * font-variation-settings outranks any font-weight utility, so it would have
 * set the colophon's wordmark to 300 against the display weight of 800 used
 * everywhere else, with nothing to error on.
 *
 * Plex Arabic is static and carries no wdth axis, and font-synthesis is `none`
 * globally — an axis a face does not carry degrades silently — so under
 * :lang(ar) the settings are omitted outright rather than softened.
 */
const WORDMARK_AXES = '"wdth" 94';

export function Footer({ dict, locale }: { dict: Dict; locale: Locale }) {
  const t = dict.footer;
  const isAr = locale === "ar";

  /* Baked at build time — output:'export' has no server, so this is the year
     the sheet went to press, which is what a colophon states. */
  const year = new Date().getFullYear();

  /* The register's four cells. CR, VAT and the short address are
     locale-independent identifiers and live in data/site.ts beside every other
     organisation fact; only their LABELS are translated. The national address
     is prose and comes from the dictionary in both editions. */
  const register = [
    { key: "cr", label: t.legal.cr, value: LEGAL.cr, isCode: true },
    { key: "vat", label: t.legal.vat, value: LEGAL.vat, isCode: true },
    { key: "short", label: t.legal.shortAddress, value: LEGAL.shortAddress, isCode: true },
    {
      key: "national",
      label: t.legal.nationalAddress,
      value: t.legal.nationalAddressValue,
      isCode: false,
    },
  ];

  return (
    <Sheet
      as="footer"
      id={SECTION_ID}
      aria-label={dict.sections[SECTION_ID]}
      className={`on-band ${s.footer}`}
    >
      {/* The band. Placed at `rail / edge` so its 50% resolves against the whole
          sheet and the stock is exactly 100vw in both directions with no
          direction branch. `overflow: hidden` is load-bearing rather than
          tidiness — it is the guillotine that trims deck D. */}
      <div className={`bleed ${s.band} [grid-column:rail/edge]`}>
        {/* A second, nested measure: the band is full-bleed, the type is not.
            Every deck spans rail -> edge of this inner sheet, so the colophon is
            set to the full trim with no margin — the last leaf carries no
            shoulder-notes — and deck A's wordmark starts on the very line the
            running head's wordmark stands on. */}
        <div className="sheet">
          {/* ---- DECK A — the imprint --------------------------------------- */}
          <div className={s.deckA}>
            <div className={s.col}>
              {/* Not footer.company: that key reads `حول حلول ركيز` ("About
                  Rakeez Solutions") in ar.json and is a copy defect. The
                  document opens on hero.title and closes on it. */}
              <p
                className={s.wordmark}
                style={{ fontVariationSettings: isAr ? undefined : WORDMARK_AXES }}
              >
                {dict.hero.title}
              </p>
              <p className={s.tagline}>{t.tagline}</p>
            </div>

            <div className={s.col}>
              <h2 className={`apparatus ${s.colHead}`} id="footer-links">
                {t.quickLinks}
              </h2>
              <ul aria-labelledby="footer-links" className={s.list}>
                {NAV.map(({ id }) => (
                  <li className={s.row} key={id}>
                    <a className={s.link} href={anchor(NAV_TARGET[id])}>
                      {dict.nav[id]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className={s.col}>
              <h2 className={`apparatus ${s.colHead}`} id="footer-services">
                {t.services}
              </h2>
              {/* The seven titles come from data/services.ts, the same running
                  order § 04 sets — a service cannot be printed here and be
                  missing there. Each points at § 04, which is where it is
                  documented; the legacy webDev / mobileApps / ecommerce set in
                  the dictionaries is an earlier copy pass and is ignored. */}
              <ul aria-labelledby="footer-services" className={s.list}>
                {SERVICES.map((service) => (
                  <li className={s.row} key={service.id}>
                    <a className={s.link} href={anchor("services")}>
                      {dict.services[service.id].title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className={s.col}>
              <h2 className={`apparatus ${s.colHead}`} id="footer-social">
                {t.social}
              </h2>
              {/* WORD MARKS, not an icon set — which also deletes the
                  icon-mirroring problem outright. The outlet names are Latin
                  tokens in both editions, so each is a <Code>; the run wraps
                  over two or three lines and is joined by drawn amber ticks.

                  Off-site destinations, so they open in a new context and carry
                  `rel="noopener noreferrer"` — the same treatment contact gives
                  its WhatsApp link, and the only outbound links in the section:
                  everything in the two lists above is an in-page fragment. */}
              <ul aria-labelledby="footer-social" className={s.marks}>
                {SOCIALS.map((social, i) => (
                  <li className={s.mark} key={social.id}>
                    {i > 0 && <Tick className={s.tickAmber} />}
                    <a
                      className={s.markLink}
                      href={social.href}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <Code className={s.markCode}>{social.label}</Code>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ---- DECK B — the register -------------------------------------- */}
          {/* Set as this section's designed object rather than as fine print:
              a real <dl>, laid out HORIZONTALLY as four cells so that each
              Arabic label and each Latin figure run sits in its own box instead
              of in one mixed inline row. */}
          <div className={s.deckB}>
            <div className={s.registerHead}>
              <h2 className={`apparatus ${s.registerTitle}`} id="footer-legal">
                {t.legal.title}
              </h2>
              {/* § 13, printed inside the register. Every earlier position is
                  spoken for — rail foot, cell foot, rail head, inline in running
                  The footer carries no numbered BAR — the bars run 01-06 across
                  the body of the document and a colophon is not part of that
                  count, any more than the title page is. It still carries the
                  mark itself, in the inline variant, inside the register.

                  The size is set on this wrapper so the Arabic legibility floor
                  can raise it from the same place it raises every other small
                  string here. */}
              <span className={s.sigWrap}>
                <Eyebrow
                  variant="inline"
                  n={SECTION_N}
                  name={dict.sections[SECTION_ID]}
                />
              </span>
            </div>

            <p className={s.legalName}>{t.legal.legalName}</p>

            <dl className={s.register}>
              {register.map((cell) => (
                <div className={s.cell} key={cell.key}>
                  <dt className={s.dt}>{cell.label}</dt>
                  <dd className={s.dd}>
                    {cell.isCode ? (
                      <Code className={s.figure}>{cell.value}</Code>
                    ) : (
                      <Figures text={cell.value} />
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* ---- DECK C — the slug ------------------------------------------ */}
          {/* Dimensionally the mirror of the running head's 46px strip, so the
              document opens and closes on the same line of type. */}
          <div className={s.deckC}>
            <p className={s.slug}>
              <Figures text={interpolate(t.copyright, { year })} />
            </p>

            {/* Under output:'export' this document is one page and no privacy or
                terms route exists, so these are printed statements rather than
                links to nowhere: an empty-fragment anchor would be an affordance
                that resolves to nothing. Reported with the section. */}
            <p className={s.slug}>
              <span>{t.privacyPolicy}</span>
              <Tick className={s.tickRule} />
              <span>{t.termsOfService}</span>
            </p>

            {/* THE INK IN USE, and the only control on this leaf.

                It is not a CTA, a back-to-top or a second language switcher —
                the three things this file may never grow — it is the colophon
                doing what a colophon does: naming the face, the stock and the
                ink a copy is set in. It arrives here from the running head's
                fore-edge, where three spelled-out modes across two rows of a
                46px strip made a stored preference the most complex object in
                the chrome. Deck C is dimensionally that same strip, so the
                control leaves the head and lands at the foot on the same line
                of type. It needs no ground of its own: `.band` above has
                already remapped the ink tokens for this whole subtree. */}
            <ThemeInk className={s.ink} />
          </div>

          {/* ---- DECK D — the trim ------------------------------------------ */}
          {/* The sheet was trimmed through the wordmark: the band's bottom edge
              guillotines the lower part of the glyph box, so the document ends
              mid-letterform. aria-hidden — the wordmark is already announced in
              deck A and in the running head, and a third reading of it is
              noise. */}
          <div aria-hidden="true" className={s.deckD}>
            <span
              className={s.trim}
              style={{ fontVariationSettings: isAr ? undefined : WORDMARK_AXES }}
            >
              {dict.hero.title}
            </span>
          </div>
        </div>
      </div>
    </Sheet>
  );
}
