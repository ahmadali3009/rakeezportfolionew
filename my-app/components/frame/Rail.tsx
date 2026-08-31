import { Fragment } from "react";
import { cn } from "@/lib/cn";

/**
 * The document's margin. Above the galley breakpoint this sits in the 170px
 * rail track with a hairline on its inline-end edge; below it the track is zero
 * and the same DOM re-flows above the section as a horizontal strip.
 *
 * One DOM instance, re-placed by CSS — rendering a desktop copy and a mobile
 * copy would read the apparatus twice to a screen reader.
 *
 * Items are joined by drawn 1px rules, never a `·`. A middle dot is
 * direction-neutral: in a mixed Arabic/Latin strip the bidi algorithm can move
 * it to the wrong side of the item it separates. A 1px box cannot move.
 *
 * Only apparatus that is factually true belongs here — an imprint, a dateline,
 * a register, a signature. It is not a place to put decoration.
 */
export function Rail({
  items,
  className,
  ...rest
}: Omit<React.ComponentPropsWithoutRef<"div">, "children"> & {
  items: ReadonlyArray<React.ReactNode>;
}) {
  const visible = items.filter(Boolean);

  return (
    <div className={cn("rail", className)} {...rest}>
      {visible.map((item, i) => (
        <Fragment key={i}>
          {i > 0 && <span className="rail-sep" aria-hidden="true" />}
          <div>{item}</div>
        </Fragment>
      ))}
    </div>
  );
}
