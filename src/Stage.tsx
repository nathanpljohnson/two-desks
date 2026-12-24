import { useEffect, useRef } from 'react'
import { drawFace, drawStage, size, type Face } from './art.ts'
import { faces, type Look } from './cast.ts'
import { check, type State } from './engine.ts'

export const still = matchMedia('(prefers-reduced-motion: reduce)').matches

export function Stage({ look, state, where, who, typing }: { look: Look; state: State<string>; where: string; who?: string; typing: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const people = (look.instead && check(state, look.instead.when).ok ? look.instead.people : look.people) ?? []
  const caller = who && !people.includes(who) ? who : look.caller
  const cast = people.join('|')
  useEffect(() => {
    const g = ref.current!.getContext('2d')!
    const on: Face[] = cast ? cast.split('|').map(n => faces[n]) : []
    const speaker = who ? faces[who] : null
    let open = false
    const paint = () => drawStage(g, look.place, on, caller ? faces[caller] : undefined, open ? speaker : null)
    paint()
    if (!typing || !speaker || still) return
    const t = setInterval(() => { open = !open; paint() }, 140)
    return () => { clearInterval(t); open = false; paint() }
  }, [look, cast, caller, who, typing])
  const seen = [...people, ...(caller ? [caller] : [])]
  return (
    <div className="stage">
      <canvas ref={ref} width={size.w} height={size.h} role="img" aria-label={`${where}${seen.length ? `. You see ${seen.join(' and ')}.` : ''}`} />
    </div>
  )
}

export function Portrait({ name }: { name: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const face = faces[name]
  useEffect(() => {
    if (face) drawFace(ref.current!.getContext('2d')!, face, false)
  }, [face])
  return face ? <canvas ref={ref} width={size.face} height={size.face} aria-hidden="true" /> : null
}
