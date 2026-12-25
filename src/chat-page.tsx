import { useEffect, useRef, useState } from 'react'
import { today } from './cards'
import { addLine, removeLine, removeTalk, startTalk, unknownWords } from './chats'
import { course } from './course'
import { Page } from './pages'
import { ToPractice } from './practice-page'
import { current, replaceRoute, update, useStore } from './store'
import { useText } from './text'
import type { Line } from './types'
import { Bin, Cross, Left, Round, Signs, Up } from './ui'

const URL = import.meta.env.VITE_CHAT ?? (import.meta.env.DEV ? '/api/chat' : 'https://nasin.redshark.online/api/chat')
const PATIENCE = 25_000

async function answer(lines: Line[], signal: AbortSignal): Promise<string> {
  const response = await fetch(URL, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ course: course.id, lines: lines.slice(-10) }),
    signal: AbortSignal.any([signal, AbortSignal.timeout(PATIENCE)]),
  })
  if (!response.ok) throw new Error(String(response.status))
  return (await response.json()).line
}

const known = new Set(course.words.map(({ word }) => word))
const talksNow = () => current().chats[course.id] ?? []
const save = (talks: ReturnType<typeof talksNow>) => update({ chats: { ...current().chats, [course.id]: talks } })

export function Chats() {
  const { t, ui, messageCount } = useText()
  const talks = (useStore().chats[course.id] ?? []).filter(({ lines }) => lines.some(({ me }) => me))
  const { open, tasks } = course.chat!
  const task = tasks[today() % tasks.length]!
  const start = (line: string) => {
    const id = Date.now()
    save(startTalk(talksNow(), id, line))
    location.hash = `/chat/${id}`
  }
  return (
    <Page name="practice chats" title={ui('chatting')} back={<ToPractice />}>
      <div className="task">
        <span>{ui('task')}</span>
        <strong>{t(task.text)}</strong>
      </div>
      <button className="go" onClick={() => start(task.line)}>
        {ui('startTask')}
      </button>
      <button className="go quiet" onClick={() => start(open)}>
        {ui('startFree')}
      </button>
      <div className="list plain">
        <ul>
          {talks.map(({ id, lines }) => (
            <li key={id}>
              <a href={`#/chat/${id}`}>
                <span className="title">
                  <strong lang={course.lang}>{lines.find(({ me }) => me)!.line}</strong>
                  <span>{messageCount(lines.length)}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Page>
  )
}

export function Chatting({ id }: { id: number }) {
  const { t, ui, noWord, unknown } = useText()
  const lines = useStore().chats[course.id]?.find((talk) => talk.id === id)?.lines
  const [draft, setDraft] = useState('')
  const [status, setStatus] = useState<'idle' | 'waiting' | 'failed'>('idle')
  const [tapped, setTapped] = useState<{ at: number; word: string }>()
  const [removing, setRemoving] = useState(false)
  const asking = useRef<AbortController>(undefined)
  const list = useRef<HTMLUListElement>(null)

  useEffect(() => () => asking.current?.abort(), [])
  // The last message stays in view when it is new, and when the keyboard or a panel takes room.
  const toEnd = () => list.current?.scrollTo(0, list.current.scrollHeight)
  useEffect(() => void toEnd(), [lines?.length, status])
  useEffect(() => {
    if (!list.current) return
    const watch = new ResizeObserver(() => void toEnd())
    watch.observe(list.current)
    return () => watch.disconnect()
  }, [])
  if (!lines) return <Chats />

  const ask = async () => {
    asking.current?.abort()
    const { signal } = (asking.current = new AbortController())
    setStatus('waiting')
    try {
      const line = await answer(talksNow().find((talk) => talk.id === id)!.lines, signal)
      if (signal.aborted) return
      save(addLine(talksNow(), id, { line }))
      setStatus('idle')
    } catch {
      if (!signal.aborted) setStatus('failed')
    }
  }
  const send = () => {
    const line = draft.trim()
    if (!line || status === 'waiting') return
    save(addLine(talksNow(), id, { me: true, line }))
    setDraft('')
    setTapped(undefined)
    void ask()
  }
  const remove = (at: number) => {
    asking.current?.abort()
    setStatus('idle')
    setTapped(undefined)
    save(removeLine(talksNow(), id, at))
  }
  const entry = tapped && course.words.find(({ word }) => word === tapped.word.toLowerCase())
  const strange = unknownWords(draft, known)

  return (
    <main className="screen chatting">
      <header>
        <Round to="chat" label={ui('toChats')}>
          <Left />
        </Round>
        <h1>{ui('chatting')}</h1>
        <button className="round" aria-label={ui('removeChat')} onClick={() => setRemoving(true)}>
          <Bin />
        </button>
      </header>
      <ul className="lines" ref={list} aria-live="polite">
        {lines.map(({ me, line }, at) => (
          <li key={at} className={me ? 'mine' : undefined}>
            <p lang={course.lang}>
              {line.split(/(\p{L}+)/u).map((piece, i) =>
                i % 2 ? (
                  <button key={i} aria-pressed={tapped?.at === at && tapped.word === piece} onClick={() => setTapped({ at, word: piece })}>
                    {piece}
                  </button>
                ) : (
                  piece
                ),
              )}
            </p>
          </li>
        ))}
        {status === 'waiting' && (
          <li>
            <p className="writes" aria-label={ui('writes')}>
              <i />
              <i />
              <i />
            </p>
          </li>
        )}
      </ul>
      {removing ? (
        <div className="about-word" role="alertdialog" aria-label={ui('removeChat')}>
          <span>{ui('removeChatWhy')}</span>
          <button
            className="go"
            onClick={() => {
              replaceRoute('chat')
              save(removeTalk(talksNow(), id))
            }}
          >
            {ui('remove')}
          </button>
          <button className="go quiet" onClick={() => setRemoving(false)}>
            {ui('keep')}
          </button>
        </div>
      ) : (
        tapped && (
          <div className="about-word" role="status">
            {entry && <Signs line={entry.word} size={44} />}
            <span className="title">
              <strong lang={course.lang}>{tapped.word}</strong>
              <span>{entry ? t(entry.detail ?? entry.meaning) : noWord(tapped.word)}</span>
            </span>
            <button className="round" aria-label={ui('removeLine')} onClick={() => remove(tapped.at)}>
              <Bin />
            </button>
            <button className="round" aria-label={ui('close')} onClick={() => setTapped(undefined)}>
              <Cross />
            </button>
          </div>
        )
      )}
      {lines.at(-1)?.me && status !== 'waiting' && (
        <div className="unanswered" role="alert">
          {status === 'failed' && <span>{ui('noAnswer')}</span>}
          <button onClick={ask}>{ui('tryAgain')}</button>
        </div>
      )}
      {strange.length > 0 && (
        <p className="strange" role="status">
          {unknown(strange)}
        </p>
      )}
      <form
        onSubmit={(event) => {
          event.preventDefault()
          send()
        }}
      >
        <input
          value={draft}
          onChange={({ target }) => setDraft(target.value)}
          lang={course.lang}
          maxLength={300}
          enterKeyHint="send"
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          autoFocus={matchMedia('(hover: hover) and (pointer: fine)').matches}
          aria-label={ui('writeIn')}
          placeholder={ui('writeIn')}
        />
        <button className="round send" aria-label={ui('send')} disabled={!draft.trim() || status === 'waiting'}>
          <Up />
        </button>
      </form>
    </main>
  )
}
