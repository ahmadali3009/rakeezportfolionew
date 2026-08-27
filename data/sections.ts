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

/**
 * id -> printed number, as a TOTAL record.
 *
 * This exists to make renumbering a one-file edit. Before it, five sections
 * hardcoded their number in JSX (`n={2}`, `n={3}`, `n={5}`, `n={7}`, `n={10}`)
 * and six more wrote `LANDMARKS.find(...)?.n ?? 8` — so removing or reordering
 * a section printed a wrong number, or silently fell back to a stale literal,
 * with nothing to fail on.
 *
 * Indexed access on a total `Record<SectionId, number>` is the fix: a section
 * that leaves LANDMARKS becomes a COMPILE ERROR at every call site, and there
 * is no fallback left to go stale. Never reintroduce a `??` default here.
 */
export const SIG = Object.fromEntries(
  LANDMARKS.map((l) => [l.id, l.n]),
) as Record<SectionId, number>;

/** Two digits, always — a folio is a fixed-width code, not a number. */
export const folio = (n: number) => String(n).padStart(2, "0");
