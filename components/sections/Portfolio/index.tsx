import type { Dict } from "@/dictionaries/types";
import type { Locale } from "@/lib/locales";

import { Sheet } from "@/components/frame/Sheet";
import { Signature } from "@/components/frame/Signature";
import { PROJECTS, PROJECT_CATEGORIES } from "@/data/projects";
import { LANDMARKS, type SectionId } from "@/data/sections";
import { cn } from "@/lib/cn";

import { Gathering } from "./Gathering";
import type { FilterItem, PlateData } from "./types";
import s from "./Portfolio.module.css";

/* ---------------------------------------------------------------------------
 * § 08  PORTFOLIO
 *
 * A gathering of plates tipped into a book at six different sizes, preceded by
 * a printed index-tab set rather than a row of pills.
 *
 * THE BOLD MOVE: six plates at six aspect ratios, explicitly placed so that no
 * two share a width or a baseline, with one of them (P4) crossing the trim —
 * the document's ONLY overrun. The moment an image bleeds past the trim the
 * reader stops seeing cards and starts seeing plates. P3 crosses the other way,
 * into the margin, so the gathering is off-grid on both edges of the sheet.
 *
 * WHAT STAYS QUIET: no hover zoom, no overlay gradient, no darkening scrim, no
 * centred hover icon, no rounded equal thumbnails, no shadows, no lightbox
 * chrome, no category pills on the images, and NO PLATE NUMERALS — six projects
 * are not a printed sequence, and roman numerals are effectively unread in
 * Arabic typographic practice, so the device is dropped rather than localised.
 *
 * IT MUST NOT READ AS A SIBLING of what is either side of it. Before it,
 * features is the smallest type on the site, inside the sheet, with no image at
 * all; after it, faq is zero images, a fixed two-column measure and total
 * stillness. This section answers with full-bleed-scale image plates at six
 * ratios, an empty rail crossed by a plate, and the site's last motion.
 *
 * THE COPY THAT DOES NOT EXIST. The dictionary supplies NO project title and NO
 * client name — only `description`. So the caption's title line is
 * portfolio.categories.*, the client line is rendered only for a record that is
 * cleared to name someone (none are), and nothing in this section is written
 * here. See the note on `href` below for the one thing that is a build decision
 * rather than a string.
 * ------------------------------------------------------------------------- */

const SECTION_ID = "portfolio" satisfies SectionId;

/** The printed folio comes from the running order, never from a literal here. */
const SECTION_N = LANDMARKS.find((l) => l.id === SECTION_ID)?.n ?? 8;

/**
 * Where a plate leads.
 *
 * This is `output: 'export'`: there are no project pages, and data/projects.ts
 * carries no external URL, no case study and no cleared client — inventing one
 * would be inventing a credential. The reader who wants to see more of a piece
 * has exactly one place to go on this document, which is the reply coupon at
 * § 12, and that is where both portfolio.viewProject and portfolio.viewAll
 * point. When real case studies exist this constant is the only thing that has
 * to change.
 */
const PLATE_HREF = "#contact";

/**
 * Fraunces carries the head on its optical-size axis. Amiri has no opsz/SOFT/
 * WONK axis at all and font-synthesis is disabled globally, so under :lang(ar)
 * the settings are omitted outright — asking a face for an axis it does not
 * have is how a locale silently loses its display font.
 */
const TITLE_AXES = '"opsz" 72, "wght" 340, "SOFT" 0, "WONK" 1';

export function Portfolio({ dict, locale }: { dict: Dict; locale: Locale }) {
  const isAr = locale === "ar";
  const t = dict.portfolio;
  const headingId = `${SECTION_ID}-title`;

  /* Every string is resolved here, on the server, so the client half of this
     section holds no dictionary and no copy of its own. */
  const plates: ReadonlyArray<PlateData> = PROJECTS.map((project) => ({
    id: project.id,
    category: project.category,
    /* portfolio.categories.* — the caption's title line. The categories come
       from data/projects.ts, which is the single place the assignment lives. */
    title: t.projects[project.id].title,
    categoryLabel: t.categories[project.category],
    description: t.projects[project.id].description,
    /* `cleared` gates whether a piece may name anyone at all. */
    client: project.cleared ? project.client : null,
    stack: project.stack,
    src: project.file ? `/portfolio/${project.file}` : null,
    w: project.w,
    h: project.h,
  }));

  /* "all" is rendered, never stored, so the tab set and the data cannot drift
     apart; the four categories follow data/projects.ts's own order. */
  const filters: ReadonlyArray<FilterItem> = [
    { key: "all", label: t.filters.all },
    ...PROJECT_CATEGORIES.map((category) => ({
      key: category,
      label: t.filters[category],
    })),
  ];

  return (
    /* THE LANDMARK, and the one place this section departs from the usual
       `<Sheet as="section">` shape. `.overrun-end` needs `.clip-x` on the
       section, and `overflow-x: clip` clips at the element's own padding box:
       put on the sheet itself — which is min(1180px, 92vw) — it would guillotine
       P4 at the trim it is supposed to cross and delete the section's bold move.
       The clip therefore belongs on a full-width section box with the sheet
       inside it, where it does what the frame intends: it swallows the
       scrollbar-gutter's width of overhang and can never produce a horizontal
       scrollbar, while the plate still runs to the viewport edge. */
    <section
      id={SECTION_ID}
      aria-labelledby={headingId}
      className={cn("clip-x", s.section)}
    >
      <Sheet>
        <div className={s.head}>
          <h2
            id={headingId}
            className={s.title}
            style={{ fontVariationSettings: isAr ? undefined : TITLE_AXES }}
          >
            {t.title}
          </h2>

          {/* portfolio.badge is dropped: a label above a heading is the eyebrow
              this document refuses everywhere. */}
          <p className={s.subtitle}>{t.subtitle}</p>
        </div>

        <Gathering
          filters={filters}
          plates={plates}
          viewProject={t.viewProject}
          href={PLATE_HREF}
          labelledBy={headingId}
        />

        <div className={s.foot}>
          {/* portfolio.viewAll, printed once — never a button under each plate. */}
          <a className={cn("apparatus", s.viewAll)} href={PLATE_HREF}>
            {t.viewAll}
          </a>

          {/* Beside it, § 08 at the section foot. Signature.tsx sets its own
              casing and tracking from the utilities layer, which outranks the
              :lang(ar) correction in globals.css — so Arabic asks for them back
              here rather than rendering a tracked, up-cased Arabic word. */}
          <Signature
            n={SECTION_N}
            name={dict.sections[SECTION_ID]}
            className={cn(s.footSig, isAr && "normal-case tracking-normal")}
          />
        </div>
      </Sheet>
    </section>
  );
}
