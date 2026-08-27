/**
 * Three tiers. Prices live in the dictionary because the currency word is
 * translated ("SAR" / "ريال"); only the ordering and the recommendation flag
 * are structural.
 *
 * `recommended` is the section's one bold move — exactly one tier may carry it.
 */

export type TierId = "basic" | "professional" | "enterprise";

export const TIERS: ReadonlyArray<{ id: TierId; recommended: boolean }> = [
  { id: "basic", recommended: false },
  { id: "professional", recommended: true },
  { id: "enterprise", recommended: false },
] as const;
