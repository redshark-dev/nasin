import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { course } from './course'
import { nextPart, openParts } from './progress'
import { useStore } from './store'
import { useText } from './text'
import type { Part } from './types'
import { Grid, Lock, Picture, Round, Sliders } from './ui'

const SWIPE = 40

export function usePartName() {
  const { ui } = useText()
  return ({ lesson, part }: Part) => `${ui('lesson')} ${lesson}${part ? `, ${ui('part')} ${part}` : ''}`
}

export function Home() {
  const { t, ui } = useText()
  const name = usePartName()
  const state = useStore()
  const { parts } = course
  const done = state.done[course.id] ?? []
  const reachable = openParts(parts, done, state.open)
  const [at, setAt] = useState(() => {
    const last = parts.findIndex((part) => part.id === state.at[course.id])
    return Math.min(last < 0 ? nextPart(parts, done) : last, reachable - 1)
  })
  const track = useRef<HTMLDivElement>(null)
  const from = useRef<number>(undefined)
  const swiped = useRef(false)

  const drag = (distance: number) => track.current?.style.setProperty('--drag', `${distance}px`)
  const nudge = () => {
    drag(-22)
    setTimeout(drag, 180, 0)
  }
  const to = (i: number) => {
    if (i >= parts.length) return
    if (i >= reachable) nudge()
    else setAt(Math.max(0, i))
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') to(at + 1)
      if (event.key === 'ArrowLeft') to(at - 1)
      if (event.key === 'Enter' && !document.activeElement?.matches('button, a')) location.hash = `#/lesson/${parts[at]!.id}`
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [at, reachable])

  const move = (event: PointerEvent) => {
    if (from.current === undefined) return
    const distance = event.clientX - from.current
    if (Math.abs(distance) > 6) track.current?.classList.add('dragging')
    const blocked = distance > 0 ? at === 0 : at + 1 >= reachable
    drag(blocked ? Math.max(-22, Math.min(22, distance / 4)) : distance)
  }
  const release = (event: PointerEvent) => {
    if (from.current === undefined) return
    const distance = event.clientX - from.current
    from.current = undefined
    track.current?.classList.remove('dragging')
    drag(0)
    swiped.current = Math.abs(distance) > SWIPE
    if (swiped.current) to(distance < 0 ? at + 1 : at - 1)
  }

  return (
    <main className="screen home">
      <header>
        {done.length > 0 || state.open ? (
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
        {parts.map((part, i) => {
          if (Math.abs(i - at) > 3 || i > reachable + 1) return null
          const locked = i >= reachable
          return (
            <button
              key={part.id}
              className={`cover${locked ? ' closed' : ''}${i === at ? ' now' : ''}`}
              style={{ '--i': i - at } as CSSProperties}
              aria-label={`${name(part)}: ${locked ? ui('locked') : t(part.title)}`}
              aria-current={i === at || undefined}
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
      <a className="go" href={`#/lesson/${parts[at]!.id}`}>
        {ui(done.includes(parts[at]!.id) ? 'repeat' : 'start')}
      </a>
    </main>
  )
}
