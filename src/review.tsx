import { useEffect, useState, type ReactNode } from 'react'
import { loadSound, play, stop } from './audio'
import { dueWords, isReverse, nextDueIn, pickRound, reviewCard, today } from './cards'
import { course } from './course'
import { Film, loadFilm, SmallFilm } from './film'
import { Home, usePartName } from './home'
import { useKeys } from './lesson'
import { nextPart } from './progress'
import { backSize, frontSize } from './steps'
import { replaceRoute, update, useStore } from './store'
import { useText } from './text'
import type { Part, Word } from './types'
import { Arrow, HomeButton, Learned, Picture, Signs, Speaker, WordSign } from './ui'

type Item = { entry: Word; reverse: boolean; missed: boolean }

/** Takes the place of the page in the history, so one step back leaves the lessons however many follow each other. */
export function Onward({ next }: { next?: Part }) {
  const { t, ui } = useText()
  const name = usePartName()
  const to = next ? `lesson/${next.id}` : ''
  return (
    <a
      className="onward"
      href={`#/${to}`}
      onClick={(event) => {
        event.preventDefault()
        replaceRoute(to)
      }}
    >
      {next && <Picture name={next.picture} alt="" width={88} />}
      <span className="title">
        <span>{next ? name(next) : ui('soon')}</span>
        <strong>{next ? t(next.title) : ui('home')}</strong>
      </span>
      <span className="arrow">
        <Arrow />
      </span>
    </a>
  )
}

/** The end of a round of practice. */
export function Finished({ which, learned, note, back }: { which: string; learned: string[]; note?: string; back?: ReactNode }) {
  const { ui } = useText()
  const next = course.parts[nextPart(course.parts, useStore().done[course.id] ?? [])]
  return (
    <main className="screen finished">
      <header>{back ?? <HomeButton />}</header>
      <div className="summary">
        <span className="which">{which}</span>
        <h1 className="big">{ui('done')}</h1>
        <Learned words={learned} />
        {note && <span className="can">{note}</span>}
      </div>
      <Onward next={next} />
    </main>
  )
}

export function Review() {
  const { t, ui, listen, stepOf, howIn, wordCount, moreDue, backIn } = useText()
  const state = useStore()
  const done = state.done[course.id] ?? []
  const deck = state.cards[course.id] ?? {}
  const [day] = useState(today)
  const [round] = useState<Item[]>(() =>
    pickRound(course.words, done, deck, day).map((entry) => ({ entry, reverse: isReverse(deck[entry.word]), missed: false })),
  )
  const [queue, setQueue] = useState<Item[]>(round)
  const [finished, setFinished] = useState(0)
  const [turned, setTurned] = useState(false)

  useKeys()

  const head = queue[0]
  const nextWord = queue[1]?.entry.word
  useEffect(() => {
    for (const word of [head?.entry.word, nextWord]) {
      if (word && word in course.sounds) loadSound(word).catch(() => {})
      if (word && course.films) loadFilm(word).catch(() => {})
    }
    return stop
  }, [head?.entry.word, nextWord])

  if (!round.length) return <Home />

  if (!head) {
    const remaining = dueWords(course.words, done, deck, day).length
    const days = nextDueIn(course.words, done, deck, day)
    const count = round.length
    const note = remaining > 0 ? moreDue(remaining) : days === 1 ? ui('nextTomorrow') : days ? backIn(count, days) : ''
    return <Finished which={wordCount(count)} learned={round.map(({ entry }) => entry.word)} note={note} />
  }

  const { entry, reverse, missed } = head
  const meaning = t(entry.meaning)
  const detail = entry.detail && t(entry.detail)
  const answer = (knew: boolean) => {
    stop()
    const current = state.cards[course.id] ?? {}
    const updated = reviewCard(current[entry.word], knew, day, missed)
    update({ cards: { ...state.cards, [course.id]: { ...current, [entry.word]: updated } } })
    setTurned(false)
    if (knew) {
      setQueue(queue.slice(1))
      setFinished((n) => n + 1)
    } else {
      setQueue([...queue.slice(1), { ...head, missed: true }])
    }
  }

  return (
    <main className="screen lesson">
      <header>
        <HomeButton />
        <div className="dots" role="img" aria-label={stepOf(finished + 1, round.length)}>
          {round.map((_, j) => (
            <span key={j} className={j === finished ? 'now' : j < finished ? 'past' : ''} />
          ))}
        </div>
      </header>
      <div className="stage">
        <div className="under" />
        {turned ? (
          <button className="face back" aria-label={ui('flip')} onClick={() => setTurned(false)}>
            {course.films ? <SmallFilm key={entry.word} name={entry.word} /> : <WordSign entry={entry} size={80} />}
            {reverse && !course.films ? (
              <>
                <span className="big" lang={course.lang} style={{ fontSize: Math.min(56, frontSize(entry.word.length)) }}>
                  {entry.word}
                </span>
                <span className="big" style={{ fontSize: Math.min(28, backSize(meaning)) }}>
                  {meaning}
                </span>
              </>
            ) : (
              <>
                {!course.films && (
                  <span className="small" lang={course.lang} style={{ fontSize: 26 }}>
                    {entry.word}
                  </span>
                )}
                <span className="big" style={{ fontSize: backSize(meaning) }}>
                  {meaning}
                </span>
                {detail && <span className="sub">{detail}</span>}
              </>
            )}
          </button>
        ) : course.films && !reverse ? (
          <div className="face front filmed">
            <Film key={entry.word} name={entry.word} />
          </div>
        ) : (
          <button className="face front" aria-label={ui('turnOver')} onClick={() => setTurned(true)}>
            {reverse ? (
              <span className="big" style={{ fontSize: backSize(meaning) }}>
                {meaning}
              </span>
            ) : (
              <>
                <Signs line={entry.word} size={180} label={ui('sign')} />
                <span className="big" lang={course.lang} style={{ fontSize: frontSize(entry.word.length) }}>
                  {entry.word}
                </span>
              </>
            )}
          </button>
        )}
        {(turned || !reverse) && entry.word in course.sounds && (
          <button className="round play" aria-label={listen(entry.word)} onClick={() => play(entry.word)}>
            <Speaker />
          </button>
        )}
      </div>
      <div className="hint" role="status">
        <span>{turned ? ui('didYouKnow') : reverse ? (course.films ? ui('howSigned') : howIn(t(course.name))) : ui('rememberMeaning')}</span>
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
