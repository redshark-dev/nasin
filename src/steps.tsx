import { Fragment, useState, type CSSProperties, type ReactNode } from 'react'
import { play, spoken } from './audio'
import { course } from './course'
import { Film, SmallFilm } from './film'
import { matches, rightSoFar, shuffle, words } from './order'
import { useText } from './text'
import type { Build, Changing, Chat, Match, Option, Place, Quiz, Read, Sounds, Step } from './types'
import { Out, Picture, signCount, Signs, Speaker, tag } from './ui'

type Props<S> = { step: S; next: () => void; tall?: boolean }

export const frontSize = (n: number) => (n <= 8 ? 60 : n <= 10 ? 52 : n <= 12 ? 42 : n <= 15 ? 36 : n <= 20 ? 30 : n <= 28 ? 28 : 25)
export const backSize = (text: string) => {
  const longest = Math.max(...text.split(' ').map((word) => word.length))
  return text.length <= 13 ? (longest > 11 ? 36 : longest > 9 ? 46 : 56) : text.length <= 28 ? 36 : text.length <= 50 ? 28 : 23
}
export const frontSigns = (n: number, withWord = true) => (n === 1 ? (withWord ? 180 : 238) : n === 2 ? (withWord ? 122 : 174) : n <= 5 ? 250 / n : n <= 10 ? 46 : 36)
export const backSigns = (n: number) => (n <= 2 ? 80 : n <= 6 ? 42 : n <= 10 ? 34 : 27)

/** The card, the line under it and what can be tapped. Every kind of step has this frame. */
const Frame = ({ card, hint, children }: { card: ReactNode; hint: ReactNode; children: ReactNode }) => (
  <>
    <div className="stage">
      <div className="under" />
      {card}
    </div>
    <div className="hint" role="status">
      <span>{hint}</span>
    </div>
    <div className="answers">{children}</div>
  </>
)

export function Go({ next }: { next: () => void }) {
  const { ui } = useText()
  return (
    <button className="go" onClick={next}>
      {ui('go')}
    </button>
  )
}

function Play({ line }: { line: string }) {
  const { listen } = useText()
  if (!spoken(line).length) return null
  return (
    <button className="round play" aria-label={listen(line)} onClick={() => play(line)}>
      <Speaker />
    </button>
  )
}

function Strong({ text, part }: { text: string; part?: string }) {
  if (!part) return text
  const at = text.indexOf(part)
  return (
    <>
      <span className="dim">{text.slice(0, at)}</span>
      {part}
      <span className="dim">{text.slice(at + part.length)}</span>
    </>
  )
}

const Tiles = ({ tiles }: { tiles: string[] }) => (
  <span className="tiles" lang={course.lang}>
    {tiles.map((tile) => (
      <span key={tile}>{tile}</span>
    ))}
  </span>
)

function Back({ film, picture, signs, form, small, big, strong, tiles, sub, extra, size, flip }: Quiz['back'] & { flip: () => void }) {
  const { t, ui } = useText()
  return (
    <button className={`face back${signs && signCount(signs) > 2 ? ' low' : ''}`} aria-label={ui('flip')} onClick={flip}>
      {film && <SmallFilm name={film} />}
      {picture && <Picture name={picture} alt="" width={150} />}
      {signs && <Signs line={signs} form={form} size={backSigns(signCount(signs))} />}
      {small && (
        <span className="small" lang={course.lang} style={{ fontSize: small.length > 32 ? 19 : small.length > 16 ? 22 : 26 }}>
          {small}
        </span>
      )}
      {tiles && <Tiles tiles={tiles} />}
      {big && (
        <span className="big" lang={tag(big)} style={{ fontSize: size ?? backSize(t(big)) }}>
          <Strong text={t(big)} part={strong} />
        </span>
      )}
      {sub && <span className="sub">{t(sub)}</span>}
      {extra && <span className="extra">{t(extra)}</span>}
    </button>
  )
}

function Answer({ option }: { option: Option }) {
  const { t, ui } = useText()
  return typeof option === 'object' && 'sign' in option ? <Signs line={option.sign} size={46} label={ui('sign')} /> : t(option)
}

