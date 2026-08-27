import {
  Fraunces,
  Archivo,
  Martian_Mono,
  Amiri,
  Noto_Naskh_Arabic,
  IBM_Plex_Sans_Arabic,
} from "next/font/google";

/**
 * Galley Proof carries hierarchy on the WIDTH and OPTICAL SIZE axes, not on weight.
 * `axes` lists only the non-wght axes — wght is always included, and passing
 * `weight` alongside would pin the font to a static instance and flatten the design.
 *
 * Under `output: 'export'` these are downloaded at build and self-hosted; the
 * browser never contacts Google.
 */
export const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
  // Italic is a separate file on Google Fonts and must be requested explicitly.
  // Without it, `font-synthesis: none` renders the hero's italic line as roman
  // and the emphasis disappears silently.
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-fraunces",
});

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
 * Arabic monospace at all — so in Arabic the hierarchy comes from size, from the
 * Amiri/Noto-Naskh contrast, and from the ruled structure. Latin document codes
 * stay in Martian Mono inside <bdi dir="ltr">.
 * ------------------------------------------------------------------------- */

/** Display: a Būlāq naskh revival — the editorial counterpart to Fraunces. */
export const amiri = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"], // static family: weight is required here
  display: "swap",
  variable: "--font-amiri",
});

/** Body: Amiri is beautiful but weak at 15px on screen; Noto Naskh is the book face. */
export const naskh = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  display: "swap",
  variable: "--font-naskh",
});

/** Grotesk substitute for figures and index titles. */
export const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-plex-ar",
});

export const latinFontVars = [
  fraunces.variable,
  archivo.variable,
  martian.variable,
].join(" ");

// Martian Mono is included in the Arabic set too: Latin document codes
// (SVC · WEB, CR numbers, +966…) appear on Arabic pages as well.
export const arabicFontVars = [
  amiri.variable,
  naskh.variable,
  plexArabic.variable,
  martian.variable,
].join(" ");
