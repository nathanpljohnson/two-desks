import { check, lines, type State } from './engine.ts'
import type { Pack, Who } from './pack.ts'

export type Part = { text: string; who?: Who<string> }

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// Only the first mention in a group is marked, so a page isn't all underlines.
export function split(who: Who<string>[], texts: string[]): Part[][] {
  const owner = new Map(who.flatMap(w => w.match.map(m => [m, w] as const)))
  const all = [...owner.keys()].sort((a, b) => b.length - a.length).map(escape).join('|')
  if (!all) return texts.map(text => [{ text }])
  const pattern = new RegExp(`(?<![\\p{L}\\p{N}])(${all})(?![\\p{L}\\p{N}])`, 'gu')
  const seen = new Set<Who<string>>()
  return texts.map(text =>
    text.split(pattern).filter(Boolean).map(t => {
      const w = owner.get(t)
      if (!w || seen.has(w)) return { text: t }
      seen.add(w)
      return { text: t, who: w }
    }),
  )
}

export const mentioned = (who: Who<string>[], texts: string[]) =>
  split(who, texts).flat().flatMap(p => (p.who ? [p.who] : []))

export function notes(w: Who<string>, state: State<string>) {
  const done = new Set(state.log.map(l => l.scene))
  return (w.notes ?? []).filter(n => done.has(n.after) && check(state, n.when).ok).map(n => n.text)
}

export function met(pack: Pack, state: State<string>, current: string | undefined, opened: string[]) {
  const scenes = pack.chapters.flatMap(c => c.scenes)
  const texts = [
    ...state.log.flatMap(l => {
      const s = scenes.find(x => x.id === l.scene)!
      return [...lines(state, s.body).map(x => x.text), ...s.options.filter(o => l.picks.includes(o.id)).flatMap(o => lines(state, o.result).map(x => x.text))]
    }),
    ...lines(state, scenes.find(s => s.id === current)?.body ?? []).map(x => x.text),
    ...opened.flatMap(d => pack.docs[d]?.body ?? []),
  ]
  return mentioned(pack.who, texts)
}
