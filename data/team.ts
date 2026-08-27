import type { Dict } from "@/dictionaries/types";

/**
 * Five people, ordered by seniority as the old site had them.
 *
 * Four photos are square 400x400; Talal's is 1074x1600 portrait. The section
 * must crop rather than letterbox, or one portrait sets the row height for
 * everyone.
 */

export type Member = {
  /** Excludes the section's own prose keys, so `id: "title"` cannot compile. */
  id: Exclude<keyof Dict["team"], "title" | "description">;
  file: string;
  w: number;
  h: number;
};

export const TEAM = [
  { id: "talaal", file: "talaal.jpg", w: 1074, h: 1600 },
  { id: "abuhassan", file: "abuhassan.jpg", w: 400, h: 400 },
  { id: "ahmed", file: "ahmed.jpg", w: 400, h: 400 },
  { id: "awab", file: "awab.jpg", w: 400, h: 400 },
  { id: "ameen", file: "ameen.png", w: 400, h: 400 },
] as const satisfies ReadonlyArray<Member>;
