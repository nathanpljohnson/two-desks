import type { Line } from './engine.ts'
import type { Pack } from './pack.ts'
import { bosses, faces, fixes, looks } from './cast.ts'

export type Beat = { text: string; who?: string; because: number[] }

const long = 175
const says = '(?:says|said|asks|asked|adds|reads|writes|goes on|tells)'

const open = (text: string) => text.split('“').length !== text.split('”').length

// A quote is only cut when it wouldn't fit on a phone.
export const cut = (text: string) => cutAt(text, false).flatMap(t => (t.length > 260 ? cutAt(t, true) : [t]))

function cutAt(text: string, inside: boolean) {
  if (text.length <= long) return [text]
  const parts: string[] = []
  let from = 0
  for (const m of text.matchAll(/(?<!\b(?:Dr|R|Mr|Mrs|Ms|Sen|St|a|p)\.)(?<=[.?!][”’]?)\s+(?=[“‘A-Z0-9])/g)) {
    if (!inside && open(text.slice(0, m.index))) continue
    parts.push(text.slice(from, m.index))
    from = m.index + m[0].length
  }
  parts.push(text.slice(from))
  const goal = text.length / Math.ceil(text.length / long)
  return parts.reduce<string[]>((out, p) => {
    const last = out.at(-1)
    if (last && (last.length + p.length < goal * 1.15 || p.length < 30 || (last.endsWith('”') && new RegExp(`^\\S+ ${says}`).test(p)))) out[out.length - 1] = `${last} ${p}`
    else out.push(p)
    return out
  }, [])
}

const names = (pack: Pack) => {
  const boss = bosses[pack.id]
  return [...pack.who.filter(w => faces[w.name]).flatMap(w => w.match.map(m => [m, w.name])), ...boss.as.flatMap(a => [[`the ${a}`, boss.name], [`The ${a}`, boss.name]])]
}

const subject = (pack: Pack, text: string) =>
  names(pack).filter(([m]) => text.startsWith(`${m} `) || text.startsWith(`${m}, `)).sort((a, b) => b[0].length - a[0].length)[0]?.[1]

export function speakers(pack: Pack, text: string) {
  const found = names(pack).flatMap(([m, name]) => {
    const n = m.replace(/\./g, '\\.')
    const tag = new RegExp(`”,? (?:${says} ${n}(?![\\p{L}\\p{N}])|(?:(?:the|The) \\p{L}+ )?${n} ${says})|(?<![\\p{L}\\p{N}])${n} ${says}[^.“]{0,40}[,:] “`, 'u')
    return tag.test(text) ? [name] : []
  })
  return [...new Set(found)]
}

export function beats(pack: Pack, scene: string, items: Line[], option?: string): Beat[] {
  const look = looks[pack.id][scene]
  const voice = option === undefined ? look?.voice : option === '' ? undefined : (look?.voices?.[option] ?? look?.voice)
  const fix = Object.entries(fixes[pack.id])
  return items.flatMap(({ text, because }) => {
    let before: string | undefined
    return cut(text).map((part, i, all) => {
      const fixed = fix.find(([start]) => part.startsWith(start))
      const named = speakers(pack, part)
      const spoken = new RegExp(`(?:^|[.?!:,”] )“[^”]+[.,?!—][’]?” (?:he|she|they) ${says}|(?:^|[.] )(?:He|She|They) ${says}[^.“]{0,30}[,:]? “`).test(part)
      const alone = /^“[^”]+”?$/.test(part)
      const rest = part.startsWith('“') || (i > 0 && open(all[i - 1])) ? before : undefined
      before = fixed ? fixed[1] : named.length ? (named.length === 1 ? named[0] : undefined) : spoken ? (subject(pack, part) ?? voice) : alone ? (rest ?? voice) : rest
      return { text: part, who: before || undefined, because: i === all.length - 1 ? because : [] }
    })
  })
}
