import { Eyebrow } from "@/components/frame/Eyebrow";
import { Sheet } from "@/components/frame/Sheet";
import { Code } from "@/components/type/Code";
import { SIG, type SectionId } from "@/data/sections";
import type { Dict } from "@/dictionaries/types";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/locales";
import styles from "./Faq.module.css";

/* ---------------------------------------------------------------------------
 * 05 QUESTIONS — the transcript.
 *
 * A paired two-column transcript: question on the reading side, answer
 * opposite, sharing a row. Not a row list (that is services) and not an
 * accordion — see the module header for why all three matter.
 *
 * ORDER IS DATA. The items are read with Object.entries() at render time
 * rather than from a hardcoded key array, because the Arabic dictionary orders
 * them differently on purpose — `refund` is tenth in English and third in
 * Arabic. A key array would silently impose the English sequence on the Arabic
 * page. It is also why nothing here is numbered.
 *
 * SILENT. No observer, no transition, no interaction.
 * ------------------------------------------------------------------------- */

const SECTION_ID = "faq" satisfies SectionId;

export function Faq({ dict, locale }: { dict: Dict; locale: Locale }) {
  void locale;

  const items = Object.entries(dict.faq.items);

  return (
    <Sheet
      as="section"
      id={SECTION_ID}
      aria-labelledby="faq-title"
      className={styles.section}
    >
      <Eyebrow
        className={styles.bar}
        n={SIG[SECTION_ID]}
        name={dict.sections[SECTION_ID]}
        note={dict.sectionNotes[SECTION_ID]}
      />

      <div className={styles.head}>
        <h2 id="faq-title" className={cn("display", styles.title)}>
          {dict.faq.title}
        </h2>
        <p className={cn("apparatus text-2", styles.count)}>
          <Code>{items.length}</Code>
        </p>
      </div>

      <dl className={styles.transcript}>
        {items.map(([key, item]) => (
          <div key={key} className={styles.exchange}>
            <dt className={cn("apparatus text-2", styles.q)}>{item.q}</dt>
            <dd className={cn("text-3 leading-[var(--lh-body)]", styles.a)}>
              {item.a}
            </dd>
          </div>
        ))}
      </dl>
    </Sheet>
  );
}
