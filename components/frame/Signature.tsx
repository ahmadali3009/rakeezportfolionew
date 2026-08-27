import { Code } from "@/components/type/Code";
import { folio } from "@/data/sections";
import { cn } from "@/lib/cn";

/**
 * `§ 05 CLIENTS` — the one constant across all thirteen sections.
 *
 * Its POSITION is what varies (rail head, rail foot, fore-edge, first cell of a
 * row, section foot, inside the band). That mitigation is the reason a repeated
 * mark does not become an eyebrow, so two rules bind every caller:
 *   1. it must never appear in the same position as the previous section's, and
 *   2. it must never sit directly above a heading — that position IS an eyebrow.
 *
 * `§ NN` is a Latin document code and goes through <Code>; the name is
 * translated and therefore set in font-label, which remaps to IBM Plex Sans
 * Arabic under :lang(ar). Setting it in font-mono would render Arabic in a
 * Latin-only face — globals.css deliberately does not remap --f-mono.
 */
export function Signature({
  n,
  name,
  className,
}: {
  n: number;
  name: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        /* `.apparatus` ALREADY supplies font-label, letter-spacing .045em and
           uppercase — see globals.css. Re-stating them as utilities here was a
           real bug, not redundancy: Tailwind utilities sit in a later cascade
           layer than `@layer base`, so they outranked `:lang(ar) .apparatus`,
           which exists to ZERO the tracking. 0.045em between joined Arabic
           letterforms severs the joins, and it was doing so at all twelve call
           sites. Five sections had each grown their own local `:lang(ar) .sig`
           patch to undo it; deleting the utilities here removes the cause. */
        "apparatus inline-flex items-baseline gap-[0.5em] text-1 text-ink-4",
        className,
      )}
    >
      <Code aria-hidden="true">§&nbsp;{folio(n)}</Code>
      {name}
    </span>
  );
}
