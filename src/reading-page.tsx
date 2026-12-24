import { use, useEffect, useState } from 'react'
import { loadSound, play, spoken, stop } from './audio'
import { learnedWords } from './cards'
import { course } from './course'
import { Home } from './home'
import { useKeys } from './lesson'
import { sentencesOf } from './practice'
import { gather, ToPractice } from './practice-page'
import { readable, readingRound, type Item } from './reading'
import { Finished } from './review'
import { backSigns, backSize, frontSigns } from './steps'
import { useStore } from './store'
import { useText } from './text'
import { signCount, Signs, Speaker } from './ui'

async function prepare(done: string[]) {
  const learned = learnedWords(course.words, done)
  const known = learned.map(({ word }) => word)
  return readingRound(learned, await gather(done, (steps) => readable(sentencesOf(steps), known)), course.names, done)
}

let prepared: Promise<Item[]> | undefined

const ASK = { sign: 'signMeaning', sentence: 'says', name: 'inFrame' } as const

export function Reading() {
  const { t, ui, listen, stepOf } = useText()
  const done = useStore().done[course.id] ?? []
  const round = use((prepared ??= prepare(done)))
  const [queue, setQueue] = useState(round)
  const [turned, setTurned] = useState(false)
  const [head, next] = queue

  useKeys()
  useEffect(() => () => void (prepared = undefined), [])
  useEffect(() => {
    for (const item of [head, next]) if (item) spoken(item.line).forEach((word) => loadSound(word).catch(() => {}))
    return stop
  }, [head, next])

  if (!round.length) return <Home />
  if (!head) return <Finished which={ui('reading')} learned={round.filter(({ kind }) => kind === 'sign').map(({ line }) => line)} back={<ToPractice />} />

  const { kind, line, spelling } = head
  const means = t(head.means)
  const finished = round.length - queue.length
  const answer = (knew: boolean) => {
    setTurned(false)
    setQueue(knew ? queue.slice(1) : [...queue.slice(1), head])
  }

  return (
    <main className="screen lesson">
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
        {turned ? (
          <button className={signCount(line) > 2 && kind !== 'name' ? 'face back low' : 'face back'} aria-label={ui('flip')} onClick={() => setTurned(false)}>
            {kind === 'name' ? (
              <span className="spelled" lang={course.lang} style={{ maxWidth: [5, 6].includes(Object.values(spelling).flat().length) ? 190 : 262 }}>
                {Object.values(spelling)
                  .flat()
                  .map((word, i) => (
                    <span key={i}>
                      <Signs line={word} size={36} />
                      <span>
                        <b>{word[0]}</b>
                        {word.slice(1)}
                      </span>
                    </span>
                  ))}
              </span>
            ) : (
              <>
                <Signs line={line} spelling={spelling} size={backSigns(signCount(line))} />
                <span className="small" lang={course.lang} style={{ fontSize: line.length > 32 ? 19 : line.length > 16 ? 22 : 26 }}>
                  {line}
                </span>
              </>
            )}
            <span className="big" lang={kind === 'name' ? course.lang : undefined} style={{ fontSize: Math.min(backSize(kind === 'name' ? line : means), kind === 'name' || means.length > 9 ? 40 : 56) }}>
              {kind === 'name' ? line : means}
            </span>
            {kind === 'name' ? <span className="sub">{means}</span> : head.detail && <span className="sub">{t(head.detail)}</span>}
          </button>
        ) : (
          <button className="face front" aria-label={ui('turnOver')} onClick={() => setTurned(true)}>
            <Signs line={line} spelling={spelling} size={frontSigns(signCount(line), kind !== 'sign')} label={ui('sign')} />
          </button>
        )}
        {/* Names have no recording. */}
        {turned && kind !== 'name' && (
          <button className="round play" aria-label={listen(line)} onClick={() => play(line)}>
            <Speaker />
          </button>
        )}
      </div>
      <div className="hint" role="status">
        <span>{ui(turned ? 'didYouKnow' : ASK[kind])}</span>
      </div>
      <div className="answers">
        {turned ? (
          <div className="options">
            <button className="option" data-key="1" onClick={() => answer(false)}>
              {ui('notYet')}
            </button>
            <button className="option" data-key="2" onClick={() => answer(true)}>
              {ui('knew')}
            </button>
          </div>
        ) : (
          <button className="go" onClick={() => setTurned(true)}>
            {ui('turnOver')}
          </button>
        )}
      </div>
    </main>
  )
}
