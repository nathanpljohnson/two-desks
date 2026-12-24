import { useEffect, useState, type ReactNode } from 'react'
import type { Beat } from './beats.ts'
import type { Look } from './cast.ts'
import type { State } from './engine.ts'
import { split, type Part } from './names.ts'
import { Say } from './Names.tsx'
import type { Pack } from './pack.ts'
import { Stage, still } from './Stage.tsx'

type Props = {
  pack: Pack
  state: State<string>
  look: Look
  where: string
  items: (Beat & { head?: string })[]
  skip: string
  why: (because: number[]) => ReactNode
  onDone: () => void
}

function upTo(parts: Part[], n: number) {
  const shown: Part[] = []
  let rest = ''
  for (const p of parts) {
    const take = Math.max(0, Math.min(p.text.length, n))
    n -= p.text.length
    if (take === p.text.length) shown.push(p)
    else {
      if (take) shown.push({ text: p.text.slice(0, take) })
      rest += p.text.slice(take)
    }
  }
  return { shown, rest }
}

export function Player({ pack, state, look, where, items, skip, why, onDone }: Props) {
  const [at, setAt] = useState(0)
  const [n, setN] = useState(still ? Infinity : 0)
  const beat = items[at]
  const typing = n < beat.text.length
  useEffect(() => {
    if (!typing) return
    const t = setInterval(() => setN(x => x + 3), 25)
    return () => clearInterval(t)
  }, [typing, at])
  const { shown, rest } = upTo(split(pack.who, items.map(b => b.text))[at], n)
  const next = () => {
    if (typing) return setN(Infinity)
    if (at === items.length - 1) return onDone()
    setAt(at + 1)
    setN(still ? Infinity : 0)
  }
  return (
    <>
      <Stage look={look} state={state} where={where} who={beat.who} typing={typing} />
      {beat.head && <p className="chose brief">{beat.head}</p>}
      <div className="box" onClick={e => { if (!(e.target as Element).closest('button, details')) next() }}>
        {beat.who && <p className="tag">{beat.who}</p>}
        <p><Say parts={shown} />{rest && <span className="rest">{rest}</span>}</p>
        {!typing && why(beat.because)}
      </div>
      <p className="sr" aria-live="polite">{beat.who && `${beat.who}: `}{beat.text}</p>
      <div className="row">
        <button className="go" onClick={next}>Next</button>
        {at < items.length - 1 && <button className="quiet" onClick={onDone}>{skip}</button>}
      </div>
    </>
  )
}
