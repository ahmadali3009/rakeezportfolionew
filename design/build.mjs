// Assembles design/directions.html from _shell.css + directions.json
// Usage: node design/build.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const shell = readFileSync(join(here, '_shell.css'), 'utf8')
const data = JSON.parse(readFileSync(join(here, 'directions.json'), 'utf8'))

const builds = (data.builds || []).filter(Boolean)
if (!builds.length) throw new Error('directions.json contains no builds')

/* ---------- Google Fonts: merge specs per family ---------- */
// Fonts the lab chrome itself needs, regardless of what the directions use.
const SHELL_FONTS = ['Archivo:wght@700;800', 'IBM Plex Mono:wght@400;500']

// "Martian+Mono" and "Martian Mono" are the same family — normalise to spaces.
const normFamily = f => f.replace(/\+/g, ' ').replace(/\s+/g, ' ').trim()

function parseSpec(spec) {
  const i = spec.indexOf(':')
  if (i === -1) return { family: normFamily(spec), axis: null, values: [] }
  const family = normFamily(spec.slice(0, i))
  const rest = spec.slice(i + 1)
  const at = rest.indexOf('@')
  if (at === -1) return { family, axis: null, values: [] }
  return { family, axis: rest.slice(0, at), values: rest.slice(at + 1).split(';').map(s => s.trim()).filter(Boolean) }
}

const byFamily = new Map()
for (const spec of [...SHELL_FONTS, ...builds.flatMap(b => b.googleFonts || [])]) {
  if (!spec || typeof spec !== 'string') continue
  const p = parseSpec(spec.trim())
  if (!p.family) continue
  const prev = byFamily.get(p.family)
  if (!prev) { byFamily.set(p.family, p); continue }
  // Same simple wght axis on both -> union the weights. Otherwise keep the richer spec.
  if (prev.axis === 'wght' && p.axis === 'wght') {
    const merged = [...new Set([...prev.values, ...p.values])].sort((a, b) => Number(a) - Number(b))
    byFamily.set(p.family, { family: p.family, axis: 'wght', values: merged })
  } else if ((p.values.length + (p.axis || '').length) > (prev.values.length + (prev.axis || '').length)) {
    byFamily.set(p.family, p)
    console.warn(`! ${p.family}: two different axis specs, kept "${p.axis}@${p.values.join(';')}"`)
  }
}

const families = [...byFamily.values()]
  .sort((a, b) => a.family.localeCompare(b.family))
  .map(f => `family=${f.family.replace(/\s+/g, '+')}${f.axis ? `:${f.axis}@${f.values.join(';')}` : ''}`)
const fontHref = `https://fonts.googleapis.com/css2?${families.join('&')}&display=swap`

