import { use, useEffect, useState } from 'react'
import { dueWords, learnedWords, nextDueIn, today } from './cards'
import { course } from './course'
import { Home } from './home'
import { Walk } from './lesson'
import { words } from './order'
import { Page } from './pages'
import { audible, buildable, buildingRound, changingRound, listeningRound, pick, sentencesOf } from './practice'
import { Finished } from './review'
import { useStore } from './store'
import { useText } from './text'
import type { Step } from './types'
import { Left, Round, Signs } from './ui'

const POOL = 12

/** Opens finished lessons only until there is enough to choose from. */
export async function gather<T>(done: string[], fit: (steps: Step[]) => T[]) {
  const parts = course.parts.filter(({ id }) => done.includes(id))
  const found: T[] = []
  for (const { id } of pick(parts, parts.length, Math.random)) {
    if (found.length >= POOL) break
    found.push(...fit(await course.load(id).catch(() => [])))
  }
  return found
}

const ROUNDS = {
  listen: async (done: string[]): Promise<Step[]> => {
    const learned = learnedWords(course.words, done)
    const known = learned.map(({ word }) => word)
    return listeningRound(learned, await gather(done, (steps) => audible(sentencesOf(steps), known)))
  },
  change: async (done: string[]): Promise<Step[]> => changingRound((await course.loadChanges?.()) ?? [], done),
  build: async (done: string[]): Promise<Step[]> => buildingRound(await gather(done, buildable)),
}

export function ToPractice() {
  const { ui } = useText()
  return (
    <Round to="practice" label={ui('toPractice')}>
      <Left />
    </Round>
  )
}

export function Practice() {
  const { ui, dueCount, caughtUp } = useText()
  const { done, cards, open } = useStore()
  const finished = done[course.id] ?? []
  const deck = cards[course.id] ?? {}
  const day = today()
  const learned = learnedWords(course.words, finished).length
  const free = open.includes(course.id)
  if (!learned && !(free && course.chat)) return <Home />
  const due = dueWords(course.words, finished, deck, day).length
  // A question needs 2 wrong answers.
  const offered = course.practice.filter(({ exercise, from }) => (exercise === 'chat' && free) || (learned > 0 && (exercise !== 'listen' || learned > 2) && (!from || from.some((id) => finished.includes(id)))))
  const about = {
    review: { title: ui('review'), sub: due ? dueCount(due) : caughtUp(learned, nextDueIn(course.words, finished, deck, day) ?? 1) },
    listen: { title: ui('listening'), sub: ui('listeningSub') },
    build: { title: ui('building'), sub: ui('buildingSub') },
    change: { title: ui('changing'), sub: ui('changingSub') },
    read: { title: ui('reading'), sub: ui('readingSub') },
    chat: { title: ui('chatting'), sub: ui('chattingSub') },
    write: { title: ui('writing'), sub: ui('writingSub') },
  }
  return (
    <Page
      name="practice"
      title={ui('practice')}
      back={
        <Round to="all" label={ui('toLessons')}>
          <Left />
        </Round>
      }
    >
      <div className="list">
        <ul>
          {offered.map(({ exercise, sign }) => (
            <li key={exercise}>
              <a href={`#/${exercise}`} className={exercise === 'review' && due ? 'due' : undefined}>
                <Signs line={sign} size={44} />
                <span className="title">
                  <strong>{about[exercise].title}</strong>
                  <span>{about[exercise].sub}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Page>
  )
}

const TITLE = { listen: 'listening', build: 'building', change: 'changing' } as const
const prepared: { [exercise in keyof typeof ROUNDS]?: Promise<Step[]> } = {}

export function PracticeRound({ exercise }: { exercise: keyof typeof ROUNDS }) {
  const { ui } = useText()
  const done = useStore().done[course.id] ?? []
  const steps = use((prepared[exercise] ??= ROUNDS[exercise](done)))
  const [i, setI] = useState(0)
  useEffect(() => () => void delete prepared[exercise], [])
  if (!steps.length) return <Practice />
  if (i < steps.length) return <Walk steps={steps} i={i} next={() => setI(i + 1)} back={<ToPractice />} />
  const used = new Set(words(steps.map((step) => (step.kind === 'quiz' ? step.say : step.kind === 'build' ? step.answer : step.title)).join(' ')))
  return <Finished which={ui(TITLE[exercise])} learned={[...used].filter((word) => course.words.some((entry) => entry.word === word)).slice(0, 10)} back={<ToPractice />} />
}
