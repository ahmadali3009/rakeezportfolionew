import { Eyebrow } from "@/components/frame/Eyebrow";
import { Sheet } from "@/components/frame/Sheet";
import { Code } from "@/components/type/Code";
import { TIERS } from "@/data/pricing";
import { SIG, type SectionId } from "@/data/sections";
import type { Dict } from "@/dictionaries/types";
import { anchor } from "@/lib/anchor";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/locales";
import styles from "./Pricing.module.css";

/* ---------------------------------------------------------------------------
 * 04 PRICING — the schedule of rates.
 *
 * Three columns of UNEQUAL width, one of them inverted to solid ink. Width
 * encodes scope (3fr / 4fr / 5fr against feature counts of 7 / 7 / 9), which
 * also keeps this section from rhyming with About's three EQUAL cell columns.
 *
 * The inversion IS the recommendation. No badge, no ribbon, no "most popular"
 * pill, no scale transform, no shadow. Exactly one tier may carry it and that
 * constraint lives in data/pricing.ts, not here.
 *
 * SILENT. The only response is the CTA's hover.
 * ------------------------------------------------------------------------- */

const SECTION_ID = "pricing" satisfies SectionId;

/**
 * "2000 SAR" -> ["2000", "SAR"]. Split on the LAST space: the Arabic strings
 * put the currency last too ("2000 ريال"), and a first-space split would take
 * the figure apart on any price that ever gains a thousands separator.
 */
function splitPrice(price: string): [string, string] {
  const trimmed = price.trim();
  const cut = trimmed.lastIndexOf(" ");
  if (cut === -1) return [trimmed, ""];
  return [trimmed.slice(0, cut), trimmed.slice(cut + 1)];
}

export function Pricing({ dict, locale }: { dict: Dict; locale: Locale }) {
  void locale;

  return (
    <Sheet
      as="section"
      id={SECTION_ID}
      aria-labelledby="pricing-title"
      className={styles.section}
    >
      <Eyebrow
        className={styles.bar}
        n={SIG[SECTION_ID]}
        name={dict.sections[SECTION_ID]}
        note={dict.sectionNotes[SECTION_ID]}
      />

      <div className={styles.head}>
        <h2 id="pricing-title" className={cn("display", styles.title)}>
          {dict.pricing.title.trim()}
        </h2>
        <p className={cn("text-3 leading-[var(--lh-body)]", styles.intro)}>
          {dict.pricing.subtitle.trim()}
        </p>
      </div>

      <div className={styles.table}>
        {TIERS.map((tier) => {
          const copy = dict.pricing[tier.id];
          const [figure, currency] = splitPrice(copy.price);

          return (
            <div
              key={tier.id}
              className={cn(styles.tier, tier.recommended && styles.marked)}
            >
              <h3 className={cn("apparatus text-2", styles.name)}>
                {copy.name.trim()}
              </h3>

              {/* A price is a quantity beside translated text: it must be
                  isolated or the bidi algorithm reorders the digits on the
                  Arabic page, rendering plausibly and wrongly. */}
              <p className={styles.price}>
                <Code className="display">{figure}</Code>
                {currency ? (
                  <span className={cn("apparatus text-2", styles.currency)}>
                    {currency}
                  </span>
                ) : null}
              </p>

              <p className={cn("text-3 leading-[var(--lh-body)]", styles.blurb)}>
                {copy.description}
              </p>

              <ul className={cn("text-3", styles.features)}>
                {copy.features.map((feature) => (
                  <li key={feature} className={styles.feature}>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <a href={anchor("contact")} className={cn("apparatus text-2", styles.cta)}>
        {dict.pricing.button.trim()}
      </a>
    </Sheet>
  );
}
