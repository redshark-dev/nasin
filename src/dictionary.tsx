import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { loadSound, play, stop } from './audio'
import { course } from './course'
import { Film } from './film'
import { usePartName } from './home'
import { chooseForm, openParts } from './progress'
import { rest, search, type Findable } from './search'
import { frontSize } from './steps'
import { replaceRoute, update, useStore } from './store'
import { useText } from './text'
import type { Word } from './types'
import { Arrow, Cross, Glass, Left, Lock, Picture, Round, Signs, Speaker, WordSign } from './ui'

const alphabetical = [...course.words].sort((a, b) => (a.word < b.word ? -1 : 1))

function Entry({ entry }: { entry: Word }) {
  const { t, ui, listen, signNumber } = useText()
  const name = usePartName()
  const { done, open, forms } = useStore()
  const { parts } = course
  const chosen = forms[course.id] ?? []
  const all = open.includes(course.id)
  const choice = course.forms?.words.includes(entry.word) && (all || done[course.id]?.includes(course.forms.part))
  const at = parts.findIndex((part) => part.id === entry.part)
  const part = parts[at]!
  const locked = at >= openParts(parts, done[course.id] ?? [], all)
  const meaning = t(entry.meaning)
  const more = entry.detail && rest(meaning, t(entry.detail))
  const title = (
    <span className="title">
      <span>{name(part)}</span>
      <strong>{t(part.title)}</strong>
    </span>
  )
  return (
    <>
      <div className="stage">
        <div className="under" />
        <div className={course.films ? 'face front filmed' : 'face front'}>
          {course.films ? (
            <Film key={entry.word} name={entry.word} />
          ) : (
            <>
              <WordSign entry={entry} size={choice ? 110 : 164} />
              <h2 className="big" lang={course.lang} style={{ fontSize: frontSize(entry.word.length) }}>
                {entry.word}
              </h2>
            </>
          )}
          <p>
            <strong>{meaning}</strong>
            {more && <span>{more}</span>}
          </p>
          {choice && (
            <div className="forms" role="group" aria-label={ui('chooseSign')}>
              {[false, true].map((second, i) => (
                <button
                  key={i}
                  aria-label={signNumber(i + 1)}
                  aria-pressed={chosen.includes(entry.word) === second}
                  onClick={() => update({ forms: { ...forms, [course.id]: chooseForm(chosen, entry.word, second) } })}
                >
                  <Signs line={entry.word} form={second ? 'second' : 'first'} size={52} />
                </button>
              ))}
            </div>
          )}
        </div>
        {entry.word in course.sounds && (
          <button className="round play" aria-label={listen(entry.word)} onClick={() => play(entry.word)}>
            <Speaker />
          </button>
        )}
      </div>
      {locked ? (
        <div className="wide locked">
          <Lock />
          {title}
          <span className="hidden">{ui('locked')}</span>
        </div>
      ) : (
        <a className="wide" href={`#/lesson/${part.id}`}>
          <Picture name={part.picture} alt="" width={84} />
          {title}
          <span className="arrow">
            <Arrow />
          </span>
        </a>
      )}
    </>
  )
}

/** A phone shows the list or one word, a laptop shows both. */
export function Dictionary({ word }: { word: string }) {
  const { t, ui, language, searchIn: searchBoth, noWord, wordCount } = useText()
  const [query, setQuery] = useState('')
  const [words, setWords] = useState<Findable[]>(alphabetical)
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const top = useRef(0)
  const searchIn = course.films ? ui('searchMeaning') : searchBoth(t(course.name))
  const hits = search(course.films ? [...words].sort((a, b) => t(a.meaning).localeCompare(t(b.meaning), language)) : words, query, language)
  const entry = alphabetical.find((entry) => entry.word === word) ?? hits[0]?.entry

  // The list is there at once. Until the search words arrive, the search knows only the meanings.
  useEffect(() => {
    course.loadFind().then(
      (find) => setWords(alphabetical.map((entry) => ({ ...entry, find: find[entry.word] }))),
      () => {},
    )
  }, [])
  useLayoutEffect(() => {
    scrollTo(0, list.current?.offsetHeight ? top.current : 0)
  }, [word, query])
  useEffect(() => {
    if (word in course.sounds) loadSound(word).catch(() => {})
    return stop
  }, [word])

  const look = (query: string) => {
    top.current = 0
    setQuery(query)
    if (word) replaceRoute('words')
  }

  return (
    <main className={word ? 'screen dictionary open' : 'screen dictionary'}>
      <div className={course.sign || course.stills ? 'list' : 'list plain'} ref={list}>
        <header>
          <Round to="all" label={ui('toLessons')}>
            <Left />
          </Round>
          <h1>{ui('dictionary')}</h1>
          <form
            role="search"
            onSubmit={(event) => {
              event.preventDefault()
              input.current?.blur()
            }}
          >
            <Glass />
            <input
              ref={input}
              type="search"
              enterKeyHint="search"
              autoCapitalize="off"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              autoFocus={!word && matchMedia('(hover: hover) and (pointer: fine)').matches}
              aria-label={searchIn}
              placeholder={searchIn}
              value={query}
              onChange={(event) => look(event.target.value)}
            />
            {query && (
              <button
                type="button"
                aria-label={ui('clear')}
                onClick={() => {
                  look('')
                  input.current?.focus()
                }}
              >
                <Cross />
              </button>
            )}
          </form>
        </header>
        <span className="hidden" role="status">
          {query && wordCount(hits.length)}
        </span>
        {hits.length ? (
          <ul>
            {hits.map(({ entry: hit, shown }) => {
              const name = hit.word
              return (
              <li key={name}>
                <a
                  href={`#/words/${name}`}
                  className={name === entry?.word ? 'now' : undefined}
                  aria-current={name === word || undefined}
                  onClick={(event) => {
                    top.current = scrollY
                    if (!word) return
                    event.preventDefault()
                    replaceRoute(`words/${name}`)
                  }}
                >
                  {course.stills ? <WordSign entry={hit} size={60} /> : <Signs line={name} size={40} />}
                  <span className="title">
                    <strong lang={course.stills ? undefined : course.lang}>{course.stills ? t(hit.meaning) : name}</strong>
                    {!course.stills && <span>{t(shown)}</span>}
                  </span>
                </a>
              </li>
              )
            })}
          </ul>
        ) : (
          <p className="none">
            <strong>{noWord(query.trim())}</strong>
            <span>{ui('simpler')}</span>
          </p>
        )}
      </div>
      <div className="shown">
        <header>
          <Round to="words" label={ui('toDictionary')}>
            <Left />
          </Round>
        </header>
        {entry && <Entry entry={entry} />}
      </div>
    </main>
  )
}
