import { Eyebrow } from "@/components/frame/Eyebrow";
import { Sheet } from "@/components/frame/Sheet";
import { Code } from "@/components/type/Code";
import { SIG, type SectionId } from "@/data/sections";
import { STATS } from "@/data/stats";
import type { Dict } from "@/dictionaries/types";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/locales";
import styles from "./About.module.css";

/* ---------------------------------------------------------------------------
 * 01 ABOUT — positioning, evidence, and the record.
 *
 * ABSORBS THE FORMER `features` SECTION. About said "here is who we are" and
 * features said "here is why that is good"; as two adjacent sections they were
 * the same claim twice, and each demanded its own screen for it.
 *
 * FOUR BLOCKS, FOUR SHAPES — an asymmetric statement split, a figure line hung
 * on a single rule, a hairline cell lattice, and a year strip. This is the
 * longest section on the site and the only thing stopping it reading as a list
 * is that no two of its blocks share a geometry.
 *
 * NO NUMBERS ON THE CELLS. Six reasons to choose a supplier are not a sequence,
 * and .claude/skills/rakeez-design/SKILL.md bans numbered markers on unordered
 * content by name, calling out services as the counterexample. The years below
 * ARE a sequence and are numbered by the year itself.
 *
 * SILENT. No observer, no reveal, no transition. The section directly above it
 * (hero) spends the document's only load animation, and the marquee between
 * them is in permanent motion; a third moving thing here would be noise.
 * ------------------------------------------------------------------------- */

const SECTION_ID = "about" satisfies SectionId;

/**
 * Track widths are set by LABEL LENGTH, so the figure line reads optically
 * even rather than mechanically equal. The Arabic labels are a different set
 * of lengths, so the ratio is re-authored per locale rather than reused.
 */
const FIGURE_TRACKS: Record<Locale, string> = {
  en: "1.15fr 1fr 0.85fr 1.1fr",
  ar: "1fr 1.1fr 1.25fr 1.05fr",
};

/**
 * Real years, in order. A genuine sequence, so it is genuinely numbered — and
 * the gap between 2021 and 2023 stays visible rather than being smoothed into
 * 01 / 02 / 03 / 04.
 */
const YEARS = ["2020", "2021", "2023", "2025"] as const satisfies ReadonlyArray<
  keyof Dict["about"]["timeline"]
>;

/** The six cells, in reading order. Keys into `dict.features`. */
const REASONS = [
  "fastDelivery",
  "support247",
  "modernTech",
  "scalable",
  "pricing",
  "agile",
] as const;

/** The three named-but-not-described extras. Keys into `dict.features.additional`. */
const ALSO = ["quality", "security", "analytics"] as const;

/** The run-in sidehead's gap. An em space — not two spaces, not a colon. */
const EM_SPACE = " ";

function Credo({ head, body }: { head: string; body: string }) {
  return (
    <p className={cn("text-3 leading-[var(--lh-body)]", styles.credo)}>
      <span className={cn("apparatus text-2", styles.credoHead)}>{head}</span>
      {EM_SPACE}
      {body}
    </p>
  );
}

export function About({ dict, locale }: { dict: Dict; locale: Locale }) {
  const about = dict.about;
  const features = dict.features;

  return (
    <Sheet
      as="section"
      id={SECTION_ID}
      aria-labelledby="about-statement"
      className={styles.section}
    >
      <Eyebrow
        className={styles.bar}
        n={SIG[SECTION_ID]}
        name={dict.sections[SECTION_ID]}
        note={dict.sectionNotes[SECTION_ID]}
      />

      {/* ---- the statement: 7 / 5 ------------------------------------- */}
      <div className={styles.statement}>
        <h2 id="about-statement" className={cn("display", styles.headline)}>
          {about.subtitle}
        </h2>

        <div className={styles.aside}>
          <p className={cn("text-4 leading-[var(--lh-body)]", styles.blurb)}>
            {about.description}
          </p>
          <Credo head={about.mission} body={about.missionText} />
          <Credo head={about.vision} body={about.visionText} />
          <Credo head={about.values} body={about.valuesText} />
        </div>
      </div>

      {/* ---- the figure line ------------------------------------------
          The values are claims about the client's business, so they live in
          data/stats.ts, not here. Each goes through Code: a figure adjacent to
          Arabic must be isolated or the bidi algorithm reorders it. */}
      <dl
        className={styles.figures}
        style={
          { "--figure-tracks": FIGURE_TRACKS[locale] } as React.CSSProperties
        }
      >
        {STATS.map((figure) => (
          <div key={figure.key} className={styles.figurePair}>
            <dd className={cn("display", styles.figureValue)}>
              <Code>{figure.value}</Code>
            </dd>
            <dt className={cn("apparatus text-2", styles.figureLabel)}>
              {about.stats[figure.key]}
            </dt>
          </div>
        ))}
      </dl>

      {/* ---- the cell lattice (was the `features` section) -------------- */}
      <div className={styles.whyHead}>
        <h3 className={cn("display", "text-6")}>{features.title}</h3>
        <p className="apparatus text-2 text-ink-4">{features.subtitle}</p>
      </div>

      <div className={styles.why}>
        {REASONS.map((key) => (
          <div key={key} className={styles.cell}>
            <h4 className={cn("apparatus text-2", styles.cellTitle)}>
              {features[key].title}
            </h4>
            <p className={cn("text-3 leading-[var(--lh-body)]", styles.cellBody)}>
              {features[key].description}
            </p>
          </div>
        ))}
      </div>

      <p className={cn("apparatus text-2", styles.also)}>
        <span>{features.additionalTitle}</span>
        {ALSO.map((key) => (
          <span key={key} className="inline-flex items-center gap-[18px]">
            <span aria-hidden="true" className={styles.alsoTick} />
            {features.additional[key]}
          </span>
        ))}
      </p>

      {/* ---- the record ------------------------------------------------ */}
      <h3 className={cn("display text-6", styles.journeyHead)}>
        {about.journeyTitle}
      </h3>

      <ol className={styles.journey}>
        {YEARS.map((year) => (
          <li key={year} className={styles.annal}>
            <Code className={cn("display", styles.year)}>{year}</Code>
            <span className={cn("apparatus text-2", styles.annalTitle)}>
              {about.timeline[year].title}
            </span>
            <p className={cn("text-3 leading-[var(--lh-body)]", styles.annalBody)}>
              {about.timeline[year].description}
            </p>
          </li>
        ))}
      </ol>
    </Sheet>
  );
}
