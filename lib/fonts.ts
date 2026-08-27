import {
  Archivo,
  Martian_Mono,
  Noto_Naskh_Arabic,
  IBM_Plex_Sans_Arabic,
} from "next/font/google";

/**
 * TWO FACES ON A LATIN PAGE, and that is the whole system: one grotesk doing
 * display AND body, one mono doing every label, code and figure. The display
 * voice is not a third face — it is Archivo at 800, uppercase, tracked in.
 *
 * `axes` lists only the non-wght axes. wght is always included for a variable
 * family, and passing `weight` alongside would pin the font to a static
 * instance — which, with the global `font-synthesis: none`, would render every
 * 800 heading at 400 with no error anywhere. Verify against the emitted
 * @font-face (`font-weight: 100 900`) rather than trusting this comment.
 *
 * Under `output: 'export'` these are downloaded at build and self-hosted; the
 * browser never contacts Google.
 */
export const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-archivo",
});

export const martian = Martian_Mono({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-martian",
});

/* ---------------------------------------------------------------------------
 * Arabic. No Google Fonts Arabic family exposes wdth or opsz, and there is no
 * Arabic monospace at all — so in Arabic the hierarchy comes from size, weight
 * and the ruled structure. Latin document codes stay in Martian Mono inside
 * <bdi dir="ltr">, which is why Martian ships on Arabic pages too.
 * ------------------------------------------------------------------------- */

/**
 * Display AND apparatus. The grotesk counterpart to Archivo — it carries the
 * same tonal shift Latin gets from uppercase 800.
 *
 * 700 IS LOAD-BEARING AND IS THE CEILING. `.display` asks for 800 in Latin;
 * `:lang(ar) .display` steps it down to 700 because Plex Arabic has no 800.
 * Without "700" in this list, `font-synthesis: none` renders Arabic headings
 * in the fallback sans — plausible-looking and wrong, the worst failure mode
 * on this site.
 */
export const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-plex-ar",
});

/** Body. Amiri is beautiful but weak at 15px on screen; Noto Naskh is the book face. */
export const naskh = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  display: "swap",
  variable: "--font-naskh",
});

export const latinFontVars = [archivo.variable, martian.variable].join(" ");

// Martian Mono is included in the Arabic set too: Latin document codes
// (CR numbers, +966…, § 04) appear on Arabic pages as well.
export const arabicFontVars = [
  plexArabic.variable,
  naskh.variable,
  martian.variable,
].join(" ");
