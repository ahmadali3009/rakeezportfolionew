import Image from "next/image";

import { Eyebrow } from "@/components/frame/Eyebrow";
import { Sheet } from "@/components/frame/Sheet";
import { Code } from "@/components/type/Code";
import { PROJECTS } from "@/data/projects";
import { SIG, type SectionId } from "@/data/sections";
import type { Dict } from "@/dictionaries/types";
import { anchor } from "@/lib/anchor";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/locales";
import styles from "./Portfolio.module.css";

/* ---------------------------------------------------------------------------
 * 03 WORK — the gathering of plates.
 *
 * ABSORBS the former `clients` section. Seven client logos and one line of
 * copy were never a section; they are now the marquee band immediately above
 * this one, which is both a better use of them and one screen shorter.
 *
 * SIX PLATES, NO TWO ALIKE — different spans, ratios and vertical offsets, all
 * authored individually. A loop with one shared aspect ratio would turn this
 * into a card grid, which is the single most recognisable generated-design
 * move and is banned outright by the design brief.
 *
 * SERVER COMPONENT. The previous build had two client components here — a
 * filter with useState and a per-plate IntersectionObserver running a clip-path
 * wipe. Six projects do not need filtering, and the reveal was one of the three
 * observers this codebase carries warnings about. Both are gone.
 * ------------------------------------------------------------------------- */

const SECTION_ID = "portfolio" satisfies SectionId;

/** Slot classes, in reading order. Six plates, six authored geometries. */
const SLOTS = [
  styles.p1,
  styles.p2,
  styles.p3,
  styles.p4,
  styles.p5,
  styles.p6,
] as const;

export function Portfolio({ dict, locale }: { dict: Dict; locale: Locale }) {
  void locale;

  return (
    <section id={SECTION_ID} aria-labelledby="work-title" className="clip-x">
      <Sheet className={styles.section}>
        <Eyebrow
          className={styles.bar}
          n={SIG[SECTION_ID]}
          name={dict.sections[SECTION_ID]}
          note={dict.sectionNotes[SECTION_ID]}
        />

        <div className={styles.head}>
          <h2 id="work-title" className={cn("display", styles.title)}>
            {dict.portfolio.title}
          </h2>
          <p className={cn("text-3 leading-[var(--lh-body)]", styles.intro)}>
            {dict.portfolio.subtitle}
          </p>
        </div>

        <div className={styles.plates}>
          {PROJECTS.map((project, i) => {
            const copy = dict.portfolio.projects[project.id];

            return (
              <a
                key={project.id}
                href={anchor("contact")}
                className={cn(styles.plate, SLOTS[i])}
              >
                <div className={styles.frame}>
                  {project.file && project.w && project.h ? (
                    /* alt comes from the dictionary and is therefore
                       translated — never a Latin filename. */
                    <Image
                      src={`/portfolio/${project.file}`}
                      alt={copy.description}
                      width={project.w}
                      height={project.h}
                      className={styles.img}
                    />
                  ) : (
                    <span aria-hidden="true" className={styles.ruled}>
                      <span className={styles.ruledMark} />
                    </span>
                  )}
                </div>

                <div className={styles.caption}>
                  <span className={cn("apparatus text-2", styles.kind)}>
                    {dict.portfolio.categories[project.category]}
                  </span>

                  <span className={cn("display", styles.name)}>
                    {copy.title}
                  </span>

                  <p className={cn("text-3 leading-[var(--lh-body)]", styles.desc)}>
                    {copy.description}
                  </p>

                  {/* Stack tokens are Latin technology names — codes, not copy,
                      so they stay LTR inside <Code> on the Arabic page. */}
                  <p className={cn("apparatus text-2", styles.stack)}>
                    {project.stack.map((tech, t) => (
                      <span key={tech} className="inline-flex items-center gap-[12px]">
                        {t > 0 ? (
                          <span aria-hidden="true" className={styles.stackTick} />
                        ) : null}
                        <Code>{tech}</Code>
                      </span>
                    ))}
                  </p>
                </div>
              </a>
            );
          })}
        </div>

        <div className={styles.foot}>
          <p className="apparatus text-2 text-ink-4">{dict.portfolio.viewProject}</p>
          <a
            href={anchor("contact")}
            className="hover-line apparatus text-2 text-amber"
          >
            {dict.portfolio.viewAll}
          </a>
        </div>
      </Sheet>
    </section>
  );
}
