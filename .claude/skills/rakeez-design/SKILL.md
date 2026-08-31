---
name: rakeez-design
description: Design rules and the visual system for the Rakeez Solutions site rebuild. Load BEFORE writing or editing any UI - a page, section, component, layout, style, animation, or theme - in this repo. Triggers on "build the hero", "add a section", "style this", "make it look better", "dark mode", "animation", "shadcn", "Framer Motion", "Aceternity", "Magic UI", or any request that produces markup or CSS here.
---

# Rakeez design system

The client rebuilt this site specifically to escape a templated, AI-generated look.
A correct implementation in the default style is a **failed** deliverable.

## Rule 0 - do not ship the house style

Before writing markup, check the plan against this list. If any item matches, change it.

**Banned layout moves**
- Centered hero -> three identical feature cards -> testimonials -> CTA band, in that order
- Every section using the same rhythm: centered eyebrow, centered H2, centered subtitle, grid
- Uniform card grids where every card is the same size, shape and weight
- An accent bar or rail down the left edge of a rounded card
- `rounded-lg` (or one radius) applied to everything
- Emoji used as section markers or bullet icons
- Numbered markers (01 / 02 / 03) on content that is not actually a sequence

  **The one exception, and it is the only one:** the six section eyebrow bars
  (`01 / ABOUT`, `02 / SERVICES` … `06 / CONTACT`). The document *is* a
  sequence — one page read top to bottom, with an ordered nav and a running
  guide word — and `data/sections.ts` has encoded that claim since the first
  build. Numbers appear there and **nowhere else on the site**. In particular
  the seven services carry mnemonic codes (`SVC·WEB`, `SVC·SFT`) rather than
  ordinals, because seven equally-offered services are not ranked; the six
  why-us cells carry nothing; and the timeline is numbered by its own years.
  Do not "fix" the eyebrow bars to match the ban, and do not extend them.

**Banned aesthetics**
- Purple-to-blue gradient hero on white
- Warm cream `#F4F1EA` ground with a serif display and a terracotta accent
- Near-black with a lone acid-green pop
- Inter or Space Grotesk as the display face

**Banned copy**
- "Elevate", "Seamlessly", "Unlock", "Take your X to the next level", "In today's fast-paced world"
- Use the real copy from the old site's translation files instead of writing new marketing filler.

**Do instead**
- Vary the layout language between sections: asymmetric grids, full-bleed bands, editorial
  two-column splits, oversized type, off-grid elements. Adjacent sections should not look
  like siblings.
- Spend boldness in one place per section and keep everything around it quiet.
- Let structure encode meaning: number the timeline (it is a real sequence), not the services.

## Tokens

**`app/globals.css` is the source of truth.** The table below mirrors it; if the two ever
disagree, the stylesheet is right and this file is stale. Every value there carries a measured
contrast ratio in a comment, and several record a value that failed.

Two grounds, one accent. The "band" is simply whichever ground the page is not standing on,
which is why band-bg in light equals paper in dark. Both light and dark are required - design
them, do not invert one into the other. System is a real third state.

| Token | Light | Dark | |
|---|---|---|---|
| `--paper` | `#faf8f2` | `#131210` | ground |
| `--ink` | `#141310` | `#efece7` | 17.5 / 15.9 |
| `--ink-2` | `#534f46` | `#beb9ac` | 7.7 / 9.6 |
| `--ink-3` | `#68645a` | `#948f84` | 5.6 / 5.8 |
| `--ink-4` | `#757166` | `#868074` | 4.6 / 4.8 |
| `--rule` | `#dfdacd` | `#37352f` | hairlines |
| `--mark` | `#fcc817` | `#fcc817` | **fill only** |
| `--mark-fg` | `#141310` | `#141310` | what sits on `--mark` |
| `--amber` | `#856600` | `#fcc817` | accent **text** |

