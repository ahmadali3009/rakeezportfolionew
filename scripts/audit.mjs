/**
 * Design-brief linter. Run with `node scripts/audit.mjs`.
 *
 * The Rakeez brief has rules that a type-checker cannot see: no physical
 * direction properties (they silently break RTL), no emoji as UI, no banned
 * marketing verbs, and translated apparatus must not be set in a Latin-only
 * monospace. Each of those has shipped on the old site at least once.
 *
 * Exit code 1 on any ERROR so it can gate a build.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, extname } from "node:path";

const ROOT = process.cwd();
const SRC_DIRS = ["app", "components", "lib", "data"];

const findings = [];
const add = (level, file, line, rule, detail) =>
  findings.push({ level, file, line, rule, detail });

function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) walk(p, out);
    else if ([".ts", ".tsx", ".css"].includes(extname(p))) out.push(p);
  }
  return out;
}

const files = SRC_DIRS.flatMap((d) => {
  try { return walk(join(ROOT, d)); } catch { return []; }
});

/* ------------------------------------------------------------------ *
 * 1. Physical direction properties — the #1 mechanical RTL failure.
 * ------------------------------------------------------------------ */
const PHYSICAL = [
  [/(?<![\w-])(ml|mr|pl|pr)-(?![\w]*\()[\w./[\]-]+/g, "use ms-/me-/ps-/pe-"],
  [/(?<![\w-])(left|right)-[\w./[\]-]+/g, "use start-/end-"],
  [/(?<![\w-])text-(left|right)(?![\w-])/g, "use text-start/text-end"],
  [/(?<![\w-])(border|rounded)-(l|r)(?![\w-])/g, "use -s/-e logical variants"],
  [/(?<![\w-])(margin|padding)-(left|right)\b/g, "use -inline-start/-inline-end"],
  [/(?<![\w-])(?<!inset-)\b(left|right)\s*:/g, "use inset-inline-start/end"],
];

/* Tailwind's own arbitrary-value and data-attr syntax produces false hits. */
const PHYSICAL_EXEMPT = /translate|scale-x|border-r-0\b|gradient-to-(l|r)\b/;

/* ------------------------------------------------------------------ *
 * 2. Banned copy (design skill, Rule 0).
 * ------------------------------------------------------------------ */
const BANNED_COPY = [
  /\bElevate\b/i, /\bSeamlessly\b/i, /\bUnlock\b/i,
  /take your .{1,24} to the next level/i,
  /in today'?s fast-paced world/i,
];

/* ------------------------------------------------------------------ *
 * 3. Emoji used as UI (the old site used 📍 as a contact icon).
 * ------------------------------------------------------------------ */
const EMOJI = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/u;

/* ------------------------------------------------------------------ *
 * 3b. The hairline system's own rules.
 *
 * This design has no rounded corners, no shadows, and one easing curve.
 * Those are not stylistic preferences that a future edit can quietly
 * relax — they are the entire difference between this page and the
 * default component-library look the client rebuilt the site to escape.
 * A type-checker cannot see any of them, so they live here.
 * ------------------------------------------------------------------ */
const SYSTEM = [
  [/(?<![\w-])rounded(?![\w-])|(?<![\w-])rounded-[\w[\]./-]+|border-radius\s*:(?!\s*0)/g,
    "zero radius is a hard rule — nothing on this site is rounded"],
  [/(?<![\w-])shadow-(?!none)[\w[\]./-]+|box-shadow\s*:(?!\s*none)/g,
    "no shadows — depth is carried by hairlines, not elevation"],
  [/cubic-bezier\((?!\s*0?\.16\s*,\s*1\s*,\s*0?\.3\s*,\s*1\s*\))/g,
    "one easing curve site-wide: var(--ease)"],
];

/* Identifiers from the design system this replaced. Left in place they get
   copied forward by pattern-matching and quietly resurrect a dead system. */
const DEAD = [
  [/\bFraunces\b|--font-fraunces/g, "Fraunces was removed; display is Archivo via .display"],
  [/"opsz"|"WONK"|"SOFT"/g, "Archivo carries no opsz/WONK/SOFT — the request is inert, but a stray \"wght\" beside it outranks every font-weight utility"],
  [/(?<![\w-])set-ital(?![\w-])/g, "set-ital was removed with Fraunces italic"],
  [/\bSignature\b/g, "Signature was replaced by Eyebrow"],
];

/* Every in-page link must go through anchor(), which is typed against
   SectionId. A bare href="#..." goes dead silently on a rename — which is
   exactly how the hero's #portfolio link would have broken. */
const BARE_ANCHOR = /href=["'`]#/g;

/* Colour belongs to the token layer. A raw hex in a component is how
   #fcc817 ends up as text somewhere it measures 1.47:1. */
const RAW_HEX = /#[0-9a-fA-F]{6}(?![0-9a-fA-F])/g;

/**
 * Blank every comment span, preserving line and column offsets so reported
 * line numbers stay true.
 *
 * The previous version skipped only lines whose FIRST character was `*` or
 * `//`, which meant a rule fired on any continuation line of a block comment.
 * That matters more now than it did: several of these checks look for the
 * names of the design system this one replaced, and the comments explaining
 * why those names are gone are exactly the text that must be allowed to
 * mention them. A linter that forbids describing its own history produces
 * undocumented code.
 *
 * String literals are stepped over, not blanked — `href="#..."` and a
 * `cubic-bezier(...)` inside a template literal must still be caught, and it
 * also stops `https://` being read as a line comment.
 */
function blankComments(text) {
  const out = text.split("");
  let i = 0;
  const n = text.length;
  let block = false;
  let lineC = false;
  let str = null;

  while (i < n) {
    const c = text[i];
    const d = text[i + 1];

    if (block) {
      if (c === "*" && d === "/") { out[i] = out[i + 1] = " "; i += 2; block = false; continue; }
      if (c !== "\n") out[i] = " ";
      i++; continue;
    }
    if (lineC) {
      if (c === "\n") { lineC = false; i++; continue; }
      out[i] = " "; i++; continue;
    }
    if (str) {
      if (c === "\\") { i += 2; continue; }
      if (c === str) str = null;
      i++; continue;
    }
    if (c === "/" && d === "*") { out[i] = out[i + 1] = " "; i += 2; block = true; continue; }
    if (c === "/" && d === "/") { out[i] = out[i + 1] = " "; i += 2; lineC = true; continue; }
    if (c === '"' || c === "'" || c === "`") { str = c; i++; continue; }
    i++;
  }
  return out.join("");
}

for (const abs of files) {
  const file = relative(ROOT, abs).split("\\").join("/");
  const text = readFileSync(abs, "utf8");
  const lines = blankComments(text).split("\n");
  const original = text.split("\n");

  lines.forEach((raw, i) => {
    const n = i + 1;
    const line = (original[i] ?? raw).trim();
    if (!raw.trim()) return;

    for (const [re, hint] of PHYSICAL) {
      re.lastIndex = 0;
      for (const m of raw.matchAll(re)) {
        if (PHYSICAL_EXEMPT.test(m[0])) continue;
        add("ERROR", file, n, "rtl/physical-property", `"${m[0]}" — ${hint}`);
      }
    }

    for (const re of BANNED_COPY)
      if (re.test(raw)) add("ERROR", file, n, "copy/banned-phrase", line.slice(0, 90));

    if (EMOJI.test(raw) && !file.endsWith("audit.mjs"))
      add("WARN", file, n, "ui/emoji", line.slice(0, 90));

    /* Translated apparatus in Martian Mono renders as fallback in Arabic —
       globals.css deliberately does NOT remap --f-mono under :lang(ar).
       font-mono is only correct for Latin codes, which belong in <Code>.

       ERROR, not WARN: this was the single most widespread defect across the
       three source charters, and a warning did not stop it recurring. */
    if (/\bfont-mono\b/.test(raw) && !/Code\.tsx/.test(file) && extname(abs) !== ".css")
      add("ERROR", file, n, "i18n/mono-apparatus",
        "font-mono is Latin-only; use font-label for translated text, <Code> for codes");

    /* --- the hairline system's own rules --------------------------- */

    for (const [re, hint] of SYSTEM) {
      re.lastIndex = 0;
      for (const m of raw.matchAll(re))
        add("ERROR", file, n, "system/house-style", `"${m[0].slice(0, 40)}" — ${hint}`);
    }

    for (const [re, hint] of DEAD) {
      re.lastIndex = 0;
      for (const m of raw.matchAll(re))
        add("ERROR", file, n, "system/dead-identifier", `"${m[0]}" — ${hint}`);
    }

    /* globals.css owns .hover-line and the frame; the sheet's own utility
       classes are allowed to name themselves. Only lib/anchor.ts may write a
       fragment literal. */
    if (BARE_ANCHOR.test(raw) && !file.endsWith("lib/anchor.ts")) {
      BARE_ANCHOR.lastIndex = 0;
      add("ERROR", file, n, "nav/bare-anchor",
        'use anchor(id) — a literal href="#..." is not checked against SectionId');
    }
    BARE_ANCHOR.lastIndex = 0;

    /* The token layer is globals.css and the two module files that
       deliberately re-ground a subtree (contact's accent, the footer band). */
    const GROUNDS = /globals\.css$|Contact\.module\.css$|Bands\.module\.css$/;
    if (extname(abs) !== ".css" || !GROUNDS.test(file)) {
      RAW_HEX.lastIndex = 0;
      for (const m of raw.matchAll(RAW_HEX))
        add("ERROR", file, n, "system/raw-colour",
          `"${m[0]}" — colour belongs to the token layer, not a component`);
    }
  });
}

/* ------------------------------------------------------------------ *
 * 4. Dictionary key parity — a missing key renders as a raw key string,
 *    which is exactly what shipped on the live English site.
 * ------------------------------------------------------------------ */
function keysOf(o, prefix = "", out = []) {
  for (const [k, v] of Object.entries(o)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (Array.isArray(v)) out.push(`${key}[${v.length}]`);
    else if (v && typeof v === "object") keysOf(v, key, out);
    else out.push(key);
  }
  return out;
}

try {
  const en = JSON.parse(readFileSync(join(ROOT, "dictionaries/en.json"), "utf8"));
  const ar = JSON.parse(readFileSync(join(ROOT, "dictionaries/ar.json"), "utf8"));
  const a = new Set(keysOf(en)), b = new Set(keysOf(ar));
  for (const k of a) if (!b.has(k)) add("ERROR", "dictionaries/ar.json", 0, "i18n/missing-key", k);
  for (const k of b) if (!a.has(k)) add("ERROR", "dictionaries/en.json", 0, "i18n/missing-key", k);

  /* Untranslated: identical non-trivial strings usually mean a copy-paste. */
  const flat = (o, p = "", m = {}) => {
    for (const [k, v] of Object.entries(o)) {
      const key = p ? `${p}.${k}` : k;
      if (v && typeof v === "object") flat(v, key, m);
      else if (typeof v === "string") m[key] = v;
    }
    return m;
  };
  const fe = flat(en), fa = flat(ar);
  for (const [k, v] of Object.entries(fe))
    if (fa[k] === v && v.length > 12 && /[A-Za-z]{4}/.test(v) && !/^https?:|@|\{\{/.test(v))
      add("WARN", "dictionaries/ar.json", 0, "i18n/untranslated", `${k} = "${v.slice(0, 50)}"`);
} catch (e) {
  add("ERROR", "dictionaries", 0, "i18n/unreadable", String(e.message));
}

/* ------------------------------------------------------------------ */
const errors = findings.filter((f) => f.level === "ERROR");
const warns = findings.filter((f) => f.level === "WARN");

const show = (list) => {
  const byRule = {};
  for (const f of list) (byRule[f.rule] ??= []).push(f);
  for (const [rule, items] of Object.entries(byRule)) {
    console.log(`\n  ${rule}  (${items.length})`);
    for (const f of items.slice(0, 12))
      console.log(`    ${f.file}${f.line ? ":" + f.line : ""}  ${f.detail}`);
    if (items.length > 12) console.log(`    … ${items.length - 12} more`);
  }
};

console.log(`\nDESIGN AUDIT — ${files.length} source files\n${"=".repeat(52)}`);
if (errors.length) { console.log(`\nERRORS (${errors.length})`); show(errors); }
if (warns.length) { console.log(`\nWARNINGS (${warns.length})`); show(warns); }
if (!findings.length) console.log("\n  clean\n");
console.log(`\n${"=".repeat(52)}\n${errors.length} error(s), ${warns.length} warning(s)\n`);

process.exit(errors.length ? 1 : 0);
