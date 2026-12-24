import { use, useEffect, useState } from 'react'
import { dueWords, learnedWords, nextDueIn, today } from './cards'
import { course } from './course'
import { Home } from './home'
import { Walk } from './lesson'
import { words } from './order'
import { Page } from './pages'
import { audible, listeningRound, pick, sentencesOf } from './practice'
import { Finished } from './review'
import { useStore } from './store'
import { useText } from './text'
import type { Step } from './types'
import { Left, Round, Signs } from './ui'

const POOL = 12

/** Opens finished lessons only until there is enough to choose from. */
async function prepare(done: string[]) {
  const learned = learnedWords(course.words, done)
  const known = learned.map(({ word }) => word)
  const parts = course.parts.filter(({ id }) => done.includes(id))
  const sentences: ReturnType<typeof sentencesOf> = []
  for (const { id } of pick(parts, parts.length, Math.random)) {
    if (sentences.length >= POOL) break
    sentences.push(...audible(sentencesOf(await course.load(id).catch(() => [])), known))
  }
  return listeningRound(learned, sentences)
}

export function Practice() {
  const { ui, dueCount, caughtUp } = useText()
  const { done, cards } = useStore()
  const finished = done[course.id] ?? []
  const deck = cards[course.id] ?? {}
  const day = today()
  const learned = learnedWords(course.words, finished).length
  if (!learned) return <Home />
  const due = dueWords(course.words, finished, deck, day).length
  // A question needs 2 wrong answers.
  const offered = course.practice.filter(({ exercise }) => exercise !== 'listen' || learned > 2)
  const about = {
    review: { title: ui('review'), sub: due ? dueCount(due) : caughtUp(learned, nextDueIn(course.words, finished, deck, day) ?? 1) },
    listen: { title: ui('listening'), sub: ui('listeningSub') },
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

let prepared: Promise<Step[]> | undefined

export function Listening() {
  const { ui } = useText()
  const done = useStore().done[course.id] ?? []
  const steps = use((prepared ??= prepare(done)))
  const [i, setI] = useState(0)
  useEffect(() => () => void (prepared = undefined), [])
  if (!steps.length) return <Home />
  const back = (
    <Round to="practice" label={ui('toPractice')}>
      <Left />
    </Round>
  )
  if (i < steps.length) return <Walk steps={steps} i={i} next={() => setI(i + 1)} back={back} />
  const heard = steps.flatMap((step) => (step.kind === 'quiz' ? words(step.say!) : []))
  return <Finished which={ui('listening')} learned={[...new Set(heard)].slice(0, 10)} back={back} />
}
