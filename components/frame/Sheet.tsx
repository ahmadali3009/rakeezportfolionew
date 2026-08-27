import { cn } from "@/lib/cn";

/**
 * The measure. A 12-column text field with the 170px rail standing outside it
 * as a thirteenth track — see the frame block in globals.css for the named
 * lines (`rail`, `c1`..`c12`, `edge`).
 *
 * Sections place their children with `grid-column: c9 / edge` and similar.
 * Named grid lines flip natively under `dir="rtl"`, so nothing that uses this
 * needs a direction branch, and nothing may add one.
 */
export function Sheet({
  as: As = "div",
  className,
  children,
  ...rest
}: React.ComponentPropsWithoutRef<"div"> & {
  as?: "div" | "section" | "header" | "footer" | "nav";
}) {
  return (
    <As className={cn("sheet", className)} {...rest}>
      {children}
    </As>
  );
}
