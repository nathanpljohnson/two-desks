import { test } from 'node:test'
import assert from 'node:assert/strict'
import { begin, choose, ending, lines, next, options, type Block, type Cond, type State, type Story } from '../src/engine.ts'
import { mentioned } from '../src/names.ts'
import { storyAt, type Pack } from '../src/pack.ts'

type F = string
// Two answers means each wins one thing and loses another.
const best: Record<string, Record<string, string | string[]>[]> = {
  'not-yet': [{ line: 'careful', joanne: 'friday', statement: 'narrow', gap: 'named', wen: 'ethics', phone: 'walk', sure: 'bounded', watching: 'now', decide: ['letter', 'bill'], ticket: 'tell' },
    { want: 'page', cover: 'both', home: 'health', nurse: 'owner', secret: ['split', 'secret'], inbox: 'redo', soft: 'alone', study: 'take', price: 'money', ruth: 'ask', review: 'duty' }],
  'quiet-score': [{ letterhead: 'senator', hallway: 'questions', email: 'summary', promise: 'limits', circle: 'bounded', rules: 'trade', oyelaran: 'config', roth: 'topic', chart: 'scale', press: 'decline', letter: ['joint', 'broad'], before: 'marsh', final: 'hold' },
    { boxes: 'gap', pause: 'terms', tester: 'friendly', match: 'tell', invite: 'date', panel: 'swap', power: ['trade', 'vote'], night: 'ask', hearing: ['date', 'who'], mail: 'both' }],
}

const combos = (xs: string[], n: number): string[][] =>
  n === 0 ? [[]] : xs.flatMap((x, i) => combos(xs.slice(i + 1), n - 1).map(r => [x, ...r]))
const conds = (q?: Cond<F>): { f: F; is: unknown }[] =>
  !q ? [] : 'all' in q ? q.all.flatMap(conds) : 'any' in q ? q.any.flatMap(conds) : 'not' in q ? conds(q.not) : [q]
const blockConds = (bs: Block<F>[]) => bs.flatMap(b => (typeof b === 'string' ? [] : conds(b.when)))

