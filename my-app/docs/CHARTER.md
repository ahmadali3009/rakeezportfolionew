# The Rakeez charter

The binding layout spec. Read alongside `.claude/skills/rakeez-design/SKILL.md`
and `app/globals.css`, which is the source of truth for every token.

This document was rewritten when the site moved from the **Galley Proof**
system (warm paper, Fraunces serif display, a roaming `§` signature, a centred
1180px measure) to the **hairline grid** below. The previous charter is in git
history at `12be089`. Nothing here describes a system that no longer ships —
if you find a rule the code contradicts, one of the two is a bug, and this
file is not automatically the innocent party.

---

## 1. Concept

Two grounds, one accent, and hairlines for structure.

The system has exactly **two grounds** — warm near-white `#faf8f2` and warm
near-black `#131210`. The "band" is whichever ground the page is not currently
standing on, which is why `--band-bg` in light equals `--paper` in dark. Every
neutral sits at hue 40–46 so the whole page is one family with the logo; there
is no neutral grey anywhere.

Structure is carried by **1px hairlines on a full-bleed 12-column grid**. There
are no rounded corners, no shadows, no elevated surfaces and no cards. Depth is
not simulated; boundaries are drawn.

### The anti-sibling contract

Six body sections is few enough that the rhythm reads as discipline rather than
as a filing cabinet — that is why the document was cut from eleven. But six is
still enough to drone, so:

> **No two adjacent sections may share their GEOMETRY.**

Geometry means the arrangement, not the palette. The palette is deliberately
near-constant; all the variation is structural. The running order and its
shapes:

| | Section | Geometry |
|---|---|---|
| — | `hero` | three rows, middle takes the slack, strip pinned to the fold |
| ┄ | *tech band* | marquee |
| 01 | `about` | 7/5 split · figure line on one rule · hairline cell lattice · year strip |
| 02 | `services` | seven full-width hoverable rows |
| ┄ | *client band* | marquee, opposed direction |
| 03 | `portfolio` | six plates, six spans, six ratios, three offsets |
| 04 | `pricing` | three columns of unequal width, one inverted |
| 05 | `faq` | paired two-column transcript |
| 06 | `contact` | full-bleed accent ground |
| — | `footer` | inverted band, four decks, guillotined trim |

**The known collision risk:** `services`, `faq` and `pricing` are all
rule-separated vertical lists. They are kept apart by `portfolio` and by being
three genuinely different objects — a hoverable row with a code and an arrow, a
question/answer pair sharing a row, and three unequal columns. If a shared
`<RuledRow>` component ever appears, they will start to rhyme. Flagged for the
builder, as it was in the previous charter.

---

## 2. Global build rules

Non-negotiable. `scripts/audit.mjs` mechanically enforces 1, 2, 3, 6, 7 and 9
and fails the build; the rest are review items.

1. **LOGICAL PROPERTIES ONLY.** `ms/me/ps/pe/start/end/text-start/border-s`.
   No `ml/mr/left/right/text-left`. The one permitted physical value is
   `translateX` on an arrow, which must then be mirrored under
   `html[dir="rtl"]` because the glyph itself is flipped by bidi.

2. **ZERO RADIUS, ZERO SHADOW.** Nothing on this site is rounded and nothing
   is elevated. This is the single largest difference between this page and
   the default component-library look the client rebuilt the site to escape.

3. **ONE EASING CURVE.** `var(--ease)` — `cubic-bezier(.16, 1, .3, 1)`.
   A second curve makes motion read as assembled from parts.

4. **FIGURES ARE ISOLATED.** Every numeral, code, price, year, percentage and
   Latin token adjacent to Arabic goes through `components/type/Code.tsx`
   (`<bdi dir="ltr">` + mono + tabular-nums). An un-isolated Latin run in an
   RTL paragraph is reordered by the bidi algorithm into something that reads
   plausibly and is wrong — worse than rendering broken. Western digits
   site-wide, per `lib/digits.ts`.

5. **TRANSLATED APPARATUS USES `.apparatus`, NEVER `font-mono`.**
   `globals.css` remaps `--f-label` under `:root:lang(ar)`; it deliberately
   does **not** remap `--f-mono`, because no Arabic monospace exists on Google
   Fonts. This was the most widespread defect in the previous build and is now
   an audit ERROR rather than a warning.

6. **THE ACCENT IS A GROUND, NOT INK.** `--mark` (`#fcc817`) measures **1.47:1**
   on light paper and may never be text or a focus ring there. It is a fill,
   a stroke, and the ground of one section. Accent text is `--amber`. Anything
   sitting on `--mark` uses `--mark-fg`, which is near-black in both themes.
   Raw hex in a component is an audit ERROR; colour belongs to the token layer.

7. **IN-PAGE LINKS GO THROUGH `anchor()`.** A literal `href="#..."` is not
   checked against `SectionId` and goes dead silently on a rename.

8. **NEUTRAL SEPARATORS ARE ELEMENTS.** `·` and `/` are banned as separators:
   a direction-neutral glyph jumps to the wrong side of the item it separates
   in a mixed Arabic/Latin run. Every separator is a drawn 1px box.

9. **ALT TEXT COMES FROM THE DICTIONARY**, never a Latin filename. Portfolio
   plates use `projects.*.description`. The client marks and the technology
   logos are decorative and take `alt=""` — for the client marks this is also
   a factual necessity, since `data/clients.ts` has `name: null` on all seven
   pending clearance and inventing names would be worse than decorative.

