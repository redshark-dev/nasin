import type { ReactNode } from 'react'
import { course } from './course'
import { words } from './order'
import { goBack, useStore } from './store'
import { useText } from './text'
import type { Form, Text, Word } from './types'

const Line = ({ d, size = 24, width = 2.8 }: { d: string; size?: number; width?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
)

export const House = () => <Line d="M4 11.5L12 4.5l8 7M6.5 10v9.5h11V10" size={26} />
export const Left = () => <Line d="M14.5 6l-6 6 6 6" />
export const Right = () => <Line d="M9.5 6l6 6-6 6" />
export const Arrow = () => <Line d="M5 12h13M12.5 6l6 6-6 6" />
export const Cross = () => <Line d="M7 7l10 10M17 7L7 17" size={22} />
export const Undo = () => <Line d="M8.5 5L4.5 9l4 4M5 9h9a5 5 0 0 1 0 10h-3" />
export const Glass = () => <Line d="M16.5 10.5a6 6 0 1 1-12 0a6 6 0 1 1 12 0M15 15l5 5" />
export const Out = () => <Line d="M8 16L17 7M9.5 7H17v7.5" size={16} width={3} />

export const Up = () => <Line d="M12 19V5.500M6 11.500l6-6 6 6" />
export const Bin = () => <Line d="M5 7.500h14M10 7V4.500h4V7M7 7.500l1 12h8l1-12" size={22} width={2.4} />

export const Triangle = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" aria-hidden>
    <path d="M8 5.500l10.500 6.500L8 18.500z" />
  </svg>
)

export const Speaker = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 11v6h4l6 5V6l-6 5z" fill="currentColor" />
    <path d="M20 10.5c2 2 2 5 0 7" />
  </svg>
)

export const Sliders = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden>
    <path d="M4 8h7M18 8h2M4 16h2M13 16h7" />
    <circle cx="14.5" cy="8" r="2.8" />
    <circle cx="9.5" cy="16" r="2.8" />
  </svg>
)

export const Grid = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    {[[4, 4], [13, 4], [4, 13], [13, 13]].map(([x, y]) => (
      <rect key={`${x}${y}`} x={x} y={y} width="7" height="7" rx="2.2" />
    ))}
  </svg>
)

export const Lock = () => (
  <svg className="lock" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d="M7.5 11V8a4.5 4.5 0 0 1 9 0v3" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
    <rect x="4" y="10" width="16" height="11.5" rx="3.6" fill="currentColor" />
    <path d="M12 14.5v2.6" stroke="var(--under)" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
)

export const Moon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
    <path d="M20.5 14.3A8.8 8.8 0 0 1 9.7 3.5a8.8 8.8 0 1 0 10.8 10.8z" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
)

export const Sun = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden>
    <circle cx="12" cy="12" r="4" fill="currentColor" />
    <path d="M12 2.5v1.5M12 20v1.5M2.5 12h1.5M20 12h1.5M5.3 5.3l1 1M17.7 17.7l1 1M5.3 18.7l1-1M17.7 6.3l1-1" />
  </svg>
)

/** Text in the learned language is a plain string and gets its own language tag. */
export const tag = (text: Text) => (typeof text === 'string' ? course.lang : undefined)

/** A name is as wide as its letters and its frame. */
const signWidth = (word: string) => (/^\p{Lu}/u.test(word) ? word.length + 1 : 1)
export const signCount = (line: string) => words(line).reduce((sum, word) => sum + signWidth(word), 0)

export function Signs({ line, size, label, pair, form, spelling }: { line: string; size: number; label?: string; pair?: boolean; form?: Form; spelling?: Record<string, string[]> }) {
  const chosen = useStore().forms[course.id]
  const { sign: draw } = course
  if (!draw) return null
  const all = words(line)
  const sign = (word: string, second?: boolean) => draw(word, spelling?.[word], second)
  const shown = form === 'both' ? all.flatMap((word) => [sign(word), sign(word, true)]) : all.map((word) => sign(word, form ? form === 'second' : chosen?.includes(word)))
  return (
    <span className={pair ? 'signs pair' : shown.length === 1 && signCount(line) === 1 ? 'signs one' : 'signs'} style={{ fontSize: Math.min(size, 262 / Math.max(...all.map(signWidth))) }} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {shown.map((sign, i) => (
        <span key={i}>{sign}</span>
      ))}
    </span>
  )
}

const files = import.meta.glob<string>('./pictures/*.svg', { eager: true, query: '?url', import: 'default' })
export const pictureUrl = (name: string) => files[`./pictures/${name}.svg`]

export const Picture = ({ name, alt, width }: { name: string; alt: string; width: number }) => (
  <img src={pictureUrl(name)} alt={alt} width={width} height={Math.round(width * 0.9375)} draggable={false} />
)

const Still = ({ word, size }: { word: string; size: number }) => <img className="still" loading="lazy" src={course.stills?.[word]} alt="" width={size} height={size} draggable={false} />

/** What stands for a word: its sign, a frame of its video, or a picture in a course that has neither. */
export const WordSign = ({ entry, size }: { entry: Word; size: number }) => (course.stills ? <Still word={entry.word} size={size} /> : course.sign ? <Signs line={entry.word} size={size} /> : entry.picture ? <Picture name={entry.picture} alt="" width={size * 1.3} /> : null)

/** What a part or a round of practice has taught. */
export function Learned({ words: learned }: { words: string[] }) {
  const { t } = useText()
  const count = learned.length
  return (
    <div className={course.stills ? 'learned stills' : course.sign ? 'learned' : 'learned plain'} data-count={count > 8 ? 5 : count > 6 ? 4 : count > 4 ? 3 : 2}>
      {learned.map((word) => {
        const signed = course.stills && course.words.find((entry) => entry.word === word)
        return (
          <span key={word}>
            {signed ? <Still word={word} size={count > 8 ? 48 : 64} /> : <Signs line={word} size={count > 8 ? 42 : 48} />}
            <span lang={signed ? undefined : course.lang} style={word.length > 10 ? { fontSize: 11 } : undefined}>
              {signed ? t(signed.meaning) : word}
            </span>
          </span>
        )
      })}
    </div>
  )
}

export const Round = ({ to, label, children }: { to: string; label: string; children: ReactNode }) => (
  <a className="round" href={`#/${to}`} aria-label={label} onClick={(event) => !event.metaKey && !event.ctrlKey && goBack(to) && event.preventDefault()}>
    {children}
  </a>
)

export function HomeButton() {
  const { ui } = useText()
  return (
    <Round to="" label={ui('home')}>
      <House />
    </Round>
  )
}
