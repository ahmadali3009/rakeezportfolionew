import type { SectionId } from "@/data/sections";

/**
 * The href for an in-page jump.
 *
 * Every anchor on this site points at a section id, and that id is
 * simultaneously the DOM id, the dictionary key under `sections`, and the nav
 * target. The two NAV -> SECTION maps (Header/links.ts, Footer/index.tsx) are
 * `satisfies`-checked and break loudly when a section is renamed. Bare strings
 * were not: `href="#portfolio"` in the hero, `href="#services"` seven times in
 * the footer, `PLATE_HREF = "#contact"`, and the skip link all went dead
 * silently the moment a landmark was renamed.
 *
 * Routing them through here makes the whole class type-checked. scripts/audit.mjs
 * errors on any literal `href="#` outside this file, so it stays that way.
 *
 * There are no routes under `output: 'export'` beyond the two locale roots, so
 * a fragment is the only kind of internal link this site has.
 */
export const anchor = (id: SectionId) => `#${id}` as const;
