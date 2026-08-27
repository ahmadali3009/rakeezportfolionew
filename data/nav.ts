import type { Dict } from "@/dictionaries/types";

/**
 * Single-page anchors. Under output:'export' every section lives on /[lang]/,
 * so these are in-page fragments, not routes.
 *
 * `id` doubles as the dictionary key and the DOM id, so a nav item can never
 * point at a section that does not exist.
 */

export type NavItem = { id: keyof Dict["nav"] & string };

export const NAV = [
  { id: "home" },
  { id: "services" },
  { id: "about" },
  { id: "portfolio" },
  { id: "contact" },
] as const satisfies ReadonlyArray<NavItem>;
