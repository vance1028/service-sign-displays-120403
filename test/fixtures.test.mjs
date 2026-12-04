import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const bytes = name => readFile(new URL('../' + name, import.meta.url))
test('资料保留设备差异和台架记录', async () => {
  const d = JSON.parse(await bytes('data/inputs.json'))
  assert.equal(d.states.find(x=>x.partialCount).partialCount,d.panels[1].ghostLimit)
  assert(d.states[1].at<d.authoring[0].validAfter&&d.states.at(-1).at>d.authoring[0].validAfter)
  const glyphs=JSON.parse(await bytes('data/glyphs.json'))
  assert.equal(glyphs['ر'].length,7)
  assert(!d.glyphGroups.old.includes('ر')&&d.glyphGroups.color.includes('ر'))
  assert(d.programs[1].clauses[0].text.ar.endsWith('24'))
})
