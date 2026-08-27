# Rakeez — Section Charter (Galley Proof)

> Synthesized from three independently-authored charters scored by three judges
> (anti-generic / metaphor+buildability / bilingual+a11y). This is the binding
> layout spec for every section. Read alongside `.claude/skills/rakeez-design/SKILL.md`
> and `app/globals.css`.

## Concept

The site is one galley proof of one printed document, read straight through from running head to colophon — so each section is assigned a different PART of a printed book rather than a different card treatment, and the 170px --rail is the document's margin, carrying only apparatus that is factually true (imprint, dateline, marginal notes, register, guide word). The contract that stops thirteen parts becoming thirteen siblings is four tracked variables — GROUND, MEASURE, AXIS, MARGIN-RELATIONSHIP — of which no two adjacent sections may share more than two; GROUND is deliberately near-constant (it is one sheet of paper, and it changes exactly twice, at pricing and the footer, both load-bearing), so the anti-sibling work is carried by the other three, and MARGIN-RELATIONSHIP is enumerated and tracked explicitly: rail loaded / rail empty / fore-edge / no rail / full-bleed / off-grid. Motion has exactly two verbs, RULING (a hairline drawn) and IMPRESSION (a plate landing), spent four times in the whole document with six sections at absolute zero, so no two ruled moments are ever adjacent. Everything builds on one frame class, and the global budgets are checkable at review: drop caps exactly twice, exactly two amber-free sections placed so the band's amber lands as an event, one overrun-the-trim in the entire document, zero rotations, and a § signature that never occupies the same position twice running and never sits above a heading.

## Adjacency check

WALK OF THE RUNNING ORDER. Six pairs were at real risk and each was changed; two non-adjacent rhymes were also killed because they would have turned a device into a house style.

1 header → 2 hero. Passed. 11px chrome to 138px display across one solid --ink rule, with no eyebrow, badge or label between them. The header's only large element (the wordmark) is in the rail track; the hero's rail carries text-1 apparatus, so the margin is used for opposite purposes on either side of the rule.

2 hero → 3 technologies. CHANGED. Both would have opened as "big statement at the top of the page". Technologies was stripped of any heading block entirely — its title is cell 0 of the logo row — and compressed into a 128px full-bleed band with a DELIBERATELY EMPTY rail, sitting against the hero's 100svh of air and loaded rail. Air versus compression, loaded margin versus empty margin, display versus text-6.

3 technologies → 4 services. CHANGED, and this was the worst offender: both are hairline-divided runs of content. Three separate fixes. (a) Technologies is full-bleed with an empty rail; services is inside the sheet with a fully loaded rail. (b) Technologies' rules are VERTICAL cell dividers; services' are HORIZONTAL course separators — they cannot be confused at a glance. (c) Technologies has no heading block; services opens with a text-8 display head and a lede. One is a single 128px row of small marks touching both trims; the other is seven tall three-part text courses with 21 marginal notes.

4 services → 5 clients. Passed by construction. Clients is the only section on the site with zero rules, zero grid, zero rail and no heading — three lines of prose and seven 20px marks — immediately after the most heavily ruled section. Block-size contrast roughly 12:1.

5 clients → 6 about. Passed. No structure at all runs into a ruled line of text-8 figures with a fore-edge apparatus column; the narrowest section by block-size runs into the longest continuous measure.

6 about → 7 features. Passed by design: a deliberate scale inversion from the site's largest figures straight into its smallest setting, two columns with a column rule, and the fore-edge column disappears.

7 features → 8 portfolio. Passed. Smallest type on the site inside the sheet with no image, into full-bleed image-led plates at six ratios with one crossing the trim.

8 portfolio → 9 faq → 10 team. Passed by construction: image / pure-type / image, and moving / silent / moving.

10 team → 11 pricing. CHANGED. Both are horizontal runs of 3-5 items. Fixed on four axes: team is paper and photographic, pricing is the inverted band and purely tabular; team's variation is positional with constant scale and no vertical rules anywhere, pricing's is three full-height vertical rules with widths that encode scope; team's row is threaded by ONE horizontal hairline, pricing is capped by TWO 2px rules; team is amber-free, pricing carries the band's only amber tick.

11 pricing → 12 contact. CHANGED. Both are ruled and start-aligned. Fixed by rule orientation and by introducing a rule the site uses nowhere else: pricing's rules are vertical column dividers with 2px caps; contact's are horizontal writing-lines with generous space above them; and contact opens with a DASHED cut rule — the only dashed line on the site — which announces a different class of printed object before any content is read. Ground also inverts back to paper and the section becomes the only interactive one.

12 contact → 13 footer. CHANGED. Contact's docket (address / email / phone / hours) and the footer's registration block are both small labelled data blocks and were reading as the same object twice. Fix: contact's values are font-body SERIF at text-4 on --field, stacked VERTICALLY in a 5fr column terminating in a map plate; the footer's register is font-label tabular at text-1/2 on the inverted band, laid out HORIZONTALLY as four cells with no image. Different face, ground, scale and axis.

TWO NON-ADJACENT RHYMES KILLED IN MY OWN PASS.
(a) about's stat block versus technologies' cell row, and versus pricing's ledger — all three were "cells divided by vertical hairlines between heavy ink caps", which is the same object three times at three scales. The about stat block was rebuilt: NO vertical dividers and NO cap rule above; one horizontal --ink rule with the four figures sitting ON it and the labels hanging BENEATH it. Technologies is now compartments, about is figures on a baseline, pricing is full-height columns — three distinct objects.
(b) services / faq / pricing are all rule-separated vertical lists. They are never adjacent, but if the build drifts toward a shared <RuledRow> component they will start to rhyme. They must stay three different objects: services is a three-part COURSE with marginalia and a display title; faq is a <dl> row with a 4fr/7fr split and an amber Q hanging in the gutter; pricing is a 9px tabular row with no marker at all. Flagged for the builder.

GLOBAL BUILD RULES — non-negotiable, and each closes a failure class rather than an instance.
1. LOGICAL PROPERTIES ONLY. ms/me/ps/pe/start/end/text-start/border-s. No ml/mr/left/right/text-left, and NO translateX anywhere on the site — every off-grid offset is `margin-inline-*` or block-axis, so nothing needs a --dir multiplier.
2. FIGURES ARE ISOLATED. Every numeral, code, price, year, percentage and Latin token adjacent to Arabic goes through the existing components/type/Code.tsx (<bdi dir="ltr"> + font-mono + tabular-nums). Western digits sitewide per lib/digits.ts — never convert to Arabic-Indic, including for the features reference marks.
3. ARABIC-BEARING APPARATUS USES `font-label`, NOT `font-mono`. globals.css remaps --f-label under :root:lang(ar) to IBM Plex Sans Arabic; it does NOT remap --f-mono. Any element that can contain a translated string and is set in `font-mono` renders Arabic in Martian Mono's fallback stack, which has no Arabic coverage. `font-mono` is reserved for Latin codes inside <Code>. This is the single most widespread defect across all three source charters — audit every apparatus label.
4. AMBER IS NEVER THE ONLY SIGNAL. --mark is documented at 2.55:1 and forbidden as a ring. Every active state and every link affordance pairs the amber stroke with an ink-ladder change (nav current item, portfolio filters, all secondary links), plus `aria-current` on nav and `aria-pressed` on filters. On the inverted band, amber is always --band-amber, never --mark.
5. NEUTRAL SEPARATORS ARE ELEMENTS. `·` and `/` are neutral-direction and jump to the wrong side of a mixed Arabic/Latin run. Every separator on the site is a 1px x 9-11px span (--rule, --mark or --band-amber). Applies to services sub-items, portfolio tags, footer socials and the sub-galley rail strips.
6. ALT TEXT COMES FROM THE DICTIONARY, never a Latin filename — so it is bilingual for free. Portfolio plates use projects.*.description; team portraits use the person's name; the seven client marks and the eight logos are decorative and take alt="".
7. FONT-GROT IS PINNED TO wght 600. Archivo carries the wdth axis and is used for tabular figures only (about's stats and years, pricing's price numerals). IBM Plex Sans Arabic is loaded at 400/500/600 and `font-synthesis: none` is global, so any 700 request degrades silently in Arabic.
8. LOGO AND CLIENT INKING IS grayscale-ONLY. Never `brightness(0)`, never `mask-image` — verified: docker.svg, mongodb.svg, postgresql.svg and typescript.svg use white knockouts as structural detail and both techniques render them as solid blobs.
9. FULL-BLEED IS SAFE. `html { scrollbar-gutter: stable }` and `body { overflow-x: clip }` (clip, not hidden, so the sticky header survives), set once in the frame block.
10. THE § SIGNATURE appears in twelve sections — the header is exempt because it is the apparatus that prints every OTHER section's signature and cannot also carry its own. Its position moves every time and never repeats consecutively: rail foot (hero) · cell foot (technologies) · rail head (services) · inline in running text (clients) · fore-edge head (about) · on the short rule (features) · section foot (portfolio) · rail head (faq) · in an empty grid column (team) · in a gutter on the band (pricing) · printed on the cut rule (contact) · inside the band's register (footer). It never sits above a heading, which is the position that would turn it back into an eyebrow.

