import { cn } from "@/lib/cn";
import styles from "./Marquee.module.css";

/**
 * A band of repeating marks that scrolls itself.
 *
 * Server component. There is no JavaScript in this feature at all — see the
 * header comment in Marquee.module.css for why that is load-bearing rather
 * than merely tidy.
 *
 * The track holds the run TWICE and translates by exactly -50%, so the loop is
 * seamless. The second copy is `aria-hidden` and its contents must be
 * decorative (alt=""), or a screen reader announces every mark twice.
 *
 * `data-motion` goes on the TRACK — the element that actually animates — and
 * never on a wrapper that also controls visibility. globals.css turns
 * `[data-motion]` into `animation: none; transform: none; opacity: 1` under
 * prefers-reduced-motion, which leaves the track at translateX(0): static,
 * complete, correct.
 */
export function Marquee({
  items,
  label,
  reverse = false,
  className,
}: {
  /** Rendered twice. Keep each item self-contained; it has no key of its own. */
  items: ReadonlyArray<React.ReactNode>;
  /** Announced to screen readers in place of the visual row. Translated. */
  label: string;
  reverse?: boolean;
  className?: string;
}) {
  return (
    <div className={cn(styles.wrap, className)} role="group" aria-label={label}>
      <div className={cn(styles.track, reverse && styles.reverse)} data-motion>
        <Run items={items} />
        {/* The seam copy. Hidden from the accessibility tree; the visible row
            above it is what `aria-label` on the wrapper describes. */}
        <Run items={items} aria-hidden="true" />
      </div>
    </div>
  );
}

function Run({
  items,
  ...rest
}: { items: ReadonlyArray<React.ReactNode> } & React.ComponentPropsWithoutRef<"ul">) {
  return (
    <ul className={styles.run} {...rest}>
      {items.map((item, i) => (
        <li key={i} className={styles.item}>
          <span className={styles.body}>{item}</span>
          <span aria-hidden="true" className={styles.tick} />
        </li>
      ))}
    </ul>
  );
}
