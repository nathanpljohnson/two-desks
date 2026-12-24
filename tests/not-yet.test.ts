import { test } from 'node:test'
import assert from 'node:assert/strict'
import { begin, check, choose, next, replay, undo } from '../src/engine.ts'
import { packs, storyAt, typical } from '../src/pack.ts'
import { checkPack } from './check.ts'

checkPack(packs[0])

test('undo replays to the same facts and remembers the first choice', () => {
  const story = storyAt(packs[0], 0)
  const b = choose(story, begin(story), ['family'])
  const c = undo(story, choose(story, b, ['careful'], { reason: 'r', forecast: 'f' }))
  assert.deepEqual(c.facts, b.facts)
  assert.deepEqual(c.undone, [{ scene: 'line', picks: ['careful'] }])
})

test('undo keeps the reasons given earlier', () => {
  const story = storyAt(packs[0], 0)
  const c = choose(story, choose(story, begin(story), ['family']), ['careful'], { reason: 'r', forecast: 'f' })
  const d = choose(story, c, [next(story, c)!.options[0].id])
  assert.equal(d.log.length, 3)
  assert.deepEqual(undo(story, d).log, c.log)
})

test('a fact remembers which choice set it', () => {
  const story = storyAt(packs[0], 0)
  const c = choose(story, choose(story, begin(story), ['family']), ['careful'], { reason: 'r', forecast: 'f' })
  assert.deepEqual(check(c, { f: 'line', is: 'careful' }), { ok: true, because: [1] })
})

test('a save with a choice that no longer exists keeps the scenes before it', () => {
  const s = typical(packs[0])
  const log = s.log.map((l, i) => (i === 3 ? { ...l, picks: ['gone'] } : l))
  assert.deepEqual(replay(storyAt(packs[0], 1), log).log, s.log.slice(0, 3))
})

for (const pack of packs)
  test(`${pack.id}: the ready-made January finishes chapter 1 and opens chapter 2`, () => {
    const s = typical(pack)
    assert.equal(next(storyAt(pack, 0), s), undefined)
    assert.equal(next(storyAt(pack, 1), s)?.id, pack.chapters[1].scenes[0].id)
  })
