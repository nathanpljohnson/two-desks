import { useEffect, useRef, useState } from 'react'
import { begin, check, choose, ending, lines, next, options, replay, undo, type Line, type Scene, type Slip, type State } from './engine.ts'
import { packs, storyAt, typical, type Guide, type Pack, type Who } from './pack.ts'
import { met, mentioned, split } from './names.ts'
import { Card, Say, Show } from './Names.tsx'
import { Debrief } from './Debrief.tsx'
import { Capitol } from './Capitol.tsx'
import { beats } from './beats.ts'
import { looks } from './cast.ts'
import { Player } from './Player.tsx'
import { Stage } from './Stage.tsx'
import { Pick } from './Pick.tsx'

type Phase = 'title' | 'scene' | 'result' | 'ending' | 'debrief'
type Save = { chapter: number; phase: Phase; state: State<string>; opened: string[] }
type Tab = 'scene' | 'inbox' | 'notebook'

const fresh = (pack: Pack): Save => ({ chapter: 0, phase: 'title', state: begin(storyAt(pack, 0)), opened: [] })

// Used when the browser won't store anything, so changing desks still keeps your place.
const kept: Record<string, string> = {}

const read = (id: string) => {
  try {
    return localStorage.getItem(`${id}.v1`) ?? kept[id]
  } catch {
    return kept[id]
  }
}

// A save from an older version keeps every scene that still fits and picks up from there.
const load = (pack: Pack): Save => {
  try {
    const save = JSON.parse(read(pack.id)) as Save
    const chapter = save.chapter ?? 0
    const opened = (save.opened ?? []).filter(d => pack.docs[d])
    const { log, undone = [] } = save.state
    const state = { ...replay(storyAt(pack, chapter), log), undone: undone.filter(u => u.picks.every(p => sceneOf(pack, u.scene)?.options.some(o => o.id === p))) }
    if (state.log.length === log.length) return { chapter, phase: save.phase, state, opened }
    const at = next(storyAt(pack, chapter), state)
    return { chapter: at ? pack.chapters.findIndex(c => c.scenes.includes(at)) : chapter, phase: at ? 'scene' : 'ending', state, opened }
  } catch {
    return fresh(pack)
  }
}

const sceneOf = (pack: Pack, id: string) => pack.chapters.flatMap(c => c.scenes).find(s => s.id === id)!

const visible = <T extends HTMLElement>(selector: string) => [...document.querySelectorAll<T>(selector)].filter(e => e.offsetParent)

function onKey(e: KeyboardEvent) {
  if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return
  const at = document.activeElement
  if (e.key === 'Escape') {
    (visible('.close')[0] ?? visible('.back')[0])?.click()
    return
  }
  if (visible('.close')[0] || at?.matches('textarea')) return
  if (e.key === 'Enter') {
    if (at?.matches('button, summary')) return
    const go = visible<HTMLButtonElement>('.go').filter(b => !b.closest('.debrief:has(section)'))
    if (go.length === 1) {
      e.preventDefault()
      go[0].click()
    }
  } else if (/^[1-9]$/.test(e.key)) {
    const group = at?.closest('fieldset') ?? visible('fieldset')[0]
    const input = group?.querySelectorAll<HTMLInputElement>('.opt input')[Number(e.key) - 1]
    input?.focus()
    input?.click()
  }
}

