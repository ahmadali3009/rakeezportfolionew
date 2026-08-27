import Image from "next/image";

import { Marquee } from "@/components/frame/Marquee";
import { CLIENTS } from "@/data/clients";
import { TECHNOLOGIES } from "@/data/technologies";
import type { Dict } from "@/dictionaries/types";
import { cn } from "@/lib/cn";
import styles from "./Bands.module.css";

/* ---------------------------------------------------------------------------
 * The two bands that replaced two sections.
 *
 * `technologies` and `clients` were each a row of marks plus one line of copy,
 * given a full screen apiece because every other section had one. As bands they
 * keep every mark and every fact, cost almost no vertical space, and do the
 * structural job of separating the three long sections around them.
 *
 * Both are server components with no JavaScript at all — see Marquee.tsx.
 * ------------------------------------------------------------------------- */

/**
 * Band 1 — the stack, set as words.
 *
 * The technology NAMES carry this band, not the logos. A logo strip reads as a
 * badge rail; the names at display scale read as a statement, which is what the
 * reference does and what gives the band enough presence to divide the hero
 * from the first section.
 *
 * `<bdi dir="ltr">` rather than <Code>: these need bidi isolation on the Arabic
 * page (a Latin run against Arabic is reordered by the bidi algorithm), but
 * they are brand names, not document codes, so they take the DISPLAY face.
 * <Code> would force them into Martian Mono at 80px, which is a different
 * typographic statement entirely.
 */
export function TechBand({ dict }: { dict: Dict }) {
  const legend = `${dict.technologies.titlePrefix} ${dict.technologies.titleHighlight}`;

  const items = TECHNOLOGIES.map((tech) => (
    <bdi
      key={tech.file}
      dir="ltr"
      className={cn("display", styles.word)}
    >
      {tech.name}
    </bdi>
  ));

  return <Marquee items={items} label={legend} />;
}

/**
 * Band 2 — the client marks.
 *
 * These have to stay marks: data/clients.ts carries `name: null` on all seven
 * pending clearance, so there are no names to set. The band opens with the
 * translated phrase that says what the row IS, at display scale, so it reads as
 * one object rather than a caption stuck above a logo strip.
 *
 * Every mark is decorative and takes alt="" — the band's own label describes
 * the row. Inventing brand names to fill alt text would be worse than leaving
 * them decorative, and would also be publishing client relationships that have
 * not been cleared.
 */
export function ClientBand({ dict }: { dict: Dict }) {
  const legend = `${dict.clientsSection.titlePrefix} ${dict.clientsSection.titleHighlight}`;

  const items = [
    <span key="legend" className={cn("display", styles.legend)}>
      {legend}
    </span>,
    ...CLIENTS.map((client) => (
      <Image
        key={client.file}
        src={`/clients/${client.file}`}
        alt=""
        width={client.w}
        height={client.h}
        className={cn(styles.mark, styles.clientMark)}
      />
    )),
  ];

  /* Opposed to the technology band above it, so two marquees on one page never
     read as the same object repeated. */
  return <Marquee items={items} label={legend} reverse />;
}
