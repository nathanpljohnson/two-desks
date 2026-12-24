import { begin, choose, type Block, type Cond, type Doc, type Ending, type Scene, type State, type Story, type Value } from './engine.ts'
import * as notyet from './notyet/index.ts'
import * as quiet from './quiet/index.ts'

export type Section<F extends string> = {
  title: string
  empty?: string
  warn?: boolean
  items: { text: string; after: string; when: Cond<F> }[]
}

export type Debriefing<F extends string> = {
  blocks: string
  protecting: string[]
  moments: { scene: string; title: string; record?: Block<F>[]; views: { who: string; dissent?: boolean; text: string }[] }[]
  control: { others: string[]; nobody: string[] }
  forecasts: Record<string, Block<F>[]>
  threads: { when: Cond<F>; text: string }[]
}

export type Who<F extends string> = {
  name: string
  match: string[]
  is: string
  notes?: { after: string; when?: Cond<F>; text: string }[]
}

export type Guide<F extends string> = {
  stand: Record<string, Block<F>[]>
  now: Record<string, string>
  lessons: Record<string, string>
  top: string[]
}

export type Chapter<F extends string> = {
  title: string
  later: string
  scenes: Scene<F>[]
  endings: Ending<F>[]
  notebook: Section<F>[]
  debrief: Debriefing<F>
  guide: Guide<F>
}

export type Pack<F extends string = string> = {
  id: string
  title: string
  role: string
  lead: string
  start: Record<F, Value>
  docs: Record<string, Doc>
  who: Who<F>[]
  chapters: Chapter<F>[]
  typical: string[][]
}

const widen = <F extends string>(p: Pack<F>) => p as unknown as Pack

export const packs: Pack[] = [widen(notyet.pack), widen(quiet.pack)]

export const storyAt = (pack: Pack, chapter: number): Story<string> => ({
  start: pack.start,
  scenes: pack.chapters.slice(0, chapter + 1).flatMap(c => c.scenes),
  endings: pack.chapters[chapter].endings,
})

export const typical = (pack: Pack): State<string> => {
  const story = storyAt(pack, 0)
  return pack.typical.reduce((s, picks) => choose(story, s, picks), begin(story))
}
