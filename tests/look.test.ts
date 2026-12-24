import assert from 'node:assert/strict'
import { test } from 'node:test'
import { beats, cut } from '../src/beats.ts'
import { faces, fixes, looks } from '../src/cast.ts'
import type { Block } from '../src/engine.ts'
import { packs } from '../src/pack.ts'

const all = (bs: Block<string>[]) => bs.flatMap(b => (typeof b === 'string' ? [b] : [b.text, ...(b.else ? [b.else] : [])]))
const items = (bs: Block<string>[]) => all(bs).map(text => ({ text, because: [] }))

for (const pack of packs) {
  const scenes = pack.chapters.flatMap(c => c.scenes)
  test(`${pack.id}: every scene has a picture, and everyone in it is in the cast`, () => {
    assert.deepEqual(Object.keys(looks[pack.id]).sort(), scenes.map(s => s.id).sort())
    for (const s of scenes) {
      const l = looks[pack.id][s.id]
      const names = [...(l.people ?? []), ...(l.instead?.people ?? []), l.caller, l.voice, ...Object.values(l.voices ?? {})].filter(n => n)
      for (const n of names) {
        assert.ok(faces[n!], `${s.id}: no face for ${n}`)
        assert.ok(pack.who.some(w => w.name === n), `${s.id}: ${n} has no name card`)
      }
      for (const o of Object.keys(l.voices ?? {})) assert.ok(s.options.some(x => x.id === o), `${s.id}: no option ${o}`)
    }
  })
  test(`${pack.id}: lines are cut without losing a word, and stay short`, () => {
    for (const s of scenes) for (const t of [...all(s.body), ...s.options.flatMap(o => all(o.result))]) {
      assert.equal(cut(t).join(' '), t)
      for (const part of cut(t)) assert.ok(part.length <= 260, `${s.id}: ${part.length} letters: ${part}`)
    }
  })
  test(`${pack.id}: every speaker correction still matches a line`, () => {
    const texts = scenes.flatMap(s => [...beats(pack, s.id, items(s.body)), ...s.options.flatMap(o => beats(pack, s.id, items(o.result), o.id))]).map(b => b.text)
    for (const start of Object.keys(fixes[pack.id])) assert.ok(texts.some(t => t.startsWith(start)), start)
  })
}
