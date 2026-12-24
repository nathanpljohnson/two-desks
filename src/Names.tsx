import { createContext, use, useEffect, useRef } from 'react'
import type { State } from './engine.ts'
import type { Who } from './pack.ts'
import { notes, type Part } from './names.ts'
import { Portrait } from './Stage.tsx'

export const Show = createContext<(w: Who<string>) => void>(() => {})

export function Say({ parts }: { parts: Part[] }) {
  const show = use(Show)
  return parts.map((p, i) => {
    const { who } = p
    return who ? <button key={i} className="name" onClick={() => show(who)}>{p.text}</button> : p.text
  })
}

export function Card({ who, state, onClose }: { who: Who<string>; state: State<string>; onClose: () => void }) {
  const close = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    close.current?.focus({ preventScroll: true })
  }, [])
  return (
    <div className="card" role="dialog" aria-labelledby="card-name" aria-describedby="card-is">
      <Portrait name={who.name} />
      <h2 id="card-name">{who.name}</h2>
      <p id="card-is">{who.is}</p>
      {notes(who, state).map(n => <p key={n} className="note">{n}</p>)}
      <button ref={close} className="close" onClick={onClose}>Close</button>
    </div>
  )
}