function QuizStep({ step, next, tall }: Props<Quiz>) {
  const { t, ui } = useText()
  const [tried, setTried] = useState<number[]>([])
  const { front, back, options, right } = step
  const solved = tried.includes(right)
  const word = front.word && t(front.word)
  const long = options.some((option) => !(typeof option === 'object' && 'sign' in option) && t(option).length > (options.length > 2 ? 8 : 15))
  const said = solved ? (step.sayBack ?? step.say) : step.quiet || front.ear ? undefined : step.say
  const both = front.form === 'both'
  const signs = front.signs && (both ? 2 : signCount(front.signs))
  return (
    <Frame
      hint={solved ? ui('yes') : t(tried.length ? step.wrong : step.ask)}
      card={
        <>
          {solved ? (
            <Back {...back} flip={() => setTried([])} />
          ) : (
            <div className={`face front${front.picture ? ' pictured' : front.film ? ' filmed' : ''}`}>
              {front.film && <Film key={front.film} name={front.film} />}
              {front.picture && <Picture name={front.picture} alt={front.alt ? t(front.alt) : ''} width={tall ? 262 : 220} />}
              {front.signs && signs && <Signs line={front.signs} form={front.form} size={frontSigns(signs, !!word || both)} pair={signs === 2 && !word && !both} label={ui('sign')} />}
              {front.tiles && <Tiles tiles={front.tiles} />}
              {front.many && (
                <span className="many">
                  {words(front.many).map((one) => (
                    <Signs key={one} line={one} size={50} />
                  ))}
                </span>
              )}
              {front.ear && step.say && (
                <button className="ear" aria-label={ui('playSound')} onClick={() => play(step.say!)}>
                  <Speaker size={64} />
                </button>
              )}
              {word && (
                <span className="big" lang={tag(front.word!)} style={{ fontSize: front.size ?? (tall && word.length <= 8 ? 68 : frontSize(word.length)) }}>
                  <Strong text={word} part={front.strong} />
                </span>
              )}
            </div>
          )}
          {said && <Play line={said} />}
        </>
      }
    >
      {solved ? (
        <Go next={next} />
      ) : (
        <div className={`options${long ? ' long' : ''}`} data-count={options.length}>
          {options.map((option, i) => (
            <button key={i} className={tried.includes(i) ? 'option off' : 'option'} data-key={i + 1} lang={typeof option === 'object' && 'sign' in option ? undefined : tag(option)} onClick={() => setTried([...tried, i])}>
              <Answer option={option} />
            </button>
          ))}
        </div>
      )}
    </Frame>
  )
}

function SoundsStep({ step, next }: Props<Sounds>) {
  const { t, ui } = useText()
  const [at, set] = useState(0)
  const [letter, word] = step.sounds[at]!
  const note = step.notes?.[letter]
  return (
    <Frame
      hint={t(note ?? step.hint)}
      card={
        <>
          <div className="face front letter" lang={course.lang}>
            <span className="big">{letter}</span>
            <span className="example">
              <Strong text={word} part={letter} />
            </span>
          </div>
          <button className="round play" aria-label={ui('again')} onClick={() => play(word)}>
            <Speaker />
          </button>
        </>
      }
    >
      <div className="letters" style={{ '--columns': step.sounds.length > 5 ? 4 : 5 } as CSSProperties}>
        {step.sounds.map(([one, example], i) => (
          <button
            key={one}
            lang={course.lang}
            data-key={i + 1}
            aria-pressed={i === at}
            onClick={() => {
              set(i)
              void play(example)
            }}
          >
            {one}
          </button>
        ))}
      </div>
      <Go next={next} />
    </Frame>
  )
}

function MatchStep({ step, next }: Props<Match>) {
  const { t, ui } = useText()
  const [at, set] = useState(0)
  const [missed, miss] = useState('')
  const { ask, goals, signs, tiles } = step
  const word = ask[at]
  const tap = (tile: string) => {
    if (!word || goals) void play(tile)
    if (!word) return
    if (tile !== word) return miss(tile)
    miss('')
    set(at + 1)
    if (!goals && ask[at + 1]) void play(ask[at + 1]!)
  }
  const prompt = goals ? 'tapWord' : signs ? 'tapSign' : 'tap'
  return (
    <Frame
      hint={!word ? ui('yes') : missed ? `${ui('that')}${missed}.` : ui(at ? 'next' : prompt)}
      card={
        <div className="face front">
          <div className="grid">
            {tiles.map((tile, i) => (
              <button key={tile} data-key={i + 1} aria-label={goals ? tile : `${ui(signs ? 'signTile' : 'picture')} ${i + 1}`} onClick={() => tap(tile)}>
                {signs ? <Signs line={tile} size={goals ? 64 : 84} /> : !goals && <Picture name={tile} alt="" width={116} />}
                {goals && <span lang={course.lang}>{tile}</span>}
              </button>
            ))}
          </div>
        </div>
      }
    >
      {!word ? (
        <Go next={next} />
      ) : goals ? (
        <div className="option prompt">{t(goals[word]!)}</div>
      ) : (
        <button className="option prompt" lang={course.lang} onClick={() => play(word)}>
          <Speaker size={26} />
          <span>{word}</span>
        </button>
      )}
    </Frame>
  )
}