AUDITS THAT MUST STILL PASS AT REVIEW.
Drop caps: exactly two (hero lede, about description). Amber-free sections: exactly two (technologies, team), placed so services' rail tick and pricing's band amber each land as an event. Silent sections: six (technologies, clients, features, faq, pricing, footer). Scroll-motion moments: four, using two verbs only — RULING at hero, about and team; IMPRESSION at portfolio — and never two adjacent, since 3/5/7/9 sit between them. Interaction-only responses: four (header guide word, services rail tick, portfolio filter cross-fade, contact field focus). Rotations: zero. Overrun-the-trim: exactly once (portfolio P4). Fully enclosed rectangles: zero. Ground changes: two (pricing, footer), both load-bearing.

EVERY BOLD MOVE EXISTS IN BOTH LOCALES. Two were replaced rather than softened because they could not: the hero's overrunning display LINE (the Arabic third line is "الرقمي", six glyphs, which reaches no trim at any clamp value) became three baseline rules bleeding past both trims, which is structural and identical in Arabic; and the clients' inline-in-a-sentence logo run (no correct alt string for a mark load-bearing to a sentence's grammar, and Fraunces-tuned vertical-align that does not transfer to Naskh) became a complete sentence followed by an isolated, aria-hidden run of marks. Services' 21 marginal notes stay in the rail in Arabic at text-2 in font-label with 40px course padding — the device is not moved out of the margin. About's chronology is keyed by grid ROW, not by paragraph offsets, so it cannot drift at --lh-body 1.78 and it never falls out of the fore-edge. No writing-mode: vertical-rl anywhere, since Amiri and Naskh do not set vertically and the device would have to be deleted in Arabic twice.

---

## 01. `header`

**Analogue** — A dictionary's guide word — the running head names what is under the reader's eye right now, not what exists. It is the one piece of apparatus that prints other sections' signatures, which is why it carries none of its own.

**Geometry**

THE FRAME BLOCK — written once, on day one, and every later geometry is grid placements against it.

.sheet { inline-size: min(1180px, 92vw); margin-inline: auto; display: grid; column-gap: var(--gap); grid-template-columns: [rail] var(--rail) [c1] repeat(12, minmax(0,1fr)) [edge]; }
@media (max-width: 61.24rem) { .sheet { grid-template-columns: [rail] 0 [c1] repeat(12, minmax(0,1fr)) [edge]; } }

Below `galley` the rail track is 0 and its contents re-flow ABOVE the section as one horizontal font-label text-1 strip whose items are joined by 1px x 9px --rule spans (never a `·` glyph — a neutral character jumps sides in a mixed run). `c1-c12` below always means the twelve-track text field.
FULL-BLEED = `inline-size:100vw; margin-inline: calc(50% - 50vw)`.
OVERRUN-ONE-TRIM = `margin-inline-end: calc(50% - 50vw)` + `overflow-x: clip` on the section. Used exactly ONCE in the document (portfolio P4).
Globally: `html { scrollbar-gutter: stable }` and `body { overflow-x: clip }` — clip, not hidden, because hidden would kill the sticky header. Without this every full-bleed section produces a scrollbar's width of horizontal scroll on Windows.

HEADER ITSELF: full-bleed sticky strip, block-size 46px, `position:sticky; inset-block-start:0; z-index:50`, opaque --paper, `border-block-end: 1px solid var(--ink)`, nothing above it. Contents in a .sheet. The WORDMARK occupies the RAIL TRACK (170px) — font-display text-5, fontVariationSettings '"opsz" 144, "wght" 300' (Latin only), as an <a> to /{lang}/. Nav (5 items) at c1-c7: font-label text-2 .apparatus uppercase tracking-[.045em] text-ink-3, 28px apart, no underline; the current item takes `color: var(--ink)` AND `border-block-end: 2px solid var(--mark)` at 5px offset AND `aria-current="page"` — the ink change is mandatory, --mark alone is 2.55:1 and globals.css forbids it as a ring. Guide word at c8-c10, font-label text-1 text-ink-4 .apparatus, `text-align: start`, printing `§ NN NAME` of the section in view via one IntersectionObserver over the twelve landmarks. Locale switch and theme toggle at c11-edge, end-aligned, font-label text-1. Below galley: wordmark at start, `common.menu` at end; the panel is a full-viewport --paper sheet with the nav as a ruled list, one item per 56px row separated by --rule hairlines — never a centred stack of large links. Zero radius, no blur, no shadow, no CTA in the bar.

**Bold move** — The wordmark lives inside the rail track, not in the content field — the chrome silently declares the 170px margin that governs all thirteen sections, in the first 46px of the page.

**Quiet** — No logo lockup, no icon set, no backdrop-blur, no shadow, no radius, no floating pill, no CTA button, no background change on scroll. One rule and 46px is the entire chrome.

**RTL risk** — The three-state theme toggle must be a flex row with logical padding, never absolute positions, or the thumb lands on the wrong segment. "Rakeez" inside an Arabic run and the `§ NN` code both go through <Code> (bdi dir=ltr). The guide word uses `text-align: start`, never `left`. Under :lang(ar) `.apparatus` zeroes tracking and uppercase and Arabic nav labels run longer, so the nav gap drops from 28px to 20px.

**Motion** — The guide word only: 140ms opacity cross-fade when the observed section changes. This replaces every other scroll-progress affordance on the site. Instant swap under prefers-reduced-motion.

**Differs from neighbours** — Before: nothing. After (hero): 11px chrome to 138px display across a single solid --ink rule, with no eyebrow, badge or label of any kind in between — a 12x scale jump is the transition.

---

## 02. `hero`

**Analogue** — The title page of the proof — but specifically the galley's ruled bed, the printer's baseline grid still showing under the type.

**Geometry**

`padding-block-start: 0` (the header's ink rule IS the top of the title page); `min-block-size: calc(100svh - 46px)`, never a fixed height. .sheet, rail loaded.
hero.subtitle is the h1, broken into three LINE-BLOCKS. Each line-block is full-bleed (`inline-size:100vw; margin-inline: calc(50% - 50vw)`) and carries `border-block-end: 1px solid var(--rule)` — so the three hairlines cross BOTH viewport trims — while the type inside sits back at c1-c10 via an inner .sheet, so the type itself never crosses a trim. font-display, `font-size: var(--t-display)`, `line-height: var(--lh-display)`, `tracking-[-0.028em]`, fontVariationSettings '"opsz" 144, "wght" 300, "SOFT" 0, "WONK" 1' — omitted entirely under :lang(ar). EN break: "Your partner in" / "digital" / "excellence". AR break authored from the Arabic string, not word-count-matched: "شريكك في" / "التميز" / "الرقمي". The last word carries `.set-ital`.
hero.title ("Rakeez Solutions") is NOT set at display size — it prints once above the first rule as font-label text-1 .apparatus text-ink-4 preceded by an amber ¶; repeating the wordmark at display scale would waste the page.
Below the third rule: hero.description as `.lede` at c1-c6, font-body text-5 leading-[1.62] text-ink-2, max-inline-size 58ch, fontVariationSettings '"opsz" 22, "wght" 350' — drop cap 1 of 2 on the whole site. CTAs on the same block row at c7-c10, 28px apart: primary = `background: var(--ink); color: var(--paper)`, font-label text-2 uppercase, `border-radius: 0`, `padding: 14px 24px`; secondary = bare label caps in `color: var(--ink)` with `border-block-end: 1px solid var(--mark)` — ink plus mark, never mark alone.
RAIL: the imprint hanging from the first rule — `RIYADH · KSA` / `EST. 2020` / `CR 7051048473` in font-label text-1 text-ink-4 leading-[1.7], with `border-inline-end: 1px solid var(--rule); padding-inline-end: var(--rail-pad)`; every code through <Code>. `§ 02 HERO` sits at the RAIL FOOT.
No image, no gradient, no illustration, no particles, no scroll-cue chevron, no badge, no background object of any kind.

**Bold move** — The three headline baselines bleed past the type, past the sheet, and off BOTH viewport trims — the first screen of the site literally is a ruled galley bed with type set on it. (This deliberately replaces the earlier proposal of an overrunning third LINE: the Arabic third line is "الرقمي", six glyphs, which reaches no trim at any clamp value — a type-length device would have existed in English only. Rules are structural, so this move is identical in both locales.)

**Quiet** — Besides the type and the CTA block the hero contains exactly three hairlines and one vertical rail rule. Amber appears twice above the fold: the ¶ before the imprint line and the secondary CTA's underline.

**RTL risk** — fontVariationSettings must be omitted under :lang(ar) — Amiri has no opsz/SOFT/WONK. --t-display already drops to clamp(34px,7.4vw,92px) and --lh-display relaxes to 1.34, so the three-line stack is markedly taller; min-block-size in svh, never a locked height. `.set-ital` becomes a 3px --mark underline in Arabic — raise `text-underline-offset` to 0.10em under :lang(ar) so it clears the baseline rule 3px beneath. The ¶ is a neutral-direction glyph and needs its own span with an explicit dir. The drop cap is already neutralised by globals.css; do not substitute a decorative first line.

**Motion** — RULING, once, on load: the three rules scale `scaleX 0→1` from the logical start (`transform-origin: inline-start`, RTL-aware), 260ms cubic-bezier(.2,.7,.3,1), 70ms stagger; each line's words fade up 8px on the block axis behind its own rule. Nothing else on the page moves on load. Reduced motion: rules and words present.

**Differs from neighbours** — Before (header): the 12x scale jump described above. After (technologies): 100svh of air inside the sheet with a loaded rail and 138px display type, straight into a 128px full-bleed compressed row with a deliberately EMPTY rail and nothing above text-6 — air versus compression, loaded margin versus empty margin.

---

## 03. `technologies`

**Analogue** — A compositor's type case laid on its side — unequal compartments holding the sorts that are actually in the shop, with the specimen's own heading set as the first compartment rather than above the row.

**Geometry**

FULL-BLEED, rail deliberately EMPTY (the first time on the page). One horizontal row, block-size 128px, capped above and below by 1px --ink rules that run the full viewport width. `display:grid; grid-auto-flow: column; grid-auto-columns: max-content;` inside `overflow-x: auto; overscroll-behavior-inline: contain;` with `tabindex="0"` and an accessible name — the container has no focusable child and would otherwise be unreachable by keyboard.
NINE cells. CELL 0 IS THE HEADING: technologies.titlePrefix on line 1, titleHighlight on line 2 in `.set-ital`, font-display text-6; beneath it technologies.subtitle at font-body text-3 text-ink-3, max-inline-size 30ch; `§ 03 TECHNOLOGIES` at the CELL FOOT, below the subtitle — never above the heading. Cells 1-8 are the logos: `block-size: 34px; inline-size: auto`, name beneath in font-label text-1 text-ink-4 wrapped in <Code>. Every cell carries `border-inline-end: 1px solid var(--rule)` (last none) and `padding-inline: clamp(20px,3.6vw,52px)`, so cell widths are set by content and are all different — there is no `repeat(8, 1fr)` and no `flex-1` anywhere in this section.
INKING (this corrects every source charter and is verified against the files): light `filter: grayscale(1) contrast(.92) opacity(.78)`; dark `filter: grayscale(1) brightness(.86) contrast(.95) opacity(.82)`. NEVER `brightness(0)` and NEVER `mask-image` — docker.svg, mongodb.svg, postgresql.svg and typescript.svg carry `fill="white"/"#FFF"/"#FFFFFF"` KNOCKOUTS (the TS letters, the whale's containers, the elephant's eye); brightness(0) drives them black and a mask makes them fully opaque, and either way those four marks render as solid blobs. If a mark still reads as a blob after grayscale, commission a single-colour redraw — do not add filter steps.

**Bold move** — The section heading occupies cell 0 of the same row as the eight logos, in content-sized unequal cells. There is no heading block above the content, which is the one move that makes "centred title plus logo strip" structurally impossible.

**Quiet** — Rail empty. No brand colour, no hover lift, no marquee, no infinite scroll, no card, no tooltip, no count. Cell dividers are the only rules and they are vertical. NO AMBER — amber-free section 1 of 2.

**RTL risk** — Cell order flips natively with `direction`, which is correct: the heading cell should lead from the right in Arabic. React / Node.js / PostgreSQL are Latin strings in an Arabic document — <Code> each. RTL horizontal-scroll origin is a known browser inconsistency: assert the container scrolled to the inline-start on mount rather than assuming it. `.apparatus` already zeroes tracking under :lang(ar); the Arabic heading cell is wider and `max-content` absorbs it without a media query.

**Motion** — None — SILENT. The stillness immediately after the hero's ruled draw is what makes that draw read as a single event rather than a house animation style.

**Differs from neighbours** — Before (hero): above. After (services): full-bleed with an empty rail becomes the sheet with a fully loaded rail; vertical cell dividers become horizontal course rules; no heading block at all becomes a text-8 display head plus a lede. One is a single 128px row of small marks touching both trims; the other is seven tall three-part text courses with marginalia.

---

## 04. `services`

**Analogue** — The body of a chapter set with shoulder-notes — seven paragraphs of running text with their sub-points printed in the margin beside them, the way a scholarly edition prints its apparatus alongside rather than beneath.

**Geometry**

.sheet, rail loaded. HEAD: `§ 04 SERVICES` at the RAIL HEAD; services.subtitle ("Digital Solutions") as font-display text-8 at c1-c5; services.description as one lede line at c7-c11, font-body text-4 text-ink-3. Then a 1px --ink rule.
SEVEN COURSES, each a full-width row with `border-block-end: 1px solid var(--rule)` (last none) and `padding-block: 34px` (40px under :lang(ar)), sub-gridded to the sheet:
  RAIL = that service's three sub-items as a marginal note list, font-label text-1 text-ink-4 leading-[1.7], one per line, `border-inline-end: 1px solid var(--rule); padding-inline-end: var(--rail-pad)`. It is a GRID TRACK, never `position:absolute`.
  c1-c5 = the service title, font-display text-6 --ink, cap-height hanging on the course's top rule.
  c7-c11 = the description, font-body text-4 text-ink-2, max-inline-size 46ch.
  c12 DELIBERATELY EMPTY across all seven courses — the fore-edge white is a designed element and must not be filled.
Course heights are content-driven and visibly unequal (financialConsulting's description runs two lines longer) — never equalise them. No icons, no cards, no numbering (services are not a sequence), no per-row "Learn more", no hover lift. Only horizontal hairlines.
services.ctaText prints ONCE, as the last line of this section's foot at c1-c7 in font-body text-4, with cta.requestQuote as an inline link (ink change plus a 1px --mark underline). It is placed here, among the services, and NOT as a closing band after the contact form.
The legacy services.webDev / customSoftware / mobileApps / uiux / ecommerce / consulting set is ignored entirely.

**Bold move** — The seven titles stacking into one continuous ragged seven-deep column of display type at c1-c5 — unboxed, un-iconed, un-numbered — with twenty-one marginal notes running down the margin beside them.

**Quiet** — No icons (this is the section most at risk of becoming seven icon cards), no cards, no numbering, no chevrons, no repeated CTA. Descriptions sit at one size in one ink. Amber appears only as the hover tick and the single foot link.

**RTL risk** — The rail list is a grid track, so it swaps to the right margin for free; `border-inline-end` faces the text in both directions. Under :lang(ar) the notes set at TEXT-2 in font-label (Plex Arabic, tracking zeroed) — Naskh/Plex dot clusters at text-1 (9.5px) are under the legibility floor — lines may wrap to two, and `padding-block` rises to 40px so a wrapped note never exceeds its course. Usable rail width is 170 - 22 = 148px; `أنظمة إدارة المحتوى` fits one line at 11px Plex, longer strings wrap. THE DEVICE EXISTS IN FULL IN BOTH LOCALES — the notes are never moved out of the rail in Arabic. Below galley the rail collapses and the three notes re-flow above the description as one horizontal run joined by 1px x 9px --rule spans, never a `·` glyph.

**Motion** — Interaction only, not a scroll moment: hover/focus on a course lifts its rail notes ink-4 → ink-2 and prints a 10px --mark tick in the rail at that course's top rule, 120ms. No layout shift, no lift, no colour on the title.

**Differs from neighbours** — Before (technologies): above. After (clients): a tall ruled stack with a loaded rail and display titles becomes three lines of running prose with no rule, no grid, no rail and no heading — a block-size contrast of roughly 12:1, and the only section on the site with zero rules follows the section with the most.

---

## 05. `clients`

**Analogue** — The acknowledgements note at the foot of a preface — a sentence, then the marks themselves set small and unruled beneath it, the way a printer sets a run of devices he has not yet been given names for.

**Geometry**

No rail, no rules, no grid, no container, no heading block, no numbering, no ground change. One text block at c1-c6, `padding-block: 72px`, `max-inline-size: 66ch`.
LINE 1 is a single sentence in font-body text-5 leading-[var(--lh-body)], composed from three separate dictionary nodes and NEVER by string concatenation: clientsSection.titlePrefix + clientsSection.titleHighlight (in `.set-ital`, display face, matched optical size) + an em dash + clientsSection.subtitle at text-4 text-ink-3. THE SENTENCE IS GRAMMATICALLY COMPLETE WITHOUT THE MARKS.
18px beneath it, the seven marks as a single flex-wrap run: `align-items: center; column-gap: 0.9em; row-gap: 14px; max-inline-size: 46ch` so it deliberately wraps to two ragged lines. Each mark `block-size: 20px; inline-size: auto; alt=""`; the whole run sits in one element carrying `unicode-bidi: isolate` and `aria-hidden="true"`. Same corrected per-theme grayscale filter as technologies — the seven client PNGs silhouette under brightness(0) or a mask exactly as the logos do.
`§ 05 CLIENTS` sits inline at the very end of the sentence in font-label text-1 text-ink-4 — the only signature on the site set inside running text.
Below galley: identical, the block simply widens to the full field.

**Bold move** — An anonymous placeholder client list treated honestly as a footnote-weight aside — the shortest section on the site, with no heading, no rule, no grid, no container and no numeral anywhere. Nothing else on the site can rhyme with it, and it is the one place the document refuses to inflate its content.

**Quiet** — Everything. Three lines of type and seven 20px marks. Zero rules — the only section on the site with none — and no amber except the `.set-ital` underline that Arabic inherits automatically.

**RTL risk** — The marks are a block-level run at the paragraph's TAIL, not replaced elements inside its grammar. This is deliberate and replaces the inline-in-a-sentence version: an anonymous mark that is load-bearing to a sentence has no correct alt string (alt="" breaks the sentence for a screen reader, alt="Client logo" x7 makes it unspeakable), and a `vertical-align` tuned to Fraunces' x-height does not transfer to Noto Naskh at --lh-body 1.78. As built, alt="" is legitimate because the marks are genuinely decorative. AR reverses the natural order of prefix/highlight (`موثوق من` / `رواد الصناعة`) — compose from slots. The em dash is neutral-direction and takes its own span with an explicit dir; `unicode-bidi: isolate` keeps the mark run one unit.

**Motion** — None — SILENT.

**Differs from neighbours** — Before (services): above. After (about): no structure at all becomes a ruled line of display figures with a fore-edge dateline column; the site's narrowest section by block-size runs straight into its longest continuous measure.

---

## 06. `about`

**Analogue** — Back matter on one leaf: a ruled line of figures set like type ON a baseline, and beneath it a chronicle set as annals with the years printed in the fore-edge margin.

**Geometry**

The rail is EMPTY here; apparatus moves to the FORE-EDGE (c11-c12) for the first and only time on the site. `§ 06 ABOUT` sits at c11 at the section head, end-aligned.
GROUP A (statement): about.subtitle font-display text-8 at c1-c8; about.description as `.lede` at c1-c6, font-body text-5 text-ink-2, max-inline-size 58ch — drop cap 2 of 2, the last on the site. mission / vision / values at c7-c12 as three consecutive paragraphs with RUN-IN SIDEHEADS: about.mission set inline in font-label text-2 .apparatus uppercase --ink, then an em space, then missionText in font-body text-4 text-ink-2 in the same <p>. Not three cards, not a 3-up grid, not three icons, and no superscript markers (a superscript in Arabic is readable as a diacritic).
GROUP B (the figure line): spans c1-c12. `grid-template-columns: 1.15fr 1fr .85fr 1.1fr` — widths set by LABEL LENGTH so the line is optically even rather than mechanically equal; under :lang(ar) the ratio is re-authored from the Arabic label widths (approx 1fr 1.1fr 1.25fr 1.05fr) as a per-locale constant. NO VERTICAL DIVIDERS AND NO CAP RULE ABOVE. One 1px --ink rule runs under the figures (`border-block-end` on the figure row); the four figures sit ON that rule and the four labels hang BENEATH it. Figure: font-grot at `var(--text-8)`, fontVariationSettings '"wdth" 92, "wght" 600' — 600, never 700, because IBM Plex Sans Arabic is loaded at 400/500/600 and `font-synthesis: none` is global, so a 700 request degrades silently in Arabic — with `font-variant-numeric: tabular-nums slashed-zero`, each wrapped in <Code>. Labels in font-label text-1 .apparatus text-ink-4.
GROUP C (the annals): about.journeyTitle as a font-label text-2 .apparatus sidehead at c1-c4. Four entries at c1-c9, each `border-block-start: 1px solid var(--rule); padding-block: 22px`; title font-display text-5; description font-body text-4 text-ink-2, max-inline-size 52ch. THE YEAR OCCUPIES THE c11 CELL OF THE SAME GRID ROW AS ITS ENTRY — that is the entire keying mechanism; there are no vertical offsets and nothing can drift, so it survives both locales and both leadings. Year in font-grot text-3 tabular `wdth 92, wght 600` --ink, end-aligned, in <Code>. A continuous 1px --rule vertical runs down c11's `border-inline-start` through the whole group. Real years 2020 / 2021 / 2023 / 2025 — a genuine sequence, so it is genuinely numbered, and the gap between 2021 and 2023 is left visible rather than smoothed into 01/02/03/04.

**Bold move** — Four figures at the site's largest display scale sitting ON one ink rule with their labels hanging beneath it — a ruled line of figures, not a table of four stat cards, and deliberately not the compartment row that technologies is.

**Quiet** — No progress dots, no alternating zig-zag timeline, no icons on mission/vision/values, no counting-up figures, no office photograph, and no vertical dividers anywhere in the section.

**RTL risk** — `50+`, `3+` and `100%` each go through <Code>: `+` and `%` are neutral-direction and migrate to the wrong side of the numeral otherwise. Years stay Western digits per lib/digits.ts — never convert to Arabic-Indic — and render in Plex Arabic; confirm `tabular-nums` is honoured in that face and fall back to a fixed `inline-size: 5ch` on the year cell if not. The dateline rule is c11's `border-inline-start` and flips for free; the year uses `text-align: end`. Below galley the fore-edge collapses: the § moves above the section and each year re-flows as the first line of its own entry at font-label text-2.

**Motion** — RULING, scoped to Group C only: the c11 vertical rule scales 0→1 on the BLOCK axis, `transform-origin: block-start`, 300ms; the four year marks fade in at 80ms offsets as it passes them. `once: true`. The figures explicitly do not count up. Reduced motion: rule and years present.

**Differs from neighbours** — Before (clients): above. After (features): the site's largest figures at text-8 run straight into its smallest setting at text-3 in two columns — a deliberate scale inversion — and the fore-edge apparatus column disappears entirely.

---

## 07. `features`

**Analogue** — The footnote apparatus at the foot of a page — set below a short rule, in smaller type, in two columns, keyed by reference marks.

**Geometry**

Deliberately tight to the section above: `padding-block-start: 26px` only. features.title as a font-label text-2 .apparatus uppercase sidehead at c1. features.subtitle as one line at c1-c6, font-body text-4 text-ink-3, max-inline-size 54ch, set in `.set-ital` (which becomes the amber underline in Arabic automatically).
Then the SHORT FOOTNOTE RULE: a block of `inline-size: 33%` (min 160px) hanging at the text field's inline-start with `border-block-start: 1px solid var(--ink)` and `margin-block-end: 26px` — the authentic short rule, never full-measure. `§ 07 FEATURES` sits ON that rule at its inline-end terminus, font-label text-1 text-ink-4.
BODY: c1-c10 set as `columns: 2; column-gap: var(--gut); column-rule: 1px solid var(--rule)`. The six features flow through the two columns, each `break-inside: avoid; margin-block-end: 18px`. Each entry is one run-in <p>: reference mark in --amber font-label superscript, then the title run-in in font-label text-2 .apparatus uppercase --ink, then an em space, then the description in font-body text-3 text-ink-2 leading-[1.6].
Below, after a 1px --rule: features.additionalTitle in font-label text-1 text-ink-4, then the three additional items (quality / security / analytics) on one line inside a --field slip (`padding: 10px 16px`), separated by 1px x 10px --mark spans. The rail carries features.badge only.
Total block-size under half the section above. Zero icons, zero cards, zero hover, zero numbering of the six, no badge pill, no equal-height grid, no enclosing rectangle.

**Bold move** — SCALE INVERSION — the entire section is set at footnote size, smaller than anything else on the site, in two columns with a column rule, immediately after the site's largest figures. Boldness spent on restraint, which is the only answer to "six features" that an icon grid cannot survive.

**Quiet** — Everything named above. The field is an uninterrupted wall of text at one size in one ink with one hairline column rule, and there are no rules between entries at all.

**RTL risk** — The Latin reference-mark series `* † ‡ § ‖ ¶` has no Arabic counterpart, so under :lang(ar) the whole series becomes PARENTHESISED WESTERN DIGITS (1)…(6) in --amber, each in its own span with an explicit dir — parenthesised numerals are the Arabic footnote convention. Deliberately NOT Arabic-Indic (١)…(٦): lib/digits.ts is explicit that this site renders Western digits in Arabic because the translator wrote them into ar.json and because mixing numeral conventions inside one page is worse than either convention; six Arabic-Indic marks would be exactly that mix. The short rule is a `border-block-start` on a block with `margin-inline-start: 0`, never `border-left`. CSS `columns` reverses order natively under `direction: rtl` and `column-rule` renders — but Naskh at text-3 (13px) with dots and marks is under the legibility floor, so raise the description to text-4 under :lang(ar) and accept the section growing ~20% taller. Disable `text-wrap: balance` inside the columns.

**Motion** — None — SILENT.

**Differs from neighbours** — Before (about): above. After (portfolio): the smallest type on the site, inside the sheet, with no image at all, runs straight into full-bleed image-led plates at six different aspect ratios, one of them crossing the trim.

---

## 08. `portfolio`

**Analogue** — A gathering of plates tipped into a book at different sizes, preceded by a printed index-tab set rather than a row of pills.

**Geometry**

portfolio.title font-display text-8 at c1-c5 with portfolio.subtitle at font-body text-3 text-ink-3 beneath; portfolio.badge dropped.
TAB STRIP: the five portfolio.filters.* at c1-c12 as one row of real <button>s, font-label text-2 .apparatus uppercase, `padding-inline: 18px`, divided by 1px vertical --rule hairlines, whole strip `border-block: 1px solid var(--rule)`. The active tab takes `color: var(--ink)` AND a 2px --mark rule on the strip's bottom edge under that tab only AND `aria-pressed="true"`; inactive is text-ink-4. No fill, no pill, no radius, no count badge.
PLATES on the 12-col grid, `row-gap: 84px`, each explicitly placed; no two share a width, a ratio or a baseline: P1 `c1/c8` at 16/10 · P2 `c9/edge` at 4/5 with `margin-block-start: 120px` · P3 `rail/c6` at 3/2 (crosses into the margin) · P4 `c7/edge` at 21/9 OVERRUNNING the end trim via `margin-inline-end: calc(50% - 50vw)` with `overflow-x: clip` on the section — the site's ONLY overrun · P5 `c2/c7` at 1/1 with `margin-block-start: 60px` · P6 `c8/c12` at 4/3. Below galley every plate becomes `c1/edge` in dictionary order, `row-gap: 48px`, overrun dropped. Plate frame is `border: 1px solid var(--rule)` and nothing else. Images are `filter: grayscale(1) contrast(1.04)` at rest AND at every other time — colour is never an interaction state on this site.
CAPTION hangs at each plate's inline-start edge, 12px below, TOP-ALIGNED in its own column so an absent line cannot shift it: line 1 = portfolio.categories.* in font-display text-5 — the caption's title line, always present, and the link target; line 2 = the client name in font-label text-2 text-ink-4, CONDITIONALLY RENDERED with no reserved space and no placeholder dash (`client?: string` on the project record is currently unset for all six); line 3 = portfolio.projects.*.description at font-body text-3 text-ink-2, max-inline-size 44ch; line 4 = the 4-5 technology tags as one font-label text-1 text-ink-4 run separated by 1px x 10px --rule spans, each tag in <Code>. The dictionary supplies NO project title and NO client name — only `description` — so nothing in this caption is invented copy. portfolio.viewProject is line 1's link (ink change plus a 1px --mark underline), never a button repeated six times.
NO PLATE NUMERALS. Six projects are not a printed sequence, and roman numerals are effectively unread in Arabic typographic practice, so the device is dropped rather than localised.
portfolio.viewAll renders once at the section foot at c1-c4, beside `§ 08 PORTFOLIO`.
Category assignment lives in a single const so it changes in one place: ecommerce→webDev, foodDelivery→mobile, healthcare→mobile, financial→software, saas→software, designSystem→uiux (CORRECTED 2026-08-26: the charter drafted healthcare→software; the source project is a Healthcare MOBILE App built in React Native/Firebase/Redux, so data/projects.ts assigns it `mobile`. data/projects.ts is the source of truth for category, as this entry itself requires.). A filter yielding fewer than six plates takes the first N slot definitions in dictionary order, so the composition never collapses into a ragged half-grid.

**Bold move** — Six plates at six different aspect ratios, explicitly placed so no two share a width or a baseline, with one plate crossing the trim — the moment an image bleeds past the trim the reader stops seeing cards and starts seeing plates.

**Quiet** — No hover zoom, no overlay gradient, no darkening scrim, no centred hover icon, no rounded equal thumbnails, no shadows, no lightbox chrome, no category pills on the images.

**RTL risk** — P4's overrun must be `margin-inline-end` and P2/P5's offsets must stay block-axis `margin-block-start`; a `translateX` anywhere would not flip and would break the composition, which is why the site uses no translateX at all. All six `grid-column` placements flip natively — do not compensate. Technology tags are Latin tokens inside an Arabic caption: <Code> each, and the separators are spans, never `·`. `alt` comes from portfolio.projects.*.description in the current dictionary — never the Latin filename — so alt text is bilingual for free. Arabic descriptions run ~15% longer, so the 44ch caption gets no fixed block-size.

**Motion** — IMPRESSION: each plate reveals with `clip-path: inset()` animating from the LOGICAL start edge to 0 over 560ms as it enters the viewport, one at a time as the reader scrolls — never a group stagger, because plates are printed one pull at a time. Filter change is an interaction, not a second scroll moment: 180ms opacity cross-fade, removed plates unmount, the grid re-places in situ. Reduced motion: opacity only, instant filter swap.

**Differs from neighbours** — Before (features): above. After (faq): six irregular full-bleed images that move become zero images, a fixed two-column measure, maximum text density and total stillness.

---

## 09. `faq`

**Analogue** — A printed transcript — the question hung in the narrow measure like a speaker's line, the answer in the wide measure, the whole exchange open on the page. A printed Q&A does not fold.

**Geometry**

.sheet, rail loaded on the START side. RAIL: a `position: sticky; inset-block-start: 90px` block of maximum austerity — `§ 09 FAQ` in --amber font-label text-1, faq.title in font-label text-2 .apparatus uppercase text-ink-3, and the count word (THIRTEEN / ثلاثة عشر) in font-label text-1 text-ink-4. Nothing else, and no prose note — that absence is what distinguishes this rail from the services rail five sections upstream. Give the sticky block a `min-block-size` or its offset jumps as the reader scrolls in Arabic, where the label runs taller.
MAIN COLUMN: one <dl> at c1-c12, `display: grid; grid-template-columns: minmax(0,4fr) minmax(0,7fr); column-gap: 40px`. Each pair carries `border-block-end: 1px solid var(--rule); padding-block: 24px`, both cells TOP-ALIGNED. <dt> = the question in font-display text-5 --ink, max-inline-size 26ch. <dd> = the answer in font-body text-4 leading-[1.62] text-ink-2, max-inline-size 58ch, `margin-inline-start: 0`. Hanging into the gutter from the <dt> (which is `position: relative`), a small amber Q at `inset-inline-start: -28px` in font-label text-1.
ALL THIRTEEN ARE OPEN. No <details>, no accordion, no chevron, no `+`, no one-open-at-a-time, no search box, no category tabs — and NO NUMBERING: EN orders `refund` tenth and AR orders it third (verified in the two dictionaries), so a printed number would contradict itself between locales. Order comes from `Object.keys(dict.faq.items)` at render time, never a hardcoded key array.
The <dl> is the semantic of record: it pairs each question with its answer for a screen reader with no ARIA to get wrong, which is a HIGHER floor than a thirteen-row disclosure widget, not a lower one — and it deletes the measured-height / `interpolate-size` problem entirely.

**Bold move** — Thirteen questions, all open, set as a two-column printed transcript with the amber Q hanging in the gutter — the densest text block on the site, refusing the single most templated component on the internet, and letting the bilingual data dictate the structure.

**Quiet** — No boxes, no background tint on any row, no radius, no interaction of any kind, no numbering. The only amber in the section is thirteen 9.5px glyphs.

**RTL risk** — The hanging Q becomes `س` under :lang(ar) — a Latin Q in an Arabic transcript is a foreign mark that no <bdi> fixes — positioned by `inset-inline-start: -28px` so it hangs into the correct gutter. Arabic questions in Amiri at text-5 with --lh-body 1.78 run roughly 40% taller: cells stay top-aligned and row padding stays content-driven, never equal-height rows. Arabic questions already end in `؟` from the dictionary — never append punctuation in code. Below galley the two cells stack, question first, with a 2px --mark rule on the answer's inline-start edge so the dialogue still reads as dialogue.

**Motion** — None — SILENT. Thirteen items on a staggered scroll reveal is precisely the generated-design tell; refusing it is the point, and the reader slows down here because nothing is asking for attention.

**Differs from neighbours** — Before (portfolio): above. After (team): dense, silent, two-column type on a vertical axis becomes sparse photographic content on a horizontal full-bleed axis carrying the site's longest single motion.

---

## 10. `team`

**Analogue** — A contributors' leaf — small monochrome portraits threaded along one printed rule, names and roles hand-set beneath in small type.

**Geometry**

FULL-BLEED on --paper, `padding-block: 72px`. HEADER hung at the start above the row, nothing centred: team.title font-display text-6, team.description font-body text-4 text-ink-2, max-inline-size 46ch.
THE ROW: a single continuous 1px --rule hairline runs FULL-BLEED across the strip at 62% of its block-size. Five portrait blocks on the 12-col grid at `c1/c3, c3/c5, c6/c8, c8/c10, c11/edge` — c5 and c10 are EMPTY, so the spacing is deliberately uneven; `§ 10 TEAM` sits in the empty c5 column against the threading hairline in font-label text-1 text-ink-4. Blocks 2 and 4 are pushed down 34px on the BLOCK axis, so the hairline passes BEHIND the portraits at offset 0 and BELOW the portraits at offset 34 — the rule visibly threads through the row.
Portraits: `aspect-ratio: 1/1.25`, `object-fit: cover; object-position: 50% 22%`, `border: 1px solid var(--rule)`, zero radius; `filter: grayscale(1) contrast(1.06)` light, `grayscale(1) brightness(.86) contrast(1.02)` dark. PORTRAIT SCALE IS CONSTANT across all five — variation is carried entirely by position, because varying the size of people's faces is both ugly and a client-politics problem, and no individual is singled out by a marker. Beneath each: name in font-display text-4; team.*.designation in font-label text-1 .apparatus text-ink-4, max-inline-size 18ch, allowed to wrap to two lines without shifting the row baseline.
Assets are at `/team/{abuhassan,talaal,ahmed,awab}.jpg` and `/team/ameen.png` — NOT `/images/`, which is empty. `abuhassan.designation` ships with a leading space; trim at render.
Below galley the row becomes 2 + 2 + 1 with the block-axis offsets preserved and the threading rule dropped.

**Bold move** — Five constant-scale portraits at two different block-axis offsets, threaded on one continuous full-bleed hairline, with two empty grid columns breaking the rhythm — a crew line, and the inverse of every avatar row ever shipped.

**Quiet** — Grayscale, so the only human faces on the site still join the ink ladder. No circular avatars, no per-person social icons, no hover overlay bio, no shadows, no role badges, no "we're hiring" card. NO AMBER — amber-free section 2 of 2, placed immediately before the band so pricing's amber lands as an event.

**RTL risk** — Grid placement flips automatically and the 34px offsets are on the block axis, so both are direction-safe; portraits are never mirrored and nothing carries translateX. Latin-transliterated names inside an Arabic page go through <Code>. Arabic names set in font-display (Amiri), which renders visibly smaller than Fraunces at the same size — bump names to text-5 under :lang(ar). BUMP THE DESIGNATION LINE TO TEXT-2 AS WELL: font-label resolves to Plex Arabic with tracking zeroed by `.apparatus`, which loses the visual weight Martian Mono carried, and `مندوب مبيعات تقنية` at 9.5px is under the floor.

**Motion** — RULING: the threading hairline draws from the logical start edge to the end edge across the full bleed over 700ms, and each portrait fades in as the rule's PROGRESS passes its column — progress-keyed, not an index stagger, so the sequence reverses correctly in RTL. `once: true`. Reduced motion: rule and portraits present.

**Differs from neighbours** — Before (faq): above. After (pricing): paper becomes the inverted band, photography disappears entirely, and one horizontal threading rule becomes three full-height vertical ones — the hardest ground change on the site happens across this boundary.

---

## 11. `pricing`

**Analogue** — A trade catalogue's scale of charges, printed on the heavier stock bound into the back — a ruled schedule where column width is itself the measure of scope.

**Geometry**

FULL-BLEED on the INVERTED BAND: `class="on-band"`, `background: var(--band-bg); color: var(--band-fg)`. This is the FIRST of only two band sections, so the stock appears exactly twice and its return at the foot reads as a bookend. `padding-block: 80px`.
HEAD side by side, never stacked and centred: pricing.title font-display text-8 --band-fg at c1-c7; pricing.subtitle font-body text-4 --band-3 at c8-c12, baseline-aligned to the title's last line. `§ 11 PRICING` sits in the GUTTER between tier 1 and tier 2, on the cap rule.
THE TABLE spans c1-c12, capped above and below by a 2px --band-rule (heavier than any hairline elsewhere on the site). `grid-template-columns: 3fr 4fr 5fr` mapped basic / professional / enterprise — WIDTH ENCODES SCOPE, matching the real 7 / 7 / 9 feature counts and the 2000 / 5000 / 10,000 price ladder. Columns 2 and 3 carry `border-inline-start: 1px solid var(--band-rule)` running the full block-size; `padding-inline: 26px`, with `padding-inline-start: 0` on the first.
Inside each column, in order: THE PRICE SITS ABOVE THE TOP CAP RULE AS ITS OWN ROW, so the table's silhouette is stepped rather than flush — numeral in font-grot at `var(--text-6)`, `wdth 92, wght 600`, `tabular-nums slashed-zero`, wrapped in <Code> so `10,000` cannot split around its comma; the CURRENCY WORD ON ITS OWN LINE beneath in font-label text-2 --band-3, never inline, which designs the numeral/currency bidi adjacency out of existence instead of patching it. The dictionary ships `"2000 SAR"` / `"2000 ريال"` as one string — split on the last space at render, never concatenate a currency in code.
Below the cap: tier name in font-label text-2 .apparatus uppercase --band-fg (trim the leading/trailing spaces the dictionary ships on all three), pricing.*.description in font-body text-3 --band-3 max-inline-size 34ch, then the feature schedule — each feature its own row with `border-block-start: 1px solid var(--band-rule)`, `padding-block: 9px`, font-body text-3 --band-fg, NO checkmark, NO bullet, NO icon. The lists are 7 / 7 / 9 so the columns end at three different depths: leave them ragged, never `min-block-size`.
pricing.button renders ONCE, at c1-c4 below the bottom cap, as a --band-fg filled rect with --band-bg label text — one CTA for the whole table, never three. The tier name is NOT a link; there is exactly one interactive element in the section, so nothing carries an invisible affordance.

**Bold move** — Column widths that encode scope (3fr / 4fr / 5fr) with the prices hanging above the cap rule — deliberately asymmetric and stepped, so the table cannot be read as three equal pricing cards.

**Quiet** — No "Most Popular" badge, no ribbon, no scaled or shadowed middle column, no filled highlight, no checkmark glyphs, no monthly/annual toggle, no strikethrough anchor price, no three identical buttons. Professional is marked by exactly one 14px --band-amber tick in the gutter at its cap-rule baseline plus its tier name in --band-amber — a proofreader's marginal tick and the section's only amber. ON THE BAND, AMBER IS ALWAYS --band-amber, NEVER --mark: --mark is #f0a93b in dark theme, where --band-bg is the light #edeae0, and it would fall under 3:1.

**RTL risk** — `3fr 4fr 5fr` flips so Enterprise leads from the right — correct and intended, since scope should widen away from the reading edge; do not reverse the array. Arabic tier names (`باقة التأسيس`, `باقة النمو`, `باقة التحول الرقمي`) are longer and unequal — allow two lines above the cap without moving the cap rule. Verify `tabular-nums` in Plex Arabic and fall back to a fixed price-row `inline-size` if the face lacks the feature. Arabic feature strings run longer at --lh-body 1.78, so rows accept two lines and the three columns rag differently than in English — that is correct and must not be corrected. Vertical dividers use `border-inline-start`.

**Motion** — None — SILENT. An estimate does not animate, the band's arrival by scroll is the whole effect, and this silence is also what keeps team's RULING moment from landing adjacent to another one.

**Differs from neighbours** — Before (team): above. After (contact): band returns to paper, read-only becomes the site's only interactive section, and three full-height vertical rules become one dashed horizontal cut rule above a set of horizontal writing lines.

---

## 12. `contact`

**Analogue** — The reply coupon bound into the back of a trade catalogue — a dotted cut line, ruled blanks to write on, and a docket carrying the address with a tipped-in map plate.

**Geometry**

Returns to --paper. The section opens with a DASHED CUT RULE spanning rail→edge: `border-block-start: 1px dashed var(--rule)` with 34px beneath — the only dashed line on the site, announcing a different class of printed object before any content is read. `§ 12 CONTACT` is printed ON that rule at c2, breaking it.
.sheet, two unequal columns: coupon at c1-c7, docket at c9-c12, with a 1px --rule vertical between them (`border-inline-start` on the docket).
COUPON: contact.title in font-display TEXT-6 (not text-8 — this is a form, not a chapter opener) with contact.subtitle at font-body text-4 text-ink-3; contact.badge dropped. Fields are RULED BLANKS with a real <label> element every time, never a placeholder doing a label's job: label above in font-label text-1 .apparatus uppercase text-ink-4, 6px, then the control with `background: transparent; border: 0; border-block-end: 1px solid var(--ink-4); border-radius: 0; padding-block: 8px 7px;` set in font-body text-4. Row 1 = name + email at `1fr 1fr` with `gap: var(--gap)`; row 2 = phone + subject the same; row 3 = message spanning both, a <textarea> with `line-height: 32px` and `background: repeating-linear-gradient(to bottom, transparent 0 31px, var(--rule) 31px 32px)` so the writer's text lands ON the ruled lines. Submit is a square --ink block, font-label text-2 uppercase, at the coupon's inline-start edge.
SUBMISSION — this is `output: 'export'`, so there is no server: the form sends client-side through EmailJS exactly as lib/contact.ts already implements, and `CONTACT_CONFIGURED` gates the fallback — when it is false the control is a `mailto:` link, never a Send button that silently fails. Errors come from `validate()`, which returns dictionary KEYS so contact.form.errors.* renders in the current locale; they print as font-label text-1 in --amber beneath the blank and that blank's rule goes 2px --amber — never red, which is outside the palette. Each error is bound with `aria-describedby` and its field with `aria-invalid`; the sending / success / error line renders above the submit in font-label text-1 inside an `aria-live="polite"` region, never as a toast.
DOCKET on --field ground with `padding: 24px`: a four-row register (contact.info.address / email / phone / hours), each `border-block-end: 1px solid var(--rule)`, `padding-block: 12px`, label in font-label text-1 .apparatus text-ink-4 and VALUE IN font-body SERIF at text-4 --ink. Beneath it the WhatsApp line as a bare font-label text-2 link with an ink change plus a 1px --mark underline — a link in the docket, not a floating green bubble. Beneath that the MAP PLATE: the Google embed at `aspect-ratio: 4/3`, `border: 1px solid var(--rule)`, `loading="lazy"`, a real `title` attribute, inked per theme — light `filter: grayscale(1) contrast(1.05)`, dark `filter: grayscale(1) invert(.92) hue-rotate(180deg) brightness(.9)` — captioned beneath in font-label text-1 text-ink-4 with the short address in <Code>RUQA4308</Code>.

**Bold move** — The ruled writing-line message blank — a textarea whose baselines are printed, so typing into it looks like writing on a form. The most memorable object on the site, and it costs one gradient.

**Quiet** — No boxed inputs, no filled fields, no floating labels, no icons inside fields, no card around the form, no gradient submit, no floating WhatsApp FAB, no captcha badge, no map pin card.

**RTL risk** — The email and phone controls take `dir="ltr"` so the caret and the `@` / `+966` behave — and then `text-align: end` under :lang(ar), NOT `start`. `text-align: start` resolves against the ELEMENT's own direction, and that element has just been set `dir="ltr"`, so `start` = left and those two fields would hug the left edge inside an otherwise right-aligned Arabic form. All three source charters state this wrongly; verify in-browser. The map iframe is never mirrored — no scale-x on it — and its internal content stays LTR. The ruled-line gradient is on the block axis and is direction-safe, but `line-height: 32px` is calibrated to Fraunces: Noto Naskh's dots below the baseline collide with the printed rule, so raise to 36px and move the gradient stops to `35px/36px` under :lang(ar). `RUQA4308`, the phone number, and the Latin digits inside contact.info.hoursValue (`السبت - الخميس: 9 صباحاً - 5 مساءً`) all go through <Code>. The focus treatment sits ON TOP of the global `:focus-visible` ring in globals.css — it never replaces it.

**Motion** — Interaction only: the field's rule goes `1px var(--ink-4)` → `2px var(--amber)` and the label goes ink-4 → --ink, 120ms. Nothing in this section reveals on scroll — that restraint is what lets the ruled-paper detail be noticed at all.

**Differs from neighbours** — Before (pricing): above. After (footer): paper becomes the band; serif values in a vertical 5fr stack ending in a map plate become tabular Latin codes in a horizontal four-cell register with no image, at text-1 — same category of content, opposite face, ground, scale and axis.

---

## 13. `footer`

**Analogue** — The colophon and the statutory imprint on the last leaf — who published it and under what registration — closing on the same line of type the document opened with, and trimmed through the wordmark.

**Geometry**

FULL-BLEED, `class="on-band"`, --band-bg / --band-fg, `overflow: hidden`, `padding-block: 72px 0`. THERE IS NO CLOSING CTA BAND: the contact form directly above IS the call to action, services.ctaText was already spent at the services foot, and repeating either here is the terminal item of Rule 0's banned running order.
DECK A (`padding-block-end: 56px`), four columns divided by 1px --band-rule verticals: col 1 (3fr) = the wordmark in font-display text-6 plus footer.tagline in font-label text-1 --band-3; col 2 (2fr) = footer.quickLinks heading and the five nav items, each its own `border-block-end: 1px solid var(--band-rule)` row at `padding-block: 7px`, font-label text-2, --band-3 → --band-fg on hover/focus; col 3 (2fr) = footer.services heading and the seven service titles, identical treatment; col 4 (3fr) = footer.social heading and the seven outlets as WORD MARKS (LINKEDIN / X / INSTAGRAM …) in font-label text-1 .apparatus uppercase, separated by 1px x 10px --band-amber spans, wrapping over two or three lines — no icon set anywhere, which also removes the icon-mirroring problem entirely.
DECK B — THE REGISTER, above a 2px --band-rule, set as the section's designed object rather than fine print: footer.legal.title in font-label text-1 .apparatus uppercase --band-amber, then a real <dl> laid out HORIZONTALLY as `display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); column-gap: var(--gap)`, each dt/dd pair stacked inside its own cell — dt in font-label text-1 --band-3, dd in <Code> at text-2 --band-fg with `tabular-nums slashed-zero`. Cells: footer.legal.cr → 7051048473 · footer.legal.vat → 314093078100003 · footer.legal.shortAddress → RUQA4308 · footer.legal.nationalAddress → nationalAddressValue, with footer.legal.legalName set above the row. (The dictionary ships the labels and nationalAddressValue only; CR, VAT and the short address are locale-independent codes and live as constants beside the component.)
DECK C — the slug: a final hairline, then footer.copyright with `{{year}}` interpolated via lib/interpolate.ts at the inline-start and privacyPolicy · termsOfService at the inline-end, both font-label text-1 --band-3 — dimensionally the mirror of the header's 46px strip, so the document opens and closes on the same line of type.
DECK D — THE TRIM: the wordmark in font-display at `clamp(64px, 15vw, 210px)`, --band-fg, `line-height: .78`, `tracking-[-0.03em]`, with `margin-block-end: -0.22em` under the band's `overflow: hidden`, so the band's bottom edge guillotines roughly the lower quarter of the glyph box. `aria-hidden="true"` — the wordmark is already announced in deck A and in the header.

**Bold move** — The wordmark cropped by the trim, with the registration particulars above it typeset as a formal ruled register in tabular figures. The block that is normally the ugliest afterthought on an agency site becomes the section's designed object, and the page ends mid-letterform because the sheet was trimmed.

**Quiet** — No CTA, no newsletter capture, no back-to-top control, no social icon circles, no repeated logo lockup, no second map, no partner badges, no duplicate language switcher. Nothing besides the trimmed wordmark exceeds text-6, and everything else reads at 9.5-11px.

**RTL risk** — The Arabic wordmark `حلول ركيز` has a completely different glyph box — Amiri's baseline and descenders mean a fixed -0.22em crop cuts in the wrong place, so the crop is a locale-scoped constant (approx -0.12em under :lang(ar)) and must be verified visually, not trusted. Every registry value goes through <Code>: 7051048473, 314093078100003, RUQA4308, and the AR national address `مبنى 4308، شارع الطرفاء، حي قرطبة، الرياض 13248`, which mixes Arabic with Latin digits and scrambles 4308 and 13248 without isolation — the horizontal <dl> helps further by putting each Arabic label and each Latin digit run in its own cell rather than one mixed inline run. Verify --band-amber (#914f06 on the dark theme's light band, 5.25:1) at text-1; if the register label reads thin, set it at text-2. Social word marks stay Latin inside <Code>. `font-synthesis: none` is global, so Amiri at 210px must not be asked for a weight it does not have.

**Motion** — None — SILENT. The colophon is the last thing printed and the first thing that should feel finished; the page comes to rest here, mirroring the header's stillness.

**Differs from neighbours** — Before (contact): above. After: nothing. Against pricing — the only other band section, one apart — the stock is shared but the density is opposite: pricing carries display figures and three full-height columns of schedule, while the footer holds nothing above text-6 except the trimmed wordmark, has no vertical structure spanning its decks, and reads almost entirely at 9.5-11px. Same paper, opposite voice.

---

