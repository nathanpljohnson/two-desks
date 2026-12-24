export type Value = string | boolean

export type Cond<F extends string> =
  | { f: F; is: Value }
  | { all: Cond<F>[] }
  | { any: Cond<F>[] }
  | { not: Cond<F> }

export type Block<F extends string> = string | { when: Cond<F>; text: string; else?: string }

export type Option<F extends string> = {
  id: string
  label: string
  when?: Cond<F>
  set?: Partial<Record<F, Value>>
  result: Block<F>[]
}

export type Scene<F extends string> = {
  id: string
  day: string
  time: string
  place: string
  title: string
  when?: Cond<F>
  body: Block<F>[]
  docs?: string[]
  ask: string
  pick?: number
  commit?: { reasons: string[]; forecastAsk: string; forecasts: string[] }
  options: Option<F>[]
}

export type Doc = { id: string; kind: string; from: string; title: string; body: string[] }
export type Ending<F extends string> = { id: string; when: Cond<F>; title: string; text: Block<F>[] }

export type Story<F extends string> = {
  start: Record<F, Value>
  scenes: Scene<F>[]
  endings: Ending<F>[]
}

export type Entry = {
  scene: string
  picks: string[]
  reason?: string
  forecast?: string
}

export type State<F extends string> = {
  facts: Record<F, { value: Value; cause: number | null }>
  log: Entry[]
  undone: { scene: string; picks: string[] }[]
}

export type Slip = { reason: string; forecast: string }

export const begin = <F extends string>(story: Story<F>): State<F> => ({
  facts: Object.fromEntries(
    Object.entries(story.start).map(([k, value]) => [k, { value, cause: null }]),
  ) as State<F>['facts'],
  log: [],
  undone: [],
})

const unique = (xs: number[]) => [...new Set(xs)].sort((a, b) => a - b)

export function check<F extends string>(s: State<F>, q?: Cond<F>): { ok: boolean; because: number[] } {
  if (!q) return { ok: true, because: [] }
  if ('f' in q) {
    const { value, cause } = s.facts[q.f]
    return { ok: value === q.is, because: cause === null ? [] : [cause] }
  }
  if ('not' in q) {
    const r = check(s, q.not)
    return { ...r, ok: !r.ok }
  }
  const rs = ('all' in q ? q.all : q.any).map(x => check(s, x))
  const ok = 'all' in q ? rs.every(r => r.ok) : rs.some(r => r.ok)
  return { ok, because: unique(rs.filter(r => r.ok === ok).flatMap(r => r.because)) }
}

export type Line = { text: string; because: number[] }

export const lines = <F extends string>(s: State<F>, blocks: Block<F>[]): Line[] =>
  blocks.flatMap(b => {
    if (typeof b === 'string') return [{ text: b, because: [] }]
    const r = check(s, b.when)
    const text = r.ok ? b.text : b.else
    return text ? [{ text, because: r.because }] : []
  })

export const next = <F extends string>(story: Story<F>, s: State<F>): Scene<F> | undefined => {
  const done = new Set(s.log.map(l => l.scene))
  return story.scenes.find(x => !done.has(x.id) && check(s, x.when).ok)
}

export const options = <F extends string>(s: State<F>, scene: Scene<F>) =>
  scene.options.filter(o => check(s, o.when).ok)

export function choose<F extends string>(story: Story<F>, s: State<F>, picks: string[], slip?: Slip): State<F> {
  const scene = next(story, s)
  if (!scene) return s
  const chosen = options(s, scene).filter(o => picks.includes(o.id))
  if (chosen.length !== (scene.pick ?? 1)) return s
  const cause = s.log.length
  const facts = { ...s.facts }
  for (const o of chosen)
    for (const [k, value] of Object.entries(o.set ?? {}) as [F, Value][]) facts[k] = { value, cause }
  return { ...s, facts, log: [...s.log, { scene: scene.id, picks: chosen.map(o => o.id), ...slip }] }
}

export const replay = <F extends string>(story: Story<F>, log: Entry[]) =>
  log.reduce(
    (s, e) => (next(story, s)?.id === e.scene ? choose(story, s, e.picks, e.reason ? { reason: e.reason, forecast: e.forecast ?? '' } : undefined) : s),
    begin(story),
  )

export function undo<F extends string>(story: Story<F>, s: State<F>): State<F> {
  const last = s.log.at(-1)
  if (!last) return s
  return { ...replay(story, s.log.slice(0, -1)), undone: [...s.undone, { scene: last.scene, picks: last.picks }] }
}

export const ending = <F extends string>(story: Story<F>, s: State<F>) =>
  story.endings.find(e => check(s, e.when).ok)
