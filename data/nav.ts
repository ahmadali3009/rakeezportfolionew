import type { Dict } from "@/dictionaries/types";

/**
 * Single-page anchors. Under output:'export' every section lives on /[lang]/,
 * so these are in-page fragments, not routes.
 *
 * `id` doubles as the dictionary key and the DOM id, so a nav item can never
 * point at a section that does not exist.
 *
 * THE ORDER IS THE DOCUMENT'S ORDER, and it has to stay that way.
 *
 * This list used to read home, services, about, portfolio, contact — but the
 * document runs hero, about, services: `about` is § 01 and `services` is § 02.
 * That cost nothing while the nav's current item was frozen to the URL
 * fragment. Now that it follows the reader, a nav out of document order makes
 * the marker travel backwards — item 1, item 3, item 2, item 4 — on a plain
 * downward scroll, which reads as a bug and is one.
 *
 * A nav is a table of contents. Its order is a claim about the document, not a
 * ranking, so it is not free to differ.
 */

export type NavItem = { id: keyof Dict["nav"] & string };

export const NAV = [
  { id: "home" },
  { id: "about" },
  { id: "services" },
  { id: "portfolio" },
  { id: "contact" },
] as const satisfies ReadonlyArray<NavItem>;
