import { Code } from "@/components/type/Code";
import { folio } from "@/data/sections";
import { cn } from "@/lib/cn";

/**
 * `01 / SERVICES — 7 PRACTICES` — the ruled bar that opens every numbered
 * section, and the compact mark the running head prints as a guide word.
 *
 * THIS REPLACES THE ROAMING § SIGNATURE, and the reasoning matters because the
 * old rule (docs/CHARTER.md build rule 10) explicitly forbade this position:
 * a repeated mark sitting above a heading "IS an eyebrow".
 *
 * That ban existed because the § mark carried NO INFORMATION beyond "this is a
 * section", so the only thing stopping thirteen identical glyphs reading as
 * boilerplate was moving each one somewhere new. The bar carries information —
 * a number, a name, and a factual third field that differs every time — so no
 * two bars are ever the same object, and the position is free to be constant.
 * Constant position plus varying content is a stronger anti-sibling guarantee
 * than varying position plus constant content was.
 *
 * The number and the name are two different KINDS of text and must be set
 * differently:
 *   - `01` and any count are Latin document codes -> <Code> (<bdi dir="ltr">,
 *     Martian Mono, tabular figures). In an RTL paragraph an un-isolated Latin
 *     run reorders and renders plausibly wrong, which is worse than broken.
 *   - the NAME is translated -> `.apparatus`, which resolves to Martian Mono in
 *     Latin and IBM Plex Sans Arabic under :lang(ar). Setting it in `font-mono`
 *     would render Arabic in a Latin-only face; globals.css deliberately does
 *     not remap --f-mono, and scripts/audit.mjs errors on font-mono outside
 *     Code.tsx for exactly this reason.
 *
 * Do NOT restate `.apparatus`'s font-family / letter-spacing / text-transform
 * as Tailwind utilities here. Utilities sit in a LATER cascade layer than
 * `@layer base`, so they outrank `:lang(ar) .apparatus`, whose whole job is to
 * ZERO the tracking — 0.12em between joined Arabic letterforms severs the
 * joins. That bug previously shipped at all twelve signature call sites and
 * five sections had each grown a local patch to undo it.
 */
export function Eyebrow({
  n,
  name,
  note,
  variant = "bar",
  className,
}: {
  n: number;
  name: string;
  /** The third field. Factual and different in every bar — that is the point. */
  note?: React.ReactNode;
  variant?: "bar" | "inline";
  className?: string;
}) {
  const mark = (
    <span className="apparatus inline-flex items-center gap-[0.7em] text-2 text-amber">
      <Code>{folio(n)}</Code>
      <Rule />
      {name}
    </span>
  );

  if (variant === "inline") {
    return <span className={cn("inline-flex items-center", className)}>{mark}</span>;
  }

  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4 border-b border-rule py-3",
        className,
      )}
    >
      {mark}
      {note ? (
        <span className="apparatus text-2 text-ink-4">{note}</span>
      ) : null}
    </div>
  );
}

/**
 * The separator, drawn rather than typed.
 *
 * A `/` or `·` is direction-neutral: in a mixed Arabic/Latin run the bidi
 * algorithm can move it to the wrong side of the item it separates, so the bar
 * reads as `SERVICES / 01` on the Arabic page. A 1px box cannot move.
 * `.rail-sep` in globals.css exists for the same reason.
 */
function Rule() {
  return (
    <span
      aria-hidden="true"
      className="inline-block h-[9px] w-px shrink-0 bg-rule"
    />
  );
}
