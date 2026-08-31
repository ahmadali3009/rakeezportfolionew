// Folds design/_src/<letter>.{css,html,mock.css,mock.html} back into directions.json
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
const here = dirname(fileURLToPath(import.meta.url))
const d = JSON.parse(readFileSync(join(here, 'directions.json'), 'utf8'))
for (const b of d.builds) {
  const map = { css: `${b.letter}.css`, html: `${b.letter}.html`, mockCss: `${b.letter}.mock.css`, mockHtml: `${b.letter}.mock.html` }
  for (const [k, f] of Object.entries(map)) {
    const p = join(here, '_src', f)
    if (!existsSync(p)) { console.warn(`! missing ${f}`); continue }
    const next = readFileSync(p, 'utf8').trim()
    if (next !== b[k]) { console.log(`${b.letter}.${k}: ${b[k].length} -> ${next.length} bytes`); b[k] = next }
  }
}
writeFileSync(join(here, 'directions.json'), JSON.stringify(d, null, 1))
console.log('folded')
