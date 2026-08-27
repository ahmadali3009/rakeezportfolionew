import type { Dict } from "@/dictionaries/types";

/**
 * The document's running order.
 *
 * `n` is the printed signature number. The header is 01 but carries no
 * signature of its own — it prints OTHER sections' signatures as a guide word,
 * so it is not a landmark and is absent from this list. That leaves twelve
 * landmarks for the header's IntersectionObserver, which is the whole point of
 * keeping this in one place.
 *
 * `id` is simultaneously the DOM id, the dictionary key under `sections`, and
 * the nav anchor target — so a signature, a guide word and a nav link cannot
 * disagree about what a section is called.
 */

export type SectionId = keyof Dict["sections"] & string;

export type Landmark = { id: SectionId; n: number };

export const LANDMARKS = [
  { id: "hero", n: 2 },
  { id: "technologies", n: 3 },
  { id: "services", n: 4 },
  { id: "clients", n: 5 },
  { id: "about", n: 6 },
  { id: "features", n: 7 },
  { id: "portfolio", n: 8 },
  { id: "faq", n: 9 },
  { id: "team", n: 10 },
  { id: "pricing", n: 11 },
  { id: "contact", n: 12 },
  { id: "footer", n: 13 },
] as const satisfies ReadonlyArray<Landmark>;

/** Two digits, always — a folio is a fixed-width code, not a number. */
export const folio = (n: number) => String(n).padStart(2, "0");
