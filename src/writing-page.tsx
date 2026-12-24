import { use, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { loadSound, play, stop } from './audio'
import { learnedWords } from './cards'
import { course } from './course'
import { Home } from './home'
import { useKeys } from './lesson'
import { ToPractice } from './practice-page'
import { pick } from './practice'
import { Finished } from './review'
import { useStore } from './store'
import { useText } from './text'
import { Speaker, Undo } from './ui'
import { toPath, under, type Point } from './writing'

const ROUND = 5

type Strokes = Awaited<ReturnType<NonNullable<typeof course.loadStrokes>>>

let strokes: Promise<Strokes | undefined> | undefined

function Pad({ sign, stage, ink, add }: { sign: string[]; stage: Stage; ink: Point[][]; add: (line: Point[]) => void }) {
  const { ui } = useText()
  const live = useRef<SVGPathElement>(null)
  const line = useRef<{ id: number; points: Point[]; toPad: DOMMatrix } | undefined>(undefined)
  const { x, y, scale } = stage === 'compare' ? under(ink, sign) : { x: 0, y: 0, scale: 1 }

  const follow = ({ nativeEvent }: PointerEvent) => {
    const current = line.current
    if (current?.id !== nativeEvent.pointerId) return
    const events = nativeEvent.getCoalescedEvents?.() ?? []
    for (const { clientX, clientY } of events.length ? events : [nativeEvent]) {
      const at = new DOMPoint(clientX, clientY).matrixTransform(current.toPad)
      current.points.push([at.x, at.y])
    }
    live.current!.setAttribute('d', toPath(current.points))
  }
  const finish = (event: PointerEvent) => {
    if (line.current?.id !== event.pointerId) return
    const { points } = line.current
    line.current = undefined
    live.current!.removeAttribute('d')
    add(points)
  }

  return (
    <svg
      className="pad"
      viewBox="0 0 1000 1000"
      role="img"
      aria-label={ui('draw')}
      onPointerDown={(event) => {
        if (stage === 'compare' || line.current || event.button) return
        event.currentTarget.setPointerCapture(event.pointerId)
        line.current = { id: event.pointerId, points: [], toPad: event.currentTarget.getScreenCTM()!.inverse() }
        follow(event)
      }}
      onPointerMove={follow}
      onPointerUp={finish}
      onPointerCancel={finish}
    >
      {stage !== 'write' && (
        <g className={stage === 'show' ? 'model drawing' : 'model'} transform={`translate(${x} ${y}) scale(${scale})`}>
          {sign.map((d, i) => (
            <path key={i} d={d} pathLength={1} style={{ '--i': i } as CSSProperties} />
          ))}
        </g>
      )}
      <g className="ink">
        {ink.map((points, i) => (
          <path key={i} d={toPath(points)} />
        ))}
        <path ref={live} />
      </g>
    </svg>
  )
}

type Stage = 'write' | 'show' | 'compare'

export function Writing() {
  const { t, ui, listen, stepOf } = useText()
  const state = useStore()
  const done = state.done[course.id] ?? []
  const signs = use((strokes ??= course.loadStrokes?.() ?? Promise.resolve(undefined)))
  const [round] = useState(() => pick(learnedWords(course.words, done), ROUND, Math.random))
  const [queue, setQueue] = useState(round)
  const [stage, setStage] = useState<Stage>('write')
  const [ink, setInk] = useState<Point[][]>([])
  const [head, next] = queue

  useKeys()
  useEffect(() => {
    for (const entry of [head, next]) if (entry) loadSound(entry.word).catch(() => {})
    return stop
  }, [head, next])

  if (!signs || !round.length) return <Home />
  if (!head) return <Finished which={ui('writing')} learned={round.map(({ word }) => word)} back={<ToPractice />} />

  const { word } = head
  const sign = (state.forms[course.id]?.includes(word) && signs.second[word]) || signs.first[word]!
  const finished = round.length - queue.length
  const comparing = stage === 'compare'
  const answer = (matches: boolean) => {
    setStage('write')
    setInk([])
    setQueue(matches ? queue.slice(1) : [...queue.slice(1), head])
  }

  return (
    <main className="screen lesson writing">
      <header>
        <ToPractice />
        <div className="dots" role="img" aria-label={stepOf(finished + 1, round.length)}>
          {round.map((_, i) => (
            <span key={i} className={i === finished ? 'now' : i < finished ? 'past' : ''} />
          ))}
        </div>
      </header>
      <div className="stage">
        <div className="under" />
        <div className={comparing ? 'face back' : 'face front'}>
          <span className="big" lang={course.lang} style={word.length > 9 ? { fontSize: 20 } : undefined}>
            {word}
          </span>
          <span className="sub">{t(head.meaning)}</span>
          <Pad sign={sign} stage={stage} ink={ink} add={(line) => setInk((ink) => [...ink, line])} />
        </div>
        {ink.length > 0 && !comparing && (
          <button className="round undo" aria-label={ui('undo')} onClick={() => setInk(ink.slice(0, -1))}>
            <Undo />
          </button>
        )}
        <button className="round play" aria-label={listen(word)} onClick={() => play(word)}>
          <Speaker />
        </button>
      </div>
      <div className="hint" role="status">
        <span>{ui(comparing ? 'matches' : stage === 'show' ? 'trace' : 'draw')}</span>
      </div>
      <div className="answers">
        {comparing ? (
          <div className="options">
            <button className="option" data-key="1" onClick={() => answer(false)}>
              {ui('notYet')}
            </button>
            <button className="option" data-key="2" onClick={() => answer(true)}>
              {ui('knew')}
            </button>
          </div>
        ) : stage === 'write' && !ink.length ? (
          <button className="go" onClick={() => setStage('show')}>
            {ui('showMe')}
          </button>
        ) : (
          <button className="go" onClick={() => setStage('compare')}>
            {ui('compare')}
          </button>
        )}
      </div>
    </main>
  )
}
