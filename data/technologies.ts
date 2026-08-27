/**
 * Grouped, because a flat run of eight logos is the "uniform card grid" the
 * design brief bans — and because the grouping is true: these are three
 * different layers of a stack, not eight interchangeable badges.
 *
 * Logos are local SVGs (public/logos). Under output:'export' there is no image
 * optimiser, so SVG is the correct format here and needs no dimensions.
 */

export type TechLayer = "client" | "server" | "platform";

export type Tech = {
  name: string;
  file: string;
  layer: TechLayer;
};

export const TECHNOLOGIES: ReadonlyArray<Tech> = [
  { name: "React", file: "react.svg", layer: "client" },
  { name: "TypeScript", file: "typescript.svg", layer: "client" },

  { name: "Node.js", file: "nodejs.svg", layer: "server" },
  { name: "Python", file: "python.svg", layer: "server" },

  { name: "PostgreSQL", file: "postgresql.svg", layer: "platform" },
  { name: "MongoDB", file: "mongodb.svg", layer: "platform" },
  { name: "AWS", file: "aws.svg", layer: "platform" },
  { name: "Docker", file: "docker.svg", layer: "platform" },
] as const;

export const TECH_LAYERS: ReadonlyArray<TechLayer> = ["client", "server", "platform"];