10. **THE EYEBROW BAR REPLACED THE `§` SIGNATURE.**
    The old rule forbade a section mark from ever sitting above a heading,
    because "that position IS an eyebrow", and mitigated a repeated mark by
    moving it somewhere new in every section.

    That mitigation existed because the `§` carried **no information** beyond
    "this is a section". The bar carries three fields — number, name, and a
    factual descriptor from `dict.sectionNotes` — and **no two bars carry the
    same content**. Varying content with a constant position is a stronger
    anti-sibling guarantee than varying position with constant content was.

    Both fields must differ from each other, too: `ar` originally read
    `من نحن / من نحن` because the note duplicated the name, which defeats the
    entire justification. Check both locales.

11. **NUMBERS APPEAR IN THE SIX EYEBROW BARS AND NOWHERE ELSE.**
    `SKILL.md` bans numbered markers on content that is not a sequence and
    names services as the counterexample. The document *is* a sequence, so the
    bars are numbered 01–06. The seven services carry mnemonic codes
    (`SVC·WEB`), the six why-us cells carry nothing, and the timeline is
    numbered by its own years. Hero is `00` and footer `07` for the guide word,
    but neither prints a bar — front matter and colophon are not chapters.

12. **NEVER GATE CONTENT ON AN INTERSECTIONOBSERVER.**
    A scroll reveal that failed to fire once hid whole sections of this site in
    production. The rest state must BE the visible state: a class may start at
    `opacity: 1` and be animated *from* 0 by a keyframe, but may never sit at
    `opacity: 0` waiting for JavaScript. Decoration may depend on an observer;
    content may not. **`GuideWord` holds the only observer left in the build,
    and it gates nothing.**

---

## 3. Countable audits

Checkable at review. If a number here is wrong, either the code drifted or this
list did.

- **Body sections: six.** Bars 01–06.
- **Ground changes: two** — `contact` (brand yellow) and `footer` (inverted
  band). Pricing deliberately does *not* change ground; a third would leave the
  accent section nothing to land against.
- **The accent as a section ground: exactly once** (`contact`), and it is the
  last thing before the footer.
- **Marquees: two**, opposed in direction so they do not read as one object
  repeated, and placed between the three longest sections.
- **Motion: three moments** — the hero's staggered rise on load, and the two
  bands. Everything else is an interaction response.
- **IntersectionObservers: one** (`GuideWord`), gating nothing.
- **Client components: four** — `NavBar`, `GuideWord`, `ThemeInk`, and
  Contact's `Coupon`/`MapPlate`. Every `index.tsx` is a server component.
- **Rotations: zero. Fully enclosed rounded rectangles: zero. Shadows: zero.**
- **Fonts on a Latin page: two** (Archivo, Martian Mono). On an Arabic page:
  three (IBM Plex Sans Arabic, Noto Naskh, Martian Mono for Latin codes).
- **Drop caps: zero.** They went with the serif.

---

## 4. The frame

`app/globals.css`, `@layer components`.

`.sheet` is a full-bleed 13-track grid: `--rail` as a margin track, then twelve
columns, with fourteen named lines (`rail`, `c1`…`c12`, `edge`). Named lines
flip natively under RTL, so **nothing compensates for direction and nothing
may**.

- The gutter is `padding-inline: var(--edge)`, never margin — `.bleed` resolves
  its offset against this box.
- `.bleed` and `.overrun-end` cancel that padding. **They must not use `100vw`:**
  `scrollbar-gutter: stable` makes `100vw` wider than the layout viewport, and
  `body { overflow-x: clip }` then guillotines the end of every full-bleed
  hairline and throws the marquee seam off by the scrollbar width.
- **CSS Modules hash custom idents.** A module may never write `grid-column: c1 / c7`
  — it compiles to hashed names the frame has never heard of and falls back to
  `auto` silently. Modules use line NUMBERS: `1 = rail`, `k+1 = c<k>`,
  `14 = edge`. Named lines appear only as Tailwind arbitrary properties in JSX.
- Below `--breakpoint-galley` (61.25rem / 980px) the rail collapses to zero.

**Re-grounding a subtree** (contact's accent, the footer band) is done by
redefining the semantic tokens on the container — `--paper`, `--ink`, `--rule`,
`--amber`, `--focus` — not by overriding colours per element. Shared components
then resolve correctly with no knowledge that they are on a different ground,
and no `on-band` variant of each one has to be written and kept in sync.

---

## 5. Coupling points

Section identity is written in more places than is obvious. Most are now
type-checked; these are the ones to know.

| Thing | Guarded by |
|---|---|
| `SectionId` | `keyof Dict["sections"]`, inferred from `en.json` |
| `LANDMARKS` | `as const satisfies ReadonlyArray<Landmark>` |
| Printed numbers | `SIG`, a **total** `Record<SectionId, number>` — no `??` fallback, ever |
| In-page links | `anchor(id: SectionId)` |
| Nav targets | `TARGET` and `NAV_TARGET`, both `satisfies Record<NavId, SectionId>` — **two byte-identical maps, both must be edited** |
| en/ar parity | `dictionaries/ar.ts` (`const dict: Dict = ar`) + `audit.mjs`, which compares array LENGTHS too |

`next build` runs a full typecheck, so all of the above are hard CI gates.
The only CI steps are `npm run build` and `node scripts/audit.mjs`.

**Not machine-checked:** this file. The adjacency table in §1 and the counts in
§3 go stale silently.
