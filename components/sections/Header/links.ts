import { NAV } from "@/data/nav";
import { LANDMARKS, type SectionId } from "@/data/sections";

export type NavId = (typeof NAV)[number]["id"];

/**
 * The nav names five destinations; the document has eight landmarks. Only one
 * of the five is not called the same thing in both places — `home` points at
 * the hero — so this map is the single place that fact is written down.
 */
const TARGET = {
  home: "hero",
  about: "about",
  services: "services",
  portfolio: "portfolio",
  contact: "contact",
} as const satisfies Record<NavId, SectionId>;

export type HeaderLink = { id: NavId; target: SectionId; n: number };

/**
 * Each nav item carries its destination's printed signature number, so the
 * collapsed menu can be set as a table of contents with real folios rather than
 * as a stack of large links.
 */
export const HEADER_LINKS: ReadonlyArray<HeaderLink> = NAV.map(({ id }) => {
  const target = TARGET[id];
  const landmark = LANDMARKS.find((l) => l.id === target);
  return { id, target, n: landmark ? landmark.n : 0 };
});

export const DEFAULT_NAV_ID: NavId = "home";

/* ---------------------------------------------------------------------------
 * WHICH NAV ITEM OWNS EACH LANDMARK.
 *
 * Five destinations against eight landmarks, so three landmarks — pricing, faq
 * and the colophon — have no entry of their own. Each is assigned the NEAREST
 * PRECEDING destination, which makes the nav a partition of the document
 * rather than a lookup with holes: every landmark belongs to exactly one nav
 * item, and scrolling through § 04 PRICING holds the marker on PORTFOLIO.
 *
 * That is the design, not a shortfall. The nav names the REGION and the guide
 * word names the SECTION, so the two are always at different altitudes over
 * the same position and can never contradict each other. Holding a marker is
 * also the only honest thing a five-item nav can do over eight sections; the
 * alternative is dropping the marker entirely on three of them, which reads as
 * the nav having lost the reader.
 *
 * Built by walking the running order once, so adding a landmark or a nav entry
 * needs no edit here. This is total over SectionId — a section that leaves
 * LANDMARKS is a compile error at the call site, and there is no `??` fallback
 * to go stale.
 * ------------------------------------------------------------------------- */
export const REGION: Record<SectionId, NavId> = (() => {
  const owner = {} as Record<SectionId, NavId>;
  let held: NavId = DEFAULT_NAV_ID;

  for (const landmark of LANDMARKS) {
    const starts = HEADER_LINKS.find((l) => l.target === landmark.id);
    if (starts) held = starts.id;
    owner[landmark.id] = held;
  }

  return owner;
})();
