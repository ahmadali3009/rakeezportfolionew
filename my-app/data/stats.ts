import type { Dict } from "@/dictionaries/types";

/**
 * The four headline figures.
 *
 * SOURCE OF RECORD: the old site's `AboutSection.tsx`, which published
 *   projects 50+ · clients 50+ · years 3+ · satisfaction 100%
 * These are the only values attested anywhere in the project. They live here,
 * as data, precisely so nobody re-derives them in a component — an earlier pass
 * rendered "30+ clients" and "5+ years", neither of which appears in any source.
 * A statistic about the client's business is a factual claim; it is not a design
 * decision and must never be invented to make a line scan better.
 *
 * OUTSTANDING CLIENT ITEM — these are stale, not merely unverified:
 *   - "3+ years" was written when the old site was built. The company's own
 *     timeline in the dictionary starts at 2020, so the figure understates it.
 *   - "50+ clients" against seven displayed client marks needs confirming.
 * Get current numbers from the client before launch. Until then the published
 * ones are the honest choice: they are what the business has already said in
 * public, and quietly inflating them here would be worse than leaving them stale.
 */

export type Stat = {
  key: keyof Dict["about"]["stats"];
  /** Rendered verbatim. The "+" and "%" are part of the claim, not formatting. */
  value: string;
};

export const STATS = [
  { key: "projects", value: "50+" },
  { key: "clients", value: "50+" },
  { key: "years", value: "3+" },
  { key: "satisfaction", value: "100%" },
] as const satisfies ReadonlyArray<Stat>;
