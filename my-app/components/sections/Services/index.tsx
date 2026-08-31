import { Eyebrow } from "@/components/frame/Eyebrow";
import { Sheet } from "@/components/frame/Sheet";
import { Code } from "@/components/type/Code";
import { SIG, type SectionId } from "@/data/sections";
import { SERVICES } from "@/data/services";
import type { Dict } from "@/dictionaries/types";
import { anchor } from "@/lib/anchor";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/locales";
import { isolateCodes } from "./isolateCodes";
import styles from "./Services.module.css";

/* ---------------------------------------------------------------------------
 * 02 SERVICES — the schedule of work.
 *
 * Seven full-width rows, each hoverable in its entirety. This is the reference
 * site's single strongest device, and this is the only section that uses it —
 * the moment a second section becomes a row list, the two start to rhyme and
 * the page reads as a template.
 *
 * THE LEADING FIELD IS A CODE, NOT AN ORDINAL — see the module header. Briefly:
 * SKILL.md bans numbered markers on content that is not a sequence and names
 * services as the counterexample, and numbering seven equally-offered services
 * also implies a ranking the business does not intend.
 *
 * SILENT ON SCROLL. The only motion is the row's own hover/focus response.
 * ------------------------------------------------------------------------- */

const SECTION_ID = "services" satisfies SectionId;

/**
 * Mnemonic codes, one per service. Latin document codes, so they go through
 * <Code> and stay LTR on the Arabic page. Hand-authored rather than derived
 * from the id: `softwareDevelopment` and `digitalConsulting` would both
 * abbreviate to the same three letters by any mechanical rule.
 */
const CODES: Record<(typeof SERVICES)[number]["id"], string> = {
  webDevelopment: "WEB",
  softwareDevelopment: "SFT",
  uiuxDesign: "UIX",
  financialConsulting: "FIN",
  digitalConsulting: "DIG",
  maintenanceSupport: "SUP",
  cloudSolutions: "CLD",
};

export function Services({ dict, locale }: { dict: Dict; locale: Locale }) {
  const isAr = locale === "ar";

  return (
    <Sheet
      as="section"
      id={SECTION_ID}
      aria-labelledby="services-title"
      className={styles.section}
    >
      <Eyebrow
        className={styles.bar}
        n={SIG[SECTION_ID]}
        name={dict.sections[SECTION_ID]}
        note={dict.sectionNotes[SECTION_ID]}
      />

      <div className={styles.head}>
        <h2 id="services-title" className={cn("display", styles.title)}>
          {dict.services.subtitle}
        </h2>
        <p className={cn("text-3 leading-[var(--lh-body)]", styles.intro)}>
          {dict.services.description}
        </p>
      </div>

      {SERVICES.map((service) => {
        const copy = dict.services[service.id];

        return (
          <a
            key={service.id}
            href={anchor("contact")}
            className={styles.course}
            aria-label={copy.title}
          >
            <Code className={cn("text-2", styles.code)}>
              SVC&middot;{CODES[service.id]}
            </Code>

            <h3 className={cn("display", styles.name)}>{copy.title}</h3>

            <div className={styles.blurb}>
              <p className="text-3 leading-[var(--lh-body)]">
                {copy.description}
              </p>

              {/* The three sub-items. Under :lang(ar) a translated label can
                  contain a Latin run — "24/7", "CI/CD", "DevOps" — which the
                  bidi algorithm will reorder unless each run is isolated. */}
              <p className={cn("apparatus text-2", styles.items)}>
                {service.items.map((item, i) => {
                  const label = (copy as Record<string, string>)[item];
                  return (
                    <span key={item} className="inline-flex items-center gap-[14px]">
                      {i > 0 ? (
                        <span aria-hidden="true" className={styles.itemTick} />
                      ) : null}
                      {isAr ? isolateCodes(label) : label}
                    </span>
                  );
                })}
              </p>
            </div>

            <span aria-hidden="true" className={cn("text-5", styles.arrow)}>
              &rarr;
            </span>
          </a>
        );
      })}

      <div className={styles.foot}>
        <p className={cn("text-3 leading-[var(--lh-body)]", styles.footNote)}>
          {dict.services.ctaText}
        </p>
        <a
          href={anchor("contact")}
          className="hover-line apparatus text-2 text-amber"
        >
          {dict.cta.requestQuote}
        </a>
      </div>
    </Sheet>
  );
}
