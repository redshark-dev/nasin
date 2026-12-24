import { use, useEffect, type ReactNode } from 'react'
import { preload } from 'react-dom'
import { loadSound, spoken, stop } from './audio'
import { seedPart, today } from './cards'
import { course } from './course'
import { loadFilm } from './film'
import { Home } from './home'
import { nextPart } from './progress'
import { needs, StepView } from './steps'
import { replaceRoute, update, useStore } from './store'
import { useText } from './text'
import type { Step } from './types'
import { HomeButton, pictureUrl } from './ui'

const loaded = new Map<string, Promise<Step[]>>()
function load(id: string) {
  const steps = loaded.get(id) ?? course.load(id)
  loaded.set(id, steps)
  return steps
}

/** Key 1 to 9 taps the answer with that number, Enter goes on. */
export function useKeys() {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return
      const onControl = document.activeElement?.matches('button, a')
      const target = event.key === 'Enter' ? !onControl && '.go' : /^[1-9]$/.test(event.key) && `[data-key="${event.key}"]`
      if (target) document.querySelector<HTMLElement>(target)?.click()
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])
}

function useStep(steps: Step[], i: number) {
  useKeys()
  useEffect(() => {
    for (const step of steps.slice(i, i + 2)) {
      const { line, picture, film } = needs(step)
      // A sound that fails here is fetched again on the tap, which also reports the error.
      spoken(line).forEach((word) => loadSound(word).catch(() => {}))
      if (film) loadFilm(film).catch(() => {})
      const url = picture && pictureUrl(picture)
      if (url) preload(url, { as: 'image' })
    }
    return stop
  }, [steps[i]])
}

function useSteps(id: string, at: number) {
  const { language } = useText()
  const steps = use(load(id)).filter((step) => !step.only || step.only === language)
  return { steps, i: Math.min(at, steps.length - 1) }
}

export function Introduction({ at }: { at: number }) {
  const { steps, i } = useSteps('0', at)
  useStep(steps, i)
  const next = () => {
    if (i < steps.length - 1) return replaceRoute(`start/${i + 1}`)
    update({ started: true })
    replaceRoute('')
  }
  return (
    <main className="screen introduction">
      <StepView step={steps[i]!} next={next} tall />
    </main>
  )
}

export function Lesson({ id, at }: { id: string; at: number }) {
  return course.parts.some((part) => part.id === id) ? <Steps id={id} at={at} /> : <Home />
}

function Steps({ id, at }: { id: string; at: number }) {
  const state = useStore()
  const { steps, i } = useSteps(id, at)
  useEffect(() => update({ at: { ...state.at, [course.id]: id } }), [id])
  const next = () => {
    if (i < steps.length - 1) return replaceRoute(`lesson/${id}/${i + 1}`)
    const done = [...new Set([...(state.done[course.id] ?? []), id])]
    const following = course.parts[course.parts.findIndex((part) => part.id === id) + 1] ?? course.parts[nextPart(course.parts, done)]
    const deck = seedPart(state.cards[course.id] ?? {}, course.words, id, today())
    update({
      done: { ...state.done, [course.id]: done },
      at: { ...state.at, [course.id]: following?.id ?? id },
      ...(deck !== state.cards[course.id] ? { cards: { ...state.cards, [course.id]: deck } } : {}),
    })
    replaceRoute(`done/${id}`)
  }
  return <Walk steps={steps} i={i} next={next} back={<HomeButton />} />
}

export function Walk({ steps, i, next, back }: { steps: Step[]; i: number; next: () => void; back: ReactNode }) {
  const { stepOf } = useText()
  useStep(steps, i)
  return (
    <main className="screen lesson">
      <header>
        {back}
        <div className="dots" role="img" aria-label={stepOf(i + 1, steps.length)}>
          {steps.map((_, j) => (
            <span key={j} className={j === i ? 'now' : j < i ? 'past' : ''} />
          ))}
        </div>
      </header>
      <StepView key={i} step={steps[i]!} next={next} />
    </main>
  )
}