`--mark` is the Rakeez logo yellow. **It measures 1.47:1 on light paper and can never be text
there** - it is a GROUND (the whole contact section) and a STROKE (ticks, hover fills, rules).
Accent text goes through `--amber`, which is theme-aware. Near-black on `#fcc817` is 11.87:1 in
both themes, which makes the accent section the highest-contrast surface on the site.

Neutrals sit at hue 40-46 so the page is one family with the logo - never pure `#808080` greys.

Zero border-radius and zero shadows, everywhere. Structure is carried by 1px hairlines on a
full-bleed 12-column grid. One easing curve site-wide: `var(--ease)`.
`my-app/scripts/audit.mjs` enforces all of the above and fails the build.

## Type

**Two faces on a Latin page, not three.** Archivo carries display AND body; Martian Mono carries
every label, code and figure. The display voice is not a separate face - it is the same grotesk
at 800, uppercase, `-0.04em`, `line-height: 0.86`, via the `.display` class.

The system is one opposition: **tight-and-huge against loose-and-tiny**. `.display` tracks in at
`-0.04em`; `.apparatus` tracks out at `+0.12em` at 11.5px. A half-measure on either reads as
neither.

- Sizes are fluid clamps, `--text-1` … `--text-8`. **Eight steps, and eight is the count** -
  `lib/cn.ts` registers exactly those with tailwind-merge, and a ninth would fall into the
  colour group and be silently dropped.
- `font-synthesis: none` is global. An unloaded weight renders as the *fallback face*, not a
  synthesised one - plausible-looking and wrong. Check computed `font-weight`, never assume.
- Arabic: display is IBM Plex Sans Arabic at **700** (its ceiling, where Latin is 800); body is
  Noto Naskh. `--ls-display` goes to **0** - negative tracking crushes joined letterforms.
- `--f-mono` is deliberately NOT remapped for Arabic. Translated text uses `.apparatus`
  (`--f-label`); Latin codes use `<Code>`. Putting `font-mono` on translated text is an
  audit ERROR.

## Bilingual (EN + AR, RTL)

Arabic ships alongside English, so every layout must be direction-agnostic from the start.

- Use logical properties only: `ms-*` / `me-*` / `ps-*` / `pe-*` / `start-*` / `end-*` /
  `text-start` / `border-s`. Never `ml-*`, `mr-*`, `left-*`, `right-*`, `text-left`.
- Directional icons (arrows, chevrons) flip with `rtl:-scale-x-100`.
- Set an Arabic display/body face and let it override the Latin stack under `[lang="ar"]`.
- Numbers, dates and prices need Arabic-Indic digit handling where the old site had it.
- Test every section in `dir="rtl"` before calling it done.

## Motion

**CSS only. There is no motion library in this build and none should be added.** Scattered
animation is itself a tell of generated design; restraint is what reads as expensive.

The whole document spends motion three times: the hero's lines rise once on load, and the two
marquee bands run continuously. Everything else is an interaction response (hover, focus) at
200ms. One easing curve, `var(--ease)` - the audit errors on any other `cubic-bezier`.

**NEVER GATE CONTENT ON AN INTERSECTIONOBSERVER.** This is not a style preference. A scroll
reveal that failed to fire once hid whole sections of this site in production, and three
modules still carried warnings about it. The rule that prevents recurrence:

> The rest state must BE the visible state. A class may start at `opacity: 1` and be animated
> *from* 0 by a keyframe; it may never sit at `opacity: 0` waiting for JavaScript to release it.

The marquee is the model - it has no gate at all, so with JS dead, hydration failed, or
`prefers-reduced-motion` on, it renders a complete static row. Decoration may depend on an
observer. Content may not.

Always honour `prefers-reduced-motion`; `globals.css` disables everything carrying
`data-motion` in one query, so put that attribute on the animated element and nowhere else.

## Accessibility floor

Visible keyboard focus on every interactive element, 4.5:1 contrast for body text in both
modes, real `<button>` / `<a>` semantics, and alt text on every image.
