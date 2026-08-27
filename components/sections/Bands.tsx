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
 * keep every mark and every fact, cost no vertical space, and do the structural
 * job of separating the three big sections around them.
 *
 * Both are server components with no JavaScript at all — see Marquee.tsx.
 *
 * ALT TEXT: every mark here is decorative and takes alt="". The band itself
 * carries a translated label, so a screen reader is told what the row IS rather
 * than being read fifteen logo filenames. For the client marks this is also a
 * factual necessity: data/clients.ts has `name: null` on all seven pending
 * clearance, and inventing brand names to fill alt text would be worse than
 * leaving them decorative.
 * ------------------------------------------------------------------------- */

export function TechBand({ dict }: { dict: Dict }) {
  const legend = `${dict.technologies.titlePrefix} ${dict.technologies.titleHighlight}`;

  const items = [
    <span key="legend" className={cn("apparatus text-2", styles.legend)}>
      {legend}
    </span>,
    ...TECHNOLOGIES.map((tech) => (
      <Image
        key={tech.file}
        src={`/logos/${tech.file}`}
        alt=""
        width={30}
        height={30}
        className={cn(styles.mark, styles.logo)}
      />
    )),
  ];

  return <Marquee items={items} label={legend} />;
}

export function ClientBand({ dict }: { dict: Dict }) {
  const legend = `${dict.clientsSection.titlePrefix} ${dict.clientsSection.titleHighlight}`;

  const items = [
    <span key="legend" className={cn("apparatus text-2", styles.legend)}>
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
