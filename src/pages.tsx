import type { ReactNode } from 'react'
import { play } from './audio'
import { dueWords, learnedWords, nextDueIn, today } from './cards'
import { course, courses } from './course'
import { Home, usePartName } from './home'
import { nextPart, overview, type State } from './progress'
import { update, useStore } from './store'
import { sources, useText } from './text'
import { words } from './order'
import { Arrow, HomeButton, Left, Lock, Moon, Out, Picture, Right, Round, Signs, Speaker, Sun } from './ui'

const isDark = ({ appearance }: State) => (appearance === 'auto' ? matchMedia('(prefers-color-scheme: dark)').matches : appearance === 'dark')

export function Welcome() {
  const { ui, language, listen } = useText()
  const dark = isDark(useStore())
  const other = language === 'en' ? 'de' : 'en'
  return (
    <main className="screen welcome">
      <header>
        <button className="round" lang={other} aria-label={other === 'de' ? 'Deutsch' : 'English'} onClick={() => update({ language: other })}>
          {other.toUpperCase()}
        </button>
        <button className="round" aria-label={ui(dark ? 'toLight' : 'toDark')} onClick={() => update({ appearance: dark ? 'light' : 'dark' })}>
          {dark ? <Sun /> : <Moon />}
        </button>
      </header>
      <div className="stage">
        <div className="under" />
        <div className="face front">
          <h1 className="big" lang="tok">
            kama <br />
            pona
          </h1>
          <span className="sub">{ui('welcome')}</span>
        </div>
        <button className="round play" aria-label={listen('kama pona')} onClick={() => play('kama pona')}>
          <Speaker />
        </button>
      </div>
      <div className="answers">
        <a className="go" href="#/start">
          {ui('letsGo')}
        </a>
        <a className="know" href="#/all" onClick={() => update({ started: true, open: [course.id] })}>
          {ui('know')}
        </a>
      </div>
    </main>
  )
}

export const Page = ({ name, title, back, children }: { name: string; title: string; back?: ReactNode; children: ReactNode }) => (
  <main className={`screen ${name}`}>
    <header>
      {back ?? <HomeButton />}
      <h1>{title}</h1>
    </header>
    {children}
  </main>
)

export function Overview() {
  const { t, ui, dueOf, caughtUp, wordCount } = useText()
  const { done, open, cards } = useStore()
  const finished = done[course.id] ?? []
  const deck = cards[course.id] ?? {}
  const day = today()
  const learned = learnedWords(course.words, finished)
  const due = learned.length ? dueWords(course.words, finished, deck, day).length : 0
  const days = learned.length && !due ? (nextDueIn(course.words, finished, deck, day) ?? 1) : 0
  return (
    <Page name="overview" title={ui('all')}>
      <div className="wides">
        {learned.length > 0 && (
          <a className="wide" href={course.practice.length > 1 ? '#/practice' : '#/review'}>
            <Picture name="lipu" alt="" width={84} />
            <span className="title">
              <strong>{ui('practice')}</strong>
              <span>{due > 0 ? dueOf(due, learned.length) : caughtUp(learned.length, days)}</span>
            </span>
          </a>
        )}
        <a className="wide" href="#/words">
          <Picture name="lipu-nimi" alt="" width={84} />
          <span className="title">
            <strong>{ui('dictionary')}</strong>
            <span>{wordCount(course.words.length)}</span>
          </span>
        </a>
      </div>
      <ul>
        {overview(course.parts, finished, open.includes(course.id)).map(({ lesson, status, part }) => {
          const inside = (
            <>
              <span className="art">{status === 'locked' ? <Lock /> : <Picture name={part.picture} alt="" width={98} />}</span>
              <span className="number">
                {ui('lesson')} {lesson}
              </span>
              <span className="name">{t(course.titles[lesson - 1]!)}</span>
            </>
          )
          return (
            <li key={lesson} className={status}>
              {status === 'locked' ? (
                <div>
                  {inside}
                  <span className="hidden">{ui('locked')}</span>
                </div>
              ) : (
                <a href={`#/lesson/${part.id}`}>{inside}</a>
              )}
            </li>
          )
        })}
      </ul>
    </Page>
  )
}

function Choice<T extends string>({ label, value, options, choose }: { label: string; value: T; options: [T, string][]; choose: (value: T) => void }) {
  return (
    <section>
      <h2>{label}</h2>
      <div className="choice" data-count={options.length} role="group" aria-label={label}>
        {options.map(([key, text]) => (
          <button key={key} aria-pressed={key === value} onClick={() => choose(key)}>
            {text}
          </button>
        ))}
      </div>
    </section>
  )
}