function BuildStep({ step, next }: Props<Build>) {
  const { t, ui, rightUpTo } = useText()
  const [chips] = useState(() => shuffle(step.answer, step.junk))
  const [placed, place] = useState<number[]>([])
  const line = placed.map((i) => chips[i]!)
  const solved = matches(line, step.answer, step.also)
  const full = line.length >= words(step.answer).length
  const right = full && !solved ? rightSoFar(line, step.answer, step.also) : line.length
  const goal = t(step.goal)
  const tight = chips.length > 9 ? 'tiny' : chips.length > 6 ? 'tight' : ''
  return (
    <Frame
      hint={solved ? ui('yes') : !full ? ui('order') : right ? rightUpTo(line[right - 1]!) : ui('back')}
      card={
        solved ? (
          <>
            <Back signs={line.join(' ')} small={step.answer} big={step.goal} sub={step.sub} flip={() => place([])} />
            <Play line={line.join(' ')} />
          </>
        ) : (
          <div className={`face front build ${tight}`}>
            <span className="big" style={{ fontSize: goal.length <= 32 ? 32 : goal.length <= 60 ? 26 : 22 }}>
              {goal}
            </span>
            <div className="line">
              {placed.map((i, at) => (
                <button key={i} lang={course.lang} className={at < right ? undefined : 'off'} onClick={() => place(placed.filter((_, j) => (at < right ? j !== at : j < at)))}>
                  {chips[i]}
                </button>
              ))}
            </div>
          </div>
        )
      }
    >
      {solved ? (
        <Go next={next} />
      ) : (
        <div className={`chips ${tight}`}>
          {chips.map((chip, i) => (
            <button
              key={i}
              lang={course.lang}
              aria-disabled={placed.includes(i)}
              onClick={() => {
                if (placed.includes(i)) return
                void play(chip)
                place([...placed, i])
              }}
            >
              {chip}
            </button>
          ))}
        </div>
      )}
    </Frame>
  )
}

function ChangeStep({ step, next }: Props<Changing>) {
  const { t, ui, howIn, allIn } = useText()
  const [at, set] = useState(0)
  const [missed, miss] = useState<string[]>([])
  const { pieces } = step
  const piece = pieces[at]
  const line = pieces.map(({ line }) => line).join(' ')
  const goal = pieces.map(({ text }) => t(text)).join(' ')
  const long = pieces.some(({ options }) => options.some((option) => option.length > 8))
  const tap = (option: string) => {
    if (option !== piece!.line) return miss([...missed, option])
    miss([])
    void play(option)
    set(at + 1)
  }
  return (
    <Frame
      hint={!piece ? allIn(t(course.name)) : missed.length ? ui('notThat') : at ? ui('next') : howIn(t(course.name))}
      card={
        piece ? (
          <div className="face front">
            <p className="mixed" style={{ fontSize: goal.length <= 32 ? 36 : 30 }}>
              {pieces.map(({ text, line }, i) => (
                <Fragment key={i}>
                  {i > 0 && ' '}
                  {i < at ? <b lang={course.lang}>{line}</b> : i === at ? <mark>{t(text)}</mark> : t(text)}
                </Fragment>
              ))}
            </p>
          </div>
        ) : (
          <>
            <Back signs={line} small={line} big={goal} flip={() => set(0)} />
            <Play line={line} />
          </>
        )
      }
    >
      {piece ? (
        <div className={`options${long ? ' long' : ''}`} data-count={piece.options.length}>
          {piece.options.map((option, i) => (
            <button key={option} className={missed.includes(option) ? 'option off' : 'option'} lang={course.lang} data-key={i + 1} onClick={() => tap(option)}>
              {option}
            </button>
          ))}
        </div>
      ) : (
        <Go next={next} />
      )}
    </Frame>
  )
}

