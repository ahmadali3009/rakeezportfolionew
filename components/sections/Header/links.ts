import { NAV } from "@/data/nav";
import { LANDMARKS, type SectionId } from "@/data/sections";

export type NavId = (typeof NAV)[number]["id"];

/**
 * The nav names five destinations; the document has twelve landmarks. Only one
 * of the five is not called the same thing in both places — `home` points at
 * the hero — so this map is the single place that fact is written down.
 */
const TARGET = {
  home: "hero",
  services: "services",
  about: "about",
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