export function App() {
  useEffect(() => {
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  const [pack, setPack] = useState<Pack | null>(null)
  const [skip, setSkip] = useState(false)
  const [back, setBack] = useState(false)
  if (!pack) return <Title back={back} onPick={(p, s) => { setSkip(s); setPack(p) }} />
  return <Game key={pack.id} pack={pack} skip={skip} onLeave={() => { setPack(null); setBack(true); window.scrollTo(0, 0) }} />
}

function Game({ pack, skip, onLeave }: { pack: Pack; skip: boolean; onLeave: () => void }) {
  const [save, setSave] = useState<Save>(() => {
    if (skip && load(pack).phase === 'title') return { chapter: 1, phase: 'scene', state: typical(pack), opened: [] }
    const s = load(pack)
    return s.phase === 'title' ? { ...s, phase: 'scene' } : s
  })
  const { docs } = pack
  const chapter = pack.chapters[save.chapter]
  const story = storyAt(pack, save.chapter)
  const [doc, setDoc] = useState<string | null>(null)
  const [tab, setTab] = useState<Tab>('scene')
  const [card, setCard] = useState<Who<string> | null>(null)
  const [seen] = useState(() => new Set<string>())
  const top = useRef<HTMLHeadingElement>(null)
  const paper = useRef<HTMLHeadingElement>(null)
  const place = useRef<{ y: number; el?: Element | null } | null>(null)
  const from = useRef<Element | null>(null)
  const { phase, state, opened } = save

  useEffect(() => {
    const other = (e: StorageEvent) => { if (e.key === `${pack.id}.v1`) onLeave() }
    window.addEventListener('storage', other)
    return () => window.removeEventListener('storage', other)
  }, [pack, onLeave])

  useEffect(() => {
    kept[pack.id] = JSON.stringify(save)
    try {
      localStorage.setItem(`${pack.id}.v1`, kept[pack.id])
    } catch {
      return
    }
  }, [save, pack])

  useEffect(() => {
    const back = tab === 'scene' && !doc ? place.current : null
    window.scrollTo(0, back?.y ?? 0)
    if (back) {
      place.current = null
      const el = back.el ?? (document.activeElement === document.body ? top.current : null)
      if (el instanceof HTMLElement) el.focus({ preventScroll: true })
    } else if (tab === 'scene') (doc ? paper : top).current?.focus({ preventScroll: true })
  }, [phase, state.log.length, doc, tab])

  const leave = (el?: Element | null) => {
    if (tab === 'scene' && !doc) place.current = { y: window.scrollY, el }
  }
  const show = (w: Who<string>) => {
    from.current = document.activeElement
    setCard(w)
  }
  const close = () => {
    setCard(null)
    if (from.current instanceof HTMLElement) from.current.focus({ preventScroll: true })
  }

  const go = (change: Partial<Save>) => {
    place.current = null
    setDoc(null)
    setCard(null)
    setTab('scene')
    setSave(s => ({ ...s, ...change }))
  }
  const open = (id: string) => {
    leave(document.activeElement)
    setDoc(id)
    setCard(null)
    setTab('scene')
    setSave(s => (s.opened.includes(id) ? s : { ...s, opened: [...s.opened, id] }))
  }

  if (phase === 'debrief')
    return (
      <Debrief
        key={save.chapter}
        pack={pack}
        chapter={save.chapter}
        state={state}
        opened={opened}
        top={top}
        onLeave={onLeave}
        onNext={() => go({ chapter: save.chapter + 1, phase: 'scene' })}
        onRestart={() => go({ phase: 'scene', state: replay(story, state.log.filter(l => !chapter.scenes.some(x => x.id === l.scene))) })}
        onStartOver={() => go({ ...fresh(pack), phase: 'scene' })}
      />
    )

  const upcoming = next(story, state)
  const last = state.log.at(-1)
  const current = phase === 'scene' ? upcoming : last && sceneOf(pack, last.scene)
  const reached = [...state.log.map(l => sceneOf(pack, l.scene)), ...(phase === 'scene' && upcoming ? [upcoming] : [])].filter(s => chapter.scenes.includes(s))
  const inbox = [...new Set(reached.flatMap(s => s.docs ?? []))].reverse()

  return (
    <Show value={show}>
    <div className="app">
      <header className="bar">
        <button className="home" onClick={onLeave}>{pack.title}<small>Change desk</small></button>
        <span>{current && phase !== 'ending' ? `${current.day}, ${current.time}` : ''}</span>
      </header>
      <nav className="tabs" aria-label="Desk">
        {(['scene', 'inbox', 'notebook'] as Tab[]).map(t => (
          <button key={t} aria-pressed={tab === t} onClick={() => { setCard(null); if (t !== 'scene') leave(); else if (tab === 'scene') setDoc(null); setTab(t) }}>
            {t === 'scene' ? 'Now' : t === 'inbox' ? `Inbox (${inbox.length})` : 'Notebook'}
          </button>
        ))}
      </nav>
      <div className="desk" data-tab={tab}>
        <aside className="inbox" aria-label="Inbox">
          <h2>Inbox</h2>
          <ul>
            {inbox.map(id => (
              <li key={id}>
                <button className={opened.includes(id) ? 'mail read' : 'mail'} aria-current={doc === id} onClick={() => open(id)}>
                  <small>{docs[id].from}</small>
                  <span>{docs[id].title}</span>
                  {!opened.includes(id) && <em>Unread</em>}
                </button>
              </li>
            ))}
          </ul>
        </aside>
        <main>
          {doc && (
            <article className="paper">
              <button className="back" onClick={() => { setCard(null); setDoc(null) }}>Back to {current ? current.title.replace(/\.$/, '') : 'the desk'}</button>
              <p className="from">{docs[doc].kind} from {docs[doc].from}</p>
              <h1 ref={paper} tabIndex={-1}>{docs[doc].title}</h1>
              {split(pack.who, docs[doc].body).map((parts, i) => <p key={i}><Say parts={parts} /></p>)}
            </article>
          )}
          <div hidden={doc !== null}>
          {phase === 'scene' && upcoming ? (
            <SceneView
              pack={pack}
              key={upcoming.id}
              scene={upcoming}
              guide={chapter.guide}
              state={state}
              opened={opened}
              seen={seen}
              top={top}
              onOpen={open}
              onCommit={(picks, slip) => go({ phase: 'result', state: choose(story, state, picks, slip) })}
            />
          ) : phase === 'result' && last ? (
            <Result
              key={state.log.length}
              pack={pack}
              state={state}
              top={top}
              onUndo={() => go({ phase: 'scene', state: undo(story, state) })}
              onNext={() => go({ phase: upcoming ? 'scene' : 'ending' })}
            />
          ) : (
            <EndingView pack={pack} chapter={save.chapter} state={state} top={top} onDebrief={() => go({ phase: 'debrief' })} />
          )}
          </div>
        </main>
        <Notebook pack={pack} chapter={save.chapter} state={state} people={met(pack, state, upcoming && phase === 'scene' ? upcoming.id : undefined, opened)} />
      </div>
      {card && <Card key={card.name} who={card} state={state} onClose={close} />}
    </div>
    </Show>
  )
}

type Top = React.RefObject<HTMLHeadingElement | null>

function Title({ back, onPick }: { back: boolean; onPick: (p: Pack, skip: boolean) => void }) {
  const [saved, setSaved] = useState(false)
  useEffect(() => {
    if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return
    navigator.serviceWorker.register('./sw.js').then(() => navigator.serviceWorker.ready).then(() => setSaved(true)).catch(() => {})
  }, [])
  const top = useRef<HTMLHeadingElement>(null)
  useEffect(() => { if (back) top.current?.focus({ preventScroll: true }) }, [back])
  return (
    <main className="title">
      <Capitol />
      <h1 ref={top} tabIndex={-1}>Two Desks</h1>
      {saved && <p className="hint">Saved on this device. You can play with no internet.</p>}
      <p className="lead">It’s January 2027. A new Congress is one day old, and you’ve just started a job on the Hill. Which desk is yours?</p>
      <div className="desks">
        {packs.map(p => {
          const s = load(p)
          return (
            <section key={p.id}>
              <h2>{p.title}</h2>
              <p className="role">{p.role}</p>
              <p>{p.lead}</p>
              <div className="row">
                <button className="go" onClick={() => onPick(p, false)}>{s.phase === 'title' ? 'Start Monday' : s.phase === 'debrief' ? 'Read your debrief' : 'Pick up where you left off'}</button>
                {s.phase === 'title' && <button onClick={() => onPick(p, true)}>Skip to chapter 2</button>}
              </div>
              {s.phase === 'title' && <p className="hint">Skipping gives you a January that went fairly well. If you play chapter 1 first, your own choices carry over.</p>}
              {s.phase === 'debrief' && s.chapter === 0 && <p className="hint">Chapter 2 starts from the end of your debrief.</p>}
            </section>
          )
        })}
      </div>
      <p>Each chapter takes about 20 minutes. There’s no timer and no score. Read what lands on your desk, decide, and see what people do with it.</p>
      <p>The people, companies and bills are invented. The way the offices work is based on research into how real ones do.</p>
    </main>
  )
}

function Why({ pack, state, because }: { pack: Pack; state: State<string>; because: number[] }) {
  const from = because.map(i => state.log[i]).filter(e => e.scene !== state.log.at(-1)?.scene)
  if (!from.length) return null
  return (
    <div className="echo">
      <details>
        <summary>Why this happened</summary>
        {from.map(e => (
          <p key={e.scene}>
            <b>{sceneOf(pack, e.scene).day}, {sceneOf(pack, e.scene).title}.</b> You chose: {e.picks.map(p => sceneOf(pack, e.scene).options.find(o => o.id === p)!.label).join(' ')}
          </p>
        ))}
      </details>
    </div>
  )
}

function Lines({ pack, items, state }: { pack: Pack; items: Line[]; state: State<string> }) {
  const said = split(pack.who, items.map(l => l.text))
  return items.map((l, i) => (
    <div key={l.text}>
      <p><Say parts={said[i]} /></p>
      <Why pack={pack} state={state} because={l.because} />
    </div>
  ))
}

function useStep(top: Top, done: boolean) {
  const [asking, setAsking] = useState(done)
  const go = () => {
    setAsking(true)
    window.scrollTo(0, 0)
    top.current?.focus({ preventScroll: true })
  }
  return [asking, go] as const
}

type SceneProps = {
  pack: Pack
  scene: Scene<string>
  guide: Guide<string>
  state: State<string>
  opened: string[]
  seen: Set<string>
  top: Top
  onOpen: (id: string) => void
  onCommit: (picks: string[], slip?: Slip) => void
}

function SceneView({ pack, scene, guide, state, opened, seen, top, onOpen, onCommit }: SceneProps) {
  const [asking, ask] = useStep(top, seen.has(scene.id))
  const [begun, setBegun] = useState(false)
  const [picks, setPicks] = useState<string[]>([])
  const [reason, setReason] = useState('')
  const [forecast, setForecast] = useState('')
  const need = scene.pick ?? 1
  const open = options(state, scene)
  const body = lines(state, scene.body)
  const inBody = mentioned(pack.who, body.map(l => l.text))
  const stand = lines(state, guide.stand[scene.id]).map(l => l.text)
  const inStand = mentioned(pack.who, stand).filter(w => !inBody.includes(w))
  const others = mentioned(pack.who, open.map(o => o.label)).filter(w => !inBody.includes(w) && !inStand.includes(w))
  const before = new Set(state.log.flatMap(l => sceneOf(pack, l.scene).docs ?? []))
  const fresh = (scene.docs ?? []).filter(d => !before.has(d))
  const again = (scene.docs ?? []).filter(d => before.has(d))
  const ready = picks.length === need && (!scene.commit || (reason && forecast))
  const toggle = (id: string) =>
    setPicks(p => (need === 1 ? [id] : p.includes(id) ? p.filter(x => x !== id) : p.length < need ? [...p, id] : p))

  const look = looks[pack.id][scene.id]
  const toChoice = () => { seen.add(scene.id); ask() }
  const recap = (
    <section className="stand">
      <h2>Where things stand</h2>
      <ul>{split(inStand, stand).map((parts, i) => <li key={i}><Say parts={parts} /></li>)}</ul>
    </section>
  )

  return (
    <article className={asking ? 'scene asking' : 'scene'}>
      <p className="from">{scene.place}</p>
      <h1 ref={top} tabIndex={-1}>{scene.title}</h1>
      {!begun && !asking && <>
        <Stage look={look} state={state} where={scene.place} typing={false} />
        {recap}
        <div className="row">
          <button className="go" onClick={() => setBegun(true)}>Start</button>
          <button className="quiet" onClick={toChoice}>Skip to the choice</button>
        </div>
      </>}
      {begun && !asking && (
        <Player
          pack={pack}
          state={state}
          look={look}
          where={scene.place}
          items={beats(pack, scene.id, body)}
          skip="Skip to the choice"
          why={because => <Why pack={pack} state={state} because={because} />}
          onDone={toChoice}
        />
      )}
      {asking && <>
      <Stage look={look} state={state} where={scene.place} typing={false} />
      <details className="again-text">
        <summary>Read it again</summary>
        <div>{recap}<Lines pack={pack} items={body} state={state} /></div>
      </details>
      {scene.docs && (
        <div className="papers">
          {fresh.length > 0 && <h2>New on your desk</h2>}
          {fresh.map(id => (
            <button key={id} onClick={() => onOpen(id)}>
              {pack.docs[id].title}{opened.includes(id) ? '' : ' (unread)'}
            </button>
          ))}
          {again.length > 0 && (
            <p className="again">
              From before: {again.map((id, i) => <span key={id}>{i > 0 && ', '}<button className="name" onClick={() => onOpen(id)}>{pack.docs[id].title}</button></span>)}
            </p>
          )}
        </div>
      )}
      {guide.now[scene.id] && <p className="now">{guide.now[scene.id]}</p>}
      <fieldset>
        <legend>{scene.ask}</legend>
        {need > 1 && <p className="count" aria-live="polite">{picks.length} of {need} chosen</p>}
        {open.map(o => (
          <label key={o.id} className="opt">
            <input
              type={need === 1 ? 'radio' : 'checkbox'}
              name={scene.id}
              checked={picks.includes(o.id)}
              disabled={need > 1 && picks.length === need && !picks.includes(o.id)}
              onChange={() => toggle(o.id)}
            />
            <span>{o.label}</span>
          </label>
        ))}
        {others.length > 0 && (
          <p className="again">
            Who’s that? {others.map((w, i) => <span key={w.name}>{i > 0 && ', '}<Say parts={[{ text: w.name, who: w }]} /></span>)}
          </p>
        )}
      </fieldset>
      {scene.commit && picks.length === need && (
        <div className="slip">
          <p>This one counts, so say why. You’ll see your answers again at the end.</p>
          <Pick name="reason" ask="Your main reason" items={scene.commit.reasons} value={reason} onPick={setReason} />
          <Pick name="forecast" ask={scene.commit.forecastAsk} items={scene.commit.forecasts} value={forecast} onPick={setForecast} />
        </div>
      )}
      <button className="go" disabled={!ready} onClick={() => onCommit(picks, scene.commit ? { reason, forecast } : undefined)}>
        {need > 1 ? 'Go with these' : 'Do it'}
      </button>
      <p className="keys">Keys: number to choose, Tab to move, Enter to go, Esc to close a document.</p>
      </>}
    </article>
  )
}

function Result({ pack, state, top, onUndo, onNext }: { pack: Pack; state: State<string>; top: Top; onUndo: () => void; onNext: () => void }) {
  const last = state.log.at(-1)!
  const scene = sceneOf(pack, last.scene)
  const chosen = scene.options.filter(o => last.picks.includes(o.id))
  const [read, done] = useStep(top, false)
  const look = looks[pack.id][scene.id]
  const lesson = pack.chapters.find(c => c.scenes.includes(scene))!.guide.lessons[scene.id]
  return (
    <article className="scene">
      <p className="from">{scene.title}</p>
      <h1 ref={top} tabIndex={-1}>What happened</h1>
      {read ? (
        <details className="again-text">
          <summary>Read it again</summary>
          <div>
            {chosen.map(o => (
              <section key={o.id} className="outcome">
                <p className="chose">{o.label}</p>
                <Lines pack={pack} items={lines(state, o.result)} state={state} />
              </section>
            ))}
          </div>
        </details>
      ) : (
        <Player
          pack={pack}
          state={state}
          look={{ ...look, ...look.after }}
          where={look.after ? 'On television' : scene.place}
          items={chosen.flatMap(o => beats(pack, scene.id, lines(state, o.result), o.id).map(b => ({ ...b, head: o.label })))}
          skip="Skip to the end"
          why={because => <Why pack={pack} state={state} because={because} />}
          onDone={done}
        />
      )}
      {read && <>
      <section className="keep">
        <h2>Worth keeping</h2>
        <p>{lesson}</p>
      </section>
      <div className="row">
        <button className="go" onClick={onNext}>Continue</button>
        <button onClick={onUndo}>Take it back</button>
      </div>
      <p className="hint">Taking it back is fine. The debrief will mention your first choice.</p>
      </>}
    </article>
  )
}

function EndingView({ pack, chapter, state, top, onDebrief }: { pack: Pack; chapter: number; state: State<string>; top: Top; onDebrief: () => void }) {
  const end = ending(storyAt(pack, chapter), state)!
  const [read, done] = useStep(top, false)
  const text = lines(state, end.text)
  const last = state.log.at(-1)!.scene
  return (
    <article className="scene">
      <p className="from">{pack.chapters[chapter].later}</p>
      <h1 ref={top} tabIndex={-1}>{end.title}</h1>
      {read ? <>
        <Lines pack={pack} items={text} state={state} />
        <button className="go" onClick={onDebrief}>Look back over it</button>
      </> : (
        <Player
          pack={pack}
          state={state}
          look={{ place: looks[pack.id][last].place }}
          where={pack.chapters[chapter].later}
          items={beats(pack, last, text, '')}
          skip="Read it all at once"
          why={because => <Why pack={pack} state={state} because={because} />}
          onDone={done}
        />
      )}
    </article>
  )
}

function Notebook({ pack, chapter, state, people }: { pack: Pack; chapter: number; state: State<string>; people: Who<string>[] }) {
  const done = new Set(state.log.map(l => l.scene))
  return (
    <aside className="notebook" aria-label="Notebook">
      {pack.chapters[chapter].notebook.map(s => {
        const items = s.items.filter(i => done.has(i.after) && check(state, i.when).ok)
        if (!items.length && !s.empty) return null
        return (
          <section key={s.title}>
            <h2>{s.title}</h2>
            {items.length ? <ul className={s.warn ? 'gap' : undefined}>{items.map(i => <li key={i.text}>{i.text}</li>)}</ul> : <p>{s.empty}</p>}
          </section>
        )
      })}
      {people.length > 0 && (
        <section>
          <h2>Who’s who</h2>
          <p className="people">{people.map((w, i) => <span key={w.name}>{i > 0 && ', '}<Say parts={[{ text: w.name, who: w }]} /></span>)}</p>
        </section>
      )}
      {state.log.length > 0 && (
        <section>
          <h2>Worth keeping</h2>
          <ul>{state.log.map(l => pack.chapters.map(c => c.guide.lessons[l.scene]).find(Boolean)).map(t => <li key={t}>{t}</li>)}</ul>
        </section>
      )}
    </aside>
  )
}
