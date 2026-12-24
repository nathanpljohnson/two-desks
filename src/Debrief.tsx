import { useState } from 'react'
import { check, lines, type State } from './engine.ts'
import { storyAt, type Pack } from './pack.ts'
import { Pick } from './Pick.tsx'

const readLine = (key: string) => {
  try {
    return localStorage.getItem(key) ?? ''
  } catch {
    return ''
  }
}

type Props = { pack: Pack; chapter: number; state: State<string>; opened: string[]; top: React.RefObject<HTMLHeadingElement | null>; onRestart: () => void; onStartOver: () => void; onLeave: () => void; onNext: () => void }

export function Debrief({ pack, chapter, state, opened, top, onRestart, onStartOver, onLeave, onNext }: Props) {
  const { docs } = pack
  const { scenes } = pack.chapters[chapter]
  const story = storyAt(pack, chapter)
  const { control, forecasts, moments, protecting, threads, blocks: blocksId } = pack.chapters[chapter].debrief
  const { guide } = pack.chapters[chapter]
  const rank = (id: string) => (guide.top.includes(id) ? guide.top.indexOf(id) : guide.top.length)
  const key = `${pack.id}.next-time`
  const [mine, setMine] = useState('')
  const [shown, setShown] = useState(false)
  const [line, setLine] = useState(() => readLine(key))
  const entry = (id: string) => state.log.find(l => l.scene === id)
  const label = (scene: string, picks: string[]) =>
    picks.map(p => story.scenes.find(s => s.id === scene)!.options.find(o => o.id === p)!.label)
  const blocks = scenes.find(s => s.id === blocksId)!
  const skipped = blocks.options.filter(o => !entry(blocksId)?.picks.includes(o.id))
  const seen = new Set(scenes.filter(s => entry(s.id)).flatMap(s => s.docs ?? []))
  const unread = [...seen].filter(d => !opened.includes(d))
  const undone = state.undone.filter(u => scenes.some(s => s.id === u.scene))
  const saveLine = (v: string) => {
    setLine(v)
    try {
      localStorage.setItem(key, v)
    } catch {
      return
    }
  }

  const ranked = moments.filter(m => entry(m.scene)).sort((a, b) => rank(a.scene) - rank(b.scene))
  const moment = (m: (typeof moments)[number]) => {
    const e = entry(m.scene)!
    return (
      <section key={m.scene} className="moment">
        <h2>{m.title}</h2>
        <ul className="chosen">{label(m.scene, e.picks).map(l => <li key={l}>{l}</li>)}</ul>
        {e.reason && <p><b>Your reason:</b> {e.reason}</p>}
        {e.forecast && <p><b>You predicted:</b> {e.forecast.replace(/\.$/, '')}. {lines(state, forecasts[m.scene] ?? []).map(l => l.text).join(' ')}</p>}
        {lines(state, m.record ?? []).map(l => <p key={l.text}>{l.text}</p>)}
        <details>
          <summary>What former staff would say ({m.views.length})</summary>
          {m.views.map(v => (
            <blockquote key={v.who}>
              <cite>{v.who}{v.dissent ? ', who sees it differently' : ''}</cite>
              <p>{v.text}</p>
            </blockquote>
          ))}
        </details>
      </section>
    )
  }

  if (!shown)
    return (
      <main className="debrief">
        <h1 ref={top} tabIndex={-1}>You go first</h1>
        <p>Before anyone else says what they think: what were you mostly trying to protect?</p>
        <Pick name="protect" ask="Mostly" items={protecting} value={mine} onPick={setMine} />
        <button className="go" disabled={!mine} onClick={() => { setShown(true); window.scrollTo(0, 0); top.current?.focus({ preventScroll: true }) }}>Show me the record</button>
      </main>
    )

  return (
    <main className="debrief">
      <h1 ref={top} tabIndex={-1}>The record</h1>
      <p>What you said you were mostly protecting: <b>{mine}</b></p>

      <section>
        <h2>The three that mattered most</h2>
        <p>Everything else is folded up below.</p>
      </section>
      {ranked.slice(0, 3).map(moment)}

      <details>
        <summary>Your other decisions ({ranked.length - 3})</summary>
        {ranked.slice(3).map(moment)}
      </details>

      <details>
        <summary>What you skipped, and what you never opened</summary>
        <section>
          <h2>What you skipped</h2>
          <ul>{skipped.map(o => <li key={o.id}>{o.label}</li>)}</ul>
          {unread.length > 0 && (
            <>
              <h2>What you never opened</h2>
              <ul>{unread.map(d => <li key={d}>{docs[d].title}</li>)}</ul>
            </>
          )}
          {undone.length > 0 && (
            <>
              <h2>What you took back</h2>
              <ul>{undone.map((u, i) => <li key={i}>{label(u.scene, u.picks).join(' ')}</li>)}</ul>
            </>
          )}
        </section>
      </details>

      <details>
        <summary>What’s still open, and what wasn’t up to you</summary>
        <section>
          <h2>Still open</h2>
          <ul>{threads.filter(t => check(state, t.when).ok).map(t => <li key={t.text}>{t.text}</li>)}</ul>
          <h2>What other people decided</h2>
          <ul>{control.others.map(t => <li key={t}>{t}</li>)}</ul>
          <h2>What nobody controlled</h2>
          <ul>{control.nobody.map(t => <li key={t}>{t}</li>)}</ul>
        </section>
      </details>

      <details>
        <summary>Worth keeping, one line from each scene</summary>
        <section>
          <ul>{scenes.filter(s => entry(s.id)).map(s => <li key={s.id}>{guide.lessons[s.id]}</li>)}</ul>
        </section>
      </details>

      <section>
        <label className="carry" htmlFor="carry">One sentence for next time</label>
        <p>In your own words. It stays in this browser, and it’ll be here when you play again.</p>
        <textarea id="carry" rows={3} value={line} onChange={e => saveLine(e.target.value)} />
      </section>

      <p className="hint">The former staff quoted here are invented. Their advice is drawn from research into real offices, but nobody who’s done the job has checked it yet.</p>
      <div className="row">
        {pack.chapters[chapter + 1] && <button className="go" onClick={onNext}>Chapter {chapter + 2}: {pack.chapters[chapter + 1].title}</button>}
        <button onClick={onLeave}>Try the other desk</button>
        <button onClick={onRestart}>Play this chapter again</button>
        {chapter > 0 && <button onClick={onStartOver}>Start over from January</button>}
      </div>
    </main>
  )
}
