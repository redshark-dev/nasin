import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { dueWords, today } from './cards'
import { course } from './course'
import { nextPart, openParts } from './progress'
import { useStore } from './store'
import { useText } from './text'
import type { Part } from './types'
import { Grid, Lock, Picture, Round, Sliders } from './ui'

const SWIPE = 40

type Item = { kind: 'part'; part: Part; locked: boolean } | { kind: 'review'; due: number }

export function usePartName() {
  const { ui } = useText()
  return ({ lesson, part }: Part) => `${ui('lesson')} ${lesson}${part ? `, ${ui('part')} ${part}` : ''}`
}

export function Home() {
  const { t, ui, dueCount } = useText()
  const name = usePartName()
  const state = useStore()
  const { parts } = course
  const done = state.done[course.id] ?? []
  const deck = state.cards[course.id] ?? {}
  const due = dueWords(course.words, done, deck, today()).length
  const next = nextPart(parts, done)
  const openCount = openParts(parts, done, state.open.includes(course.id))
  const reviewAt = due > 0 ? Math.min(next, openCount) : -1
  const items: Item[] = parts.map((part, i) => ({ kind: 'part', part, locked: i >= openCount }))
  if (reviewAt >= 0) items.splice(reviewAt, 0, { kind: 'review', due })
  const reachable = openCount + (reviewAt >= 0 ? 1 : 0)

  const [at, setAt] = useState(() => {
    if (reviewAt >= 0) return reviewAt
    const last = parts.findIndex((part) => part.id === state.at[course.id])
    return Math.min(last < 0 ? next : last, openCount - 1)
  })
  const active = Math.min(at, reachable - 1)
  const current = items[active]!
  const href = current.kind === 'review' ? '#/review' : `#/lesson/${current.part.id}`
  const track = useRef<HTMLDivElement>(null)
  const from = useRef<number>(undefined)
  const swiped = useRef(false)

  const drag = (distance: number) => track.current?.style.setProperty('--drag', `${distance}px`)
  const nudge = () => {
    drag(-22)
    setTimeout(drag, 180, 0)
  }
  const to = (i: number) => {
    if (i >= items.length) return
    if (i >= reachable) nudge()
    else setAt(Math.max(0, i))
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') to(active + 1)
      if (event.key === 'ArrowLeft') to(active - 1)
      if (event.key === 'Enter' && !document.activeElement?.matches('button, a')) location.hash = href
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [active, reachable, href])

  const move = (event: PointerEvent) => {
    if (from.current === undefined) return
    const distance = event.clientX - from.current
    if (Math.abs(distance) > 6) track.current?.classList.add('dragging')
    const blocked = distance > 0 ? active === 0 : active + 1 >= reachable
    drag(blocked ? Math.max(-22, Math.min(22, distance / 4)) : distance)
  }
  const release = (event: PointerEvent) => {
    if (from.current === undefined) return
    // The browser took the finger to scroll and reports position 0.
    const distance = event.type === 'pointercancel' ? 0 : event.clientX - from.current
    from.current = undefined
    track.current?.classList.remove('dragging')
    drag(0)
    swiped.current = Math.abs(distance) > SWIPE
    if (swiped.current) to(distance < 0 ? active + 1 : active - 1)
  }

  return (
    <main className="screen home">
      <header>
        {done.length > 0 || state.open.includes(course.id) ? (
          <Round to="all" label={ui('all')}>
            <Grid />
          </Round>
        ) : (
          <span />
        )}
        <Round to="settings" label={ui('settings')}>
          <Sliders />
        </Round>
      </header>
      <div
        className="track"
        ref={track}
        onPointerDown={(event) => {
          from.current = event.clientX
          swiped.current = false
        }}
        onPointerMove={move}
        onPointerUp={release}
        onPointerCancel={release}
        onPointerLeave={release}
      >
        {items.map((item, i) => {
          if (Math.abs(i - active) > 3 || i > reachable + 1) return null
          if (item.kind === 'review') {
            return (
              <button
                key="review"
                className={`cover${i === active ? ' now' : ''}`}
                style={{ '--i': i - active } as CSSProperties}
                aria-label={`${dueCount(item.due)}: ${ui('review')}`}
                aria-current={i === active || undefined}
                onClick={() => {
                  if (!swiped.current) to(i)
                  swiped.current = false
                }}
              >
                <Picture name="lipu" alt="" width={236} />
                <span className="caption">
                  <span>{dueCount(item.due)}</span>
                  <span className="big">{ui('review')}</span>
                </span>
              </button>
            )
          }
          const { part, locked } = item
          return (
            <button
              key={part.id}
              className={`cover${locked ? ' closed' : ''}${i === active ? ' now' : ''}`}
              style={{ '--i': i - active } as CSSProperties}
              aria-label={`${name(part)}: ${locked ? ui('locked') : t(part.title)}`}
              aria-current={i === active || undefined}
              onClick={() => {
                if (!swiped.current) to(i)
                swiped.current = false
              }}
            >
              {locked ? <Lock /> : <Picture name={part.picture} alt="" width={236} />}
              <span className="caption">
                <span>{name(part)}</span>
                <span className="big">{t(part.title)}</span>
              </span>
            </button>
          )
        })}
      </div>
      <a className="go" href={href}>
        {current.kind === 'review' ? ui('start') : ui(done.includes(current.part.id) ? 'repeat' : 'start')}
      </a>
    </main>
  )
}