/* ---------- escaping ---------- */
// Escape < and >, and only escape & when it is not already an entity.
const esc = s => String(s ?? '')
  .replace(/&(?!#?[a-zA-Z0-9]{1,8};)/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')

const swatches = (p, cls) => (p || []).slice(0, 4)
  .map(hex => `<${cls === 'chip' ? 'i class="chip"' : 'span'} style="background:${esc(hex)}"></${cls === 'chip' ? 'i' : 'span'}>`)
  .join('')

// Split only on a real multiplication sign — never on ASCII "x", which lives
// inside family names like Readex and Plex. Normalise the entity form first.
const typeChips = t => String(t || '').replace(/&times;/g, '×').split('×')
  .map(s => s.trim()).filter(Boolean)
  .map(s => `<span>${esc(s)}</span>`).join('')

/* ---------- assemble ---------- */
const css = [
  shell.trim(),
  ...builds.map(b => `\n/* ===== ${b.num} ${b.name} — overview thumbnail ===== */\n${(b.mockCss || '').trim()}`),
  ...builds.map(b => `\n/* ============================================================\n   ${b.num} — ${String(b.name).toUpperCase()}\n   ${b.concept || ''}\n   ============================================================ */\n${(b.css || '').trim()}`),
].join('\n')

const tabs = builds.map(b =>
  `    <button class="tab" role="tab" aria-selected="false" data-view="${b.letter}"><i>${esc(b.num)}</i>${esc(b.name)}</button>`
).join('\n')

const cards = builds.map(b => `
      <article class="ov-card">
        ${(b.mockHtml || '').trim()}
        <div class="ov-body">
          <div class="ov-t"><i>${esc(b.num)}</i><h2>${esc(b.name)}</h2></div>
          <p class="ov-desc">${esc(b.overviewDesc)}</p>
          <p class="ov-sig">${esc(b.signature)}</p>
          <div class="ov-sw">${swatches(b.palette, 'span')}</div>
          <div class="ov-meta">${typeChips(b.typeLine)}</div>
          <button class="ov-open" type="button" data-open="${b.letter}">Open direction &rarr;</button>
        </div>
      </article>`).join('\n')

const views = builds.map(b => `
<!-- ================= ${b.num} ${String(b.name).toUpperCase()} ================= -->
<section class="view" data-view="${b.letter}" hidden>
  <div class="spec">
    <span><b>${esc(b.num)}</b> &nbsp;${esc(b.name)}</span>
    <span class="sw">${swatches(b.palette, 'chip')}</span>
    <span>${esc(b.typeLine)}</span>
    <span>${esc(b.layoutLine)}</span>
  </div>
  ${(b.html || '').trim()}
</section>`).join('\n')

const intro = data.intro || {}
const html = `<title>${esc(data.title || 'Rakeez Design Directions')}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${fontHref}">
<style>
${css}
</style>

<header class="lab">
  <div class="lab-id"><span class="lab-dot"></span><b>Rakeez</b> &nbsp;Design directions</div>
  <nav class="lab-tabs" role="tablist" aria-label="Design directions">
    <button class="tab" role="tab" aria-selected="true" data-view="overview">Overview</button>
${tabs}
  </nav>
  <div class="seg" role="group" aria-label="Colour mode">
    <button type="button" data-theme-set="light" aria-pressed="false">Light</button>
    <button type="button" data-theme-set="dark" aria-pressed="false">Dark</button>
    <button type="button" data-theme-set="auto" aria-pressed="true">Auto</button>
  </div>
</header>

<main>
<section class="view" data-view="overview">
  <div class="ov">
    <div class="ov-head">
      <div class="ov-kicker">${esc(intro.kicker || 'Rebuild &mdash; round two')}</div>
      <h1>${esc(intro.title || 'Four ways the new Rakeez site could look.')}</h1>
      <p>${intro.body || ''}</p>
    </div>
    <div class="ov-grid">
${cards}
    </div>
  </div>
</section>
${views}
</main>

<script>
(function () {
  var root = document.documentElement;
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  var views = {};
  Array.prototype.forEach.call(document.querySelectorAll('.view'), function (v) {
    views[v.getAttribute('data-view')] = v;
  });

  function show(name) {
    if (!views[name]) return;
    tabs.forEach(function (t) {
      t.setAttribute('aria-selected', String(t.getAttribute('data-view') === name));
    });
    Object.keys(views).forEach(function (k) { views[k].hidden = (k !== name); });
    window.scrollTo(0, 0);
    try { localStorage.setItem('rk-view', name); } catch (e) {}
  }

  tabs.forEach(function (t) {
    t.addEventListener('click', function () { show(t.getAttribute('data-view')); });
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-open]'), function (b) {
    b.addEventListener('click', function () { show(b.getAttribute('data-open')); });
  });

  var segs = Array.prototype.slice.call(document.querySelectorAll('[data-theme-set]'));
  function mark(mode) {
    segs.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-theme-set') === mode));
    });
  }
  function applyTheme(mode) {
    if (mode === 'auto') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', mode);
    mark(mode);
    try { localStorage.setItem('rk-theme', mode); } catch (e) {}
  }
  segs.forEach(function (b) {
    b.addEventListener('click', function () { applyTheme(b.getAttribute('data-theme-set')); });
  });

  var savedTheme = null;
  try { savedTheme = localStorage.getItem('rk-theme'); } catch (e) {}
  if (savedTheme) applyTheme(savedTheme);
  else mark(root.getAttribute('data-theme') || 'auto');

  var savedView = null;
  try { savedView = localStorage.getItem('rk-view'); } catch (e) {}
  if (savedView) show(savedView);

  var order = ['overview'].concat(${JSON.stringify(builds.map(b => b.letter))});
  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    var n = parseInt(e.key, 10);
    if (!isNaN(n) && order[n]) show(order[n]);
  });
})();
</script>
`

writeFileSync(join(here, 'directions.html'), html, 'utf8')

/* ---------- post-build sanity checks ---------- */
const problems = []
for (const b of builds) {
  const blob = (b.css || '') + (b.mockCss || '')
  const selectors = blob.match(/(^|\})\s*([^{}@/]+)\{/g) || []
  for (const raw of selectors) {
    const sel = raw.replace(/^[}\s]*/, '').replace(/\{$/, '').trim()
    if (!sel || sel.startsWith('@') || sel.includes('%')) continue
    for (const part of sel.split(',')) {
      const s = part.trim()
      if (!s) continue
      if (/^(from|to)$/.test(s)) continue // @keyframes stops, not selectors
      const ok = new RegExp(`(^|\\s|>|\\+|~)\\.(dir-${b.letter}|${b.letter}-|m${b.letter})`).test(s) ||
        s.startsWith(`.ov-mock.dir-${b.letter}`)
      if (!ok) problems.push(`${b.num} ${b.name}: unscoped selector  ${s}`)
    }
  }
  const hex = (b.css || '').match(/#[0-9a-fA-F]{3,8}\b/g) || []
  const inLD = ((b.css || '').match(/light-dark\([^)]*\)/g) || []).join(' ')
  const stray = hex.filter(h => !inLD.includes(h))
  if (stray.length) problems.push(`${b.num} ${b.name}: ${stray.length} hex value(s) outside light-dark(): ${[...new Set(stray)].slice(0, 8).join(' ')}`)
  const phys = (blob.match(/(margin|padding|border)-(left|right)\s*:|(^|[;{\s])(left|right)\s*:|text-align\s*:\s*(left|right)/g) || [])
  if (phys.length) problems.push(`${b.num} ${b.name}: ${phys.length} physical direction propert(y|ies) — breaks RTL: ${[...new Set(phys.map(p => p.trim()))].slice(0, 6).join(' ')}`)
  if (/@media\s*\(\s*prefers-color-scheme/.test(blob)) problems.push(`${b.num} ${b.name}: uses @media prefers-color-scheme instead of light-dark()`)
  if (/url\(\s*['"]?(https?:)?\/\//.test(blob)) problems.push(`${b.num} ${b.name}: external url() reference`)
  if (/<(style|script)\b/i.test(b.html || '')) problems.push(`${b.num} ${b.name}: html contains a <style> or <script> tag`)
}
for (const t of ['div', 'section', 'article', 'button', 'a', 'svg', 'span', 'p']) {
  const o = (html.match(new RegExp(`<${t}[\\s>]`, 'g')) || []).length
  const c = (html.match(new RegExp(`</${t}>`, 'g')) || []).length
  if (o !== c) problems.push(`global: <${t}> open=${o} close=${c}`)
}

console.log(`built directions.html — ${builds.length} directions, ${families.length} font families, ${html.length} bytes`)
console.log(`fonts: ${fontHref}`)
if (problems.length) {
  console.log(`\n${problems.length} PROBLEM(S):`)
  for (const p of problems) console.log('  - ' + p)
} else {
  console.log('\nno problems found')
}