const hash = (t: string) => { let h = 7; for (const c of t) h = (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0; return h }

const byHash = <T>(xs: T[], text: (x: T) => string) => xs.map(x => ({ x, h: hash(text(x)) })).sort((a, b) => a.h - b.h).map(p => p.x)

function explore(story: Story<F>, starts: State<F>[]) {
  // Scenes only touch the state through facts, so states with equal facts and scenes done share a future.
  const key = (s: State<F>) => JSON.stringify([Object.values(s.facts).map(f => f.value), s.log.map(l => l.scene)])
  let level = starts
  const seen = new Set<string>()
  const finals: State<F>[] = []
  const problems: string[] = []
  while (level.length) {
    const following = new Map<string, State<F>>()
    for (const s of level) {
      const scene = next(story, s)
      if (!scene) { finals.push(s); continue }
      if (!lines(s, scene.body).length) problems.push(scene.id + ' is empty')
      for (const picks of combos(options(s, scene).map(o => o.id), scene.pick ?? 1)) {
        picks.forEach(p => seen.add(`${scene.id}/${p}`))
        const n = choose(story, s, picks, scene.commit ? { reason: 'r', forecast: 'f' } : undefined)
        if (n === s) problems.push(`${scene.id} refused ${picks}`)
        else if (scene.options.some(o => picks.includes(o.id) && !lines(n, o.result).length)) problems.push(`${scene.id}/${picks} shows nothing`)
        following.set(key(n), n)
      }
    }
    // Levels multiply fast, so large ones are thinned by a hash that ignores order.
    const all = [...following.entries()]
    level = (all.length > 9000 ? byHash(all, e => e[0]).slice(0, 9000) : all).map(e => e[1])
  }
  return { seen, finals, problems }
}

export function checkPack(pack: Pack) {
  checkNames(pack)
  let starts = [begin(storyAt(pack, 0))]
  pack.chapters.forEach((_, n) => {
    const { finals } = checkChapter(pack, n, starts)
    starts = byHash(finals, s => JSON.stringify(s.facts)).slice(0, 300)
  })

  test(`${pack.id}: every fact is used, and every document is shown and exists`, () => {
    const used = new Set(pack.chapters.flatMap((_, n) => reads(pack, n)).map(q => q.f))
    assert.deepEqual(Object.keys(pack.start).filter(f => !used.has(f)), [])
    const shown = new Set(pack.chapters.flatMap(c => c.scenes.flatMap(s => s.docs ?? [])))
    assert.deepEqual([...shown].filter(d => !pack.docs[d]), [])
    assert.deepEqual(Object.keys(pack.docs).filter(d => !shown.has(d)), [])
    const ids = pack.chapters.flatMap(c => c.scenes.map(s => s.id))
    assert.equal(new Set(ids).size, ids.length)
  })
}

const words = (t: string) => t.split(/\s+/).length

function checkNames(pack: Pack) {
  test(`${pack.id}: every name on a card is in the story, and cards stay short`, () => {
    const scenes = pack.chapters.flatMap(c => c.scenes)
    const say = (bs: Block<F>[]) => bs.flatMap(b => (typeof b === 'string' ? [b] : [b.text, b.else ?? '']))
    const texts = [
      ...scenes.flatMap(s => [...say(s.body), ...s.options.flatMap(o => [o.label, ...say(o.result)])]),
      ...pack.chapters.flatMap(c => c.endings.flatMap(e => say(e.text))),
      ...Object.values(pack.docs).flatMap(d => d.body),
    ]
    const found = new Set(mentioned(pack.who, texts))
    assert.deepEqual(pack.who.filter(w => !found.has(w)).map(w => w.name), [])
    const all = pack.who.flatMap(w => w.match)
    assert.equal(new Set(all).size, all.length)
    assert.deepEqual(pack.who.filter(w => words(w.is) > 18).map(w => w.is), [])
    assert.deepEqual(pack.who.flatMap(w => w.notes ?? []).filter(n => words(n.text) > 14).map(n => n.text), [])
    const ids = new Set(scenes.map(s => s.id))
    assert.deepEqual(pack.who.flatMap(w => w.notes ?? []).filter(n => !ids.has(n.after)).map(n => n.after), [])
  })
}

function reads(pack: Pack, n: number) {
  const { scenes, endings, notebook, debrief, guide } = pack.chapters[n]
  return [
    ...Object.values(guide.stand).flatMap(blockConds),
    ...pack.who.flatMap(w => (w.notes ?? []).flatMap(x => conds(x.when))),
    ...scenes.flatMap(x => [...conds(x.when), ...blockConds(x.body), ...x.options.flatMap(o => [...conds(o.when), ...blockConds(o.result)])]),
    ...endings.flatMap(e => [...conds(e.when), ...blockConds(e.text)]),
    ...notebook.flatMap(s => s.items.flatMap(i => conds(i.when))),
    ...debrief.moments.flatMap(m => blockConds(m.record ?? [])),
    ...Object.values(debrief.forecasts).flatMap(blockConds),
    ...debrief.threads.flatMap(t => conds(t.when)),
  ]
}

function checkChapter(pack: Pack, n: number, starts: State<F>[]) {
  const name = `${pack.id} chapter ${n + 1}`
  const story = storyAt(pack, n)
  const { scenes, endings, notebook, debrief } = pack.chapters[n]
  const { seen, finals, problems } = explore(story, starts)

  test(`${name}: no dead ends in the sampled plays, and each one gets an ending`, () => {
    assert.deepEqual([...new Set(problems)], [])
    assert.ok(finals.length > 1000)
    assert.ok(finals.every(s => ending(story, s)))
    const count: Record<string, number> = {}
    finals.forEach(x => { const id = ending(story, x)!.id; count[id] = (count[id] ?? 0) + 1 })
    console.log(name, finals.length, 'sampled finishes', count)
  })

  test(`${name}: every option and ending can be reached`, () => {
    assert.deepEqual(scenes.flatMap(x => x.options.map(o => `${x.id}/${o.id}`)).filter(x => !seen.has(x)), [])
    const ends = new Set(finals.map(s => ending(story, s)!.id))
    assert.deepEqual(endings.filter(e => !ends.has(e.id)).map(e => e.id), [])
  })

  test(`${name}: every condition names a value some option can set`, () => {
    const possible = new Set(Object.entries(pack.start).map(([k, v]) => `${k}=${v}`))
    pack.chapters.flatMap(c => c.scenes).forEach(x => x.options.forEach(o => Object.entries(o.set ?? {}).forEach(([k, v]) => possible.add(`${k}=${v}`))))
    assert.deepEqual(reads(pack, n).filter(q => !possible.has(`${q.f}=${q.is}`)), [])
  })

  test(`${name}: notes and debrief moments point at things that exist`, () => {
    const ids = new Set(scenes.map(s => s.id))
    assert.ok(ids.has(debrief.blocks))
    assert.deepEqual([...notebook.flatMap(s => s.items.map(i => i.after)), ...debrief.moments.map(m => m.scene), ...Object.keys(debrief.forecasts)].filter(i => !ids.has(i)), [])
    assert.ok(debrief.moments.every(m => m.views.some(v => v.dissent)))
    assert.deepEqual(scenes.filter(s => s.commit && !debrief.forecasts[s.id]).map(s => s.id), [])
    assert.ok(finals.every(s => Object.values(debrief.forecasts).every(f => lines(s, f).length > 0)))
  })

  test(`${name}: every scene has a short recap and one short lesson`, () => {
    const { guide } = pack.chapters[n]
    const ids = scenes.map(s => s.id)
    assert.deepEqual(Object.keys(guide.stand).sort(), [...ids].sort())
    assert.deepEqual(Object.keys(guide.lessons).sort(), [...ids].sort())
    assert.equal(new Set(Object.values(guide.lessons)).size, ids.length)
    assert.deepEqual(Object.values(guide.lessons).filter(t => words(t) > 20), [])
    assert.deepEqual(Object.entries(guide.now).filter(([id, t]) => !ids.includes(id) || words(t) > 14), [])
    assert.deepEqual([...guide.top].sort(), debrief.moments.map(m => m.scene).sort())
    const bad = new Set<string>()
    for (const f of finals.slice(0, 1500)) {
      let s = begin(story)
      for (const e of f.log) {
        const scene = next(story, s)!
        if (ids.includes(scene.id)) {
          const now = lines(s, guide.stand[scene.id])
          if (now.length < 2 || now.length > 3) bad.add(`${scene.id} has ${now.length} lines`)
          now.filter(l => words(l.text) > 12).forEach(l => bad.add(`${scene.id} long: ${l.text}`))
        }
        s = choose(story, s, e.picks)
      }
    }
    assert.deepEqual([...bad], [])
  })

  test(`${name}: the best option is not given away by its length`, () => {
    const wanted = Object.entries(best[pack.id][n])
    const longest = wanted.filter(([id, want]) => {
      const o = [...scenes.find(s => s.id === id)!.options].sort((a, b) => b.label.length - a.label.length)
      const good = [want].flat()
      good.forEach(g => assert.ok(o.some(x => x.id === g), `${id}/${g}`))
      return good.includes(o[0].id)
    }).map(([id]) => id)
    console.log(name, 'best option is also the longest in:', longest)
    assert.ok(longest.length <= wanted.length / 4)
  })
  return { finals }
}