function ReadStep({ step, next }: Props<Read>) {
  const { t, ui } = useText()
  const [turned, turn] = useState(false)
  const n = signCount(step.line)
  return (
    <Frame
      hint={ui(turned ? 'understood' : 'read')}
      card={
        <>
          {turned ? (
            <Back signs={step.line} small={step.line} big={step.means} flip={() => turn(false)} />
          ) : (
            <div className={`face front reading${step.picture ? ' pictured' : ''}`}>
              {step.picture && <Picture name={step.picture} alt={step.alt ? t(step.alt) : ''} width={172} />}
              <Signs line={step.line} size={step.picture ? (n > 6 ? 34 : 42) : frontSigns(n)} />
              <span className="big" lang={course.lang} style={{ fontSize: step.picture ? Math.min(frontSize(step.line.length), 30) : frontSize(step.line.length) }}>
                {step.line}
              </span>
            </div>
          )}
          <Play line={step.line} />
        </>
      }
    >
      {turned ? (
        <Go next={next} />
      ) : (
        <button className="go" onClick={() => turn(true)}>
          {ui('meaning')}
        </button>
      )}
    </Frame>
  )
}

function ChatStep({ step, next }: Props<Chat>) {
  const { t, ui } = useText()
  const [shown, show] = useState(1)
  const [open, setOpen] = useState<number[]>([])
  const all = shown === step.messages.length
  return (
    <>
      <ol className="chat">
        {step.messages.slice(0, shown).map((message, i) => (
          <li key={i} className={message.me ? 'mine' : ''} ref={i && i === shown - 1 ? (item) => item?.scrollIntoView({ block: 'nearest' }) : undefined}>
            <button
              aria-expanded={open.includes(i)}
              onClick={() => {
                void play(message.line)
                setOpen(open.includes(i) ? open.filter((one) => one !== i) : [...open, i])
              }}
            >
              <Signs line={message.line} size={28} />
              <span lang={course.lang}>{message.line}</span>
              {open.includes(i) && <span className="meaning">{t(message.means)}</span>}
            </button>
          </li>
        ))}
      </ol>
      <div className="hint" role="status">
        <span>{ui('chat')}</span>
      </div>
      <div className="answers">
        <Go next={all ? next : () => show(shown + 1)} />
      </div>
    </>
  )
}

function PlaceStep({ step, next }: Props<Place>) {
  const { t } = useText()
  return (
    <Frame
      hint={t(step.text)}
      card={
        <div className="face front place">
          <Signs line={step.signs} size={signCount(step.signs) > 1 ? 84 : 120} />
          <span className="big" lang={tag(step.name)} style={{ fontSize: backSize(t(step.name)) }}>
            {t(step.name)}
          </span>
          <a className="out" href={step.url} target="_blank" rel="noopener">
            {t(step.link)}
            <Out />
          </a>
        </div>
      }
    >
      <Go next={next} />
    </Frame>
  )
}

export function StepView({ step, ...rest }: Props<Step>) {
  switch (step.kind) {
    case 'quiz':
      return <QuizStep step={step} {...rest} />
    case 'sounds':
      return <SoundsStep step={step} {...rest} />
    case 'match':
      return <MatchStep step={step} {...rest} />
    case 'build':
      return <BuildStep step={step} {...rest} />
    case 'change':
      return <ChangeStep step={step} {...rest} />
    case 'read':
      return <ReadStep step={step} {...rest} />
    case 'chat':
      return <ChatStep step={step} {...rest} />
    case 'place':
      return <PlaceStep step={step} {...rest} />
  }
}

/** Everything a step may play or show, to fetch it one step ahead. */
export function needs(step: Step): { line: string; picture?: string; film?: string } {
  switch (step.kind) {
    case 'quiz':
      return { line: `${step.say ?? ''} ${step.sayBack ?? ''}`, picture: step.front.picture ?? step.back.picture, film: step.front.film }
    case 'sounds':
      return { line: step.sounds.map(([, word]) => word).join(' ') }
    case 'match':
      return { line: step.tiles.join(' ') }
    case 'build':
      return { line: [step.answer, ...(step.junk ?? [])].join(' ') }
    case 'change':
      return { line: step.pieces.map(({ line }) => line).join(' ') }
    case 'read':
      return { line: step.line, picture: step.picture }
    case 'chat':
      return { line: step.messages.map((message) => message.line).join(' ') }
    case 'place':
      return { line: '' }
  }
}
