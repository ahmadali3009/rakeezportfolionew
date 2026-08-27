import { SITE } from "@/data/site";
import type { Dict } from "@/dictionaries/types";

/**
 * The bound-in reply card.
 *
 * The brief is hostile to floating buttons, and rightly — a green circle with a
 * glyph in it is the single most templated element on an agency site. The
 * client still needs a persistent WhatsApp affordance, so this is one, built as
 * part of the document rather than stuck on top of it: a small reply card
 * tipped into the back of the proof, ruled and set in apparatus type, with the
 * amber appearing once as a 2px mark along its head.
 *
 * No circle, no shadow, no radius, no pulse, no bounce, no "Chat with us!"
 * bubble, no close button that has to be remembered. It does not move, so there
 * is nothing for prefers-reduced-motion to disable.
 *
 * The accessible name is `cta.contactUs`, which exists in both dictionaries.
 * The mark is drawn here rather than imported, because the brief bans icon
 * libraries and emoji, and because one inline path costs less than a request.
 */
export function ReplyCard({ dict }: { dict: Dict }) {
  return (
    <a
      href={SITE.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className={
        "fixed bottom-0 end-0 z-40 inline-flex items-center gap-[9px] " +
        "border-s border-t border-rule bg-paper px-[14px] py-[10px] " +
        "border-t-2 border-t-mark " +
        "text-ink transition-colors hover:bg-field " +
        "print:hidden"
      }
    >
      {/* Decorative: the link already has a text label beside it. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-[15px] shrink-0"
        fill="currentColor"
      >
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.86 9.86 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.15.16-.29.18-.53.06-.25-.13-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.44.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.84-.2-.48-.4-.42-.55-.43h-.47c-.16 0-.43.06-.65.31-.22.24-.85.83-.85 2.03s.87 2.35.99 2.51c.12.17 1.72 2.62 4.15 3.67.58.25 1.03.4 1.39.51.58.19 1.11.16 1.53.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.17-.47-.29Z" />
      </svg>
      <span className="apparatus text-1 text-ink">{dict.cta.contactUs}</span>
    </a>
  );
}