export function Settings() {
  const { t, ui, openWhy } = useText()
  const { language, appearance, open } = useStore()
  const all = open.includes(course.id)
  return (
    <Page name="settings" title={ui('settings')}>
      <section>
        <h2>{ui('youLearn')}</h2>
        <a className="row learning" href="#/courses">
          <Picture name={course.picture} alt="" width={72} />
          <strong>{t(course.name)}</strong>
          <Right />
        </a>
      </section>
      <Choice label={ui('language')} value={language} options={[['en', 'English'], ['de', 'Deutsch']]} choose={(language) => update({ language })} />
      <Choice
        label={ui('appearance')}
        value={appearance}
        options={[['auto', ui('auto')], ['light', ui('light')], ['dark', ui('dark')]]}
        choose={(appearance) => update({ appearance })}
      />
      <section>
        <h2>{ui('lessons')}</h2>
        <button className="row" role="switch" aria-checked={all} onClick={() => update({ open: all ? open.filter((id) => id !== course.id) : [...open, course.id] })}>
          <span>
            <strong>{ui('openAll')}</strong>
            <span>{openWhy(t(course.name))}</span>
          </span>
          <span className="switch" />
        </button>
      </section>
      <a className="row" href="#/about">
        <span>
          <strong>{ui('about')}</strong>
          <span>{ui('aboutSub')}</span>
        </span>
        <Right />
      </a>
    </Page>
  )
}

/** Loading again gives every part of the app the new course, and it is as quick as a start. */
function learn(id: string) {
  update({ course: id })
  location.replace('#/')
  if (id !== course.id) location.reload()
}

export function Courses() {
  const { t, ui } = useText()
  const name = usePartName()
  const { done } = useStore()
  return (
    <Page
      name="courses"
      title={ui('whichCourse')}
      back={
        <Round to="settings" label={ui('toSettings')}>
          <Left />
        </Round>
      }
    >
      <div className="choices">
        {courses.map(({ id, name: called, picture, parts }) => {
          const next = parts[nextPart(parts, done[id] ?? [])]
          return (
            <button key={id} aria-pressed={id === course.id} onClick={() => learn(id)}>
              <Picture name={picture} alt="" width={104} />
              <span className="title">
                <strong>{t(called)}</strong>
                <span>{next ? name(next) : ui('done')}</span>
              </span>
            </button>
          )
        })}
      </div>
    </Page>
  )
}

export function About() {
  const { t, ui } = useText()
  return (
    <Page
      name="about"
      title={ui('about')}
      back={
        <Round to="settings" label={ui('toSettings')}>
          <Left />
        </Round>
      }
    >
      <div className="sources">
        {sources.map(({ kind, name, url, text, license }) => (
          <section key={name}>
            <span>{t(kind)}</span>
            <h2>{name}</h2>
            <p>{t(text)}</p>
            <span className="links">
              <a href={url} target="_blank" rel="noopener">
                {url.includes('github.com') ? 'GitHub' : ui('website')}
                <Out />
              </a>
              {license && (
                <a href={license[1]} target="_blank" rel="noopener" aria-label={`${ui('license')}: ${license[0]}`}>
                  {license[0]}
                  <Out />
                </a>
              )}
            </span>
          </section>
        ))}
        <p className="thanks">{ui('thanks')}</p>
      </div>
    </Page>
  )
}

const LETTERS = ['aeiou', 'jklmn', 'pstw']

export function Done({ id }: { id: string }) {
  const { t, ui } = useText()
  const name = usePartName()
  const at = course.parts.findIndex((part) => part.id === id)
  const part = course.parts[at]
  const next = course.parts[at + 1]
  if (!part) return <Home />
  const learned = words(part.learned)
  return (
    <main className="screen finished">
      <header>
        <HomeButton />
      </header>
      <div className="summary">
        <span className="which">{name(part)}</span>
        <h1 className="big">{ui('done')}</h1>
        {learned.length ? (
          <div className={course.sign ? 'learned' : 'learned plain'} data-count={learned.length > 6 ? 4 : learned.length > 4 ? 3 : 2}>
            {learned.map((word) => (
              <span key={word}>
                <Signs line={word} size={48} />
                <span lang={course.lang}>{word}</span>
              </span>
            ))}
          </div>
        ) : (
          <div className="alphabet" lang="tok">
            {LETTERS.map((row) => (
              <div key={row}>
                {[...row].map((letter) => (
                  <span key={letter}>{letter}</span>
                ))}
              </div>
            ))}
          </div>
        )}
        <span className="can">{part.can ? t(part.can) : ui('learned')}</span>
      </div>
      <a className="onward" href={next ? `#/lesson/${next.id}` : '#/'}>
        {next && <Picture name={next.picture} alt="" width={88} />}
        <span className="title">
          <span>{next ? name(next) : ui('soon')}</span>
          <strong>{next ? t(next.title) : ui('home')}</strong>
        </span>
        <span className="arrow">
          <Arrow />
        </span>
      </a>
    </main>
  )
}
