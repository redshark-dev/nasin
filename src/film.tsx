import { useEffect, useRef, useState } from 'react'
import { course } from './course'
import { useText } from './text'
import { Triangle } from './ui'

const loaded = new Map<string, Promise<string>>()

/** The whole file goes into memory. iPhones ask for a video in pieces, which the offline cache cannot answer. */
export function loadFilm(name: string) {
  const known = loaded.get(name)
  if (known) return known
  const film = fetch(course.films![name]!, { signal: AbortSignal.timeout(8000) }).then(async (response) => {
    if (!response.ok) throw new Error(`${response.status} for ${name}`)
    return URL.createObjectURL(await response.blob())
  })
  loaded.set(name, film)
  film.catch(() => loaded.delete(name))
  return film
}

/** The first download leaves the videos out. Whoever learns the language gets all of them, so that they work offline. Installed apps carry them. */
export async function keepFilms() {
  if (!course.films || !navigator.serviceWorker?.controller) return
  const cache = await caches.open('signs')
  const wanted = [...Object.values(course.films), ...Object.values(course.stills ?? {})].map((path) => new URL(path, location.href).href)
  const there = new Set((await cache.keys()).map(({ url }) => url))
  await Promise.all([...there].filter((url) => !wanted.includes(url)).map((url) => cache.delete(url)))
  // One after the other, so that the video on the screen does not have to wait.
  for (const url of wanted) if (!there.has(url)) await cache.add(url)
}

function useFilm(name: string) {
  const [src, setSrc] = useState<string>()
  const [failed, fail] = useState(false)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    let here = true
    loadFilm(name).then(
      (url) => here && setSrc(url),
      () => here && fail(true),
    )
    return () => {
      here = false
    }
  }, [name, attempt])
  const retry = () => {
    setSrc(undefined)
    fail(false)
    setAttempt(attempt + 1)
  }
  /** The file arrived but cannot be played. */
  const broken = () => {
    loaded.delete(name)
    fail(true)
  }
  return { src, failed, retry, broken }
}

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Repeats a sign until it is tapped. Give it the name as key. */
export function Film({ name }: { name: string }) {
  const { ui } = useText()
  const { src, failed, retry, broken } = useFilm(name)
  const [paused, pause] = useState(calm)
  const video = useRef<HTMLVideoElement>(null)
  if (failed)
    return (
      <button className="film" onClick={retry}>
        <span>{ui('filmFailed')}</span>
      </button>
    )
  const toggle = () => {
    if (!video.current?.paused) return video.current?.pause()
    video.current.play().catch(() => pause(true))
  }
  return (
    <button className="film" aria-label={ui(paused ? 'filmPlay' : 'filmPause')} onClick={toggle}>
      {src && <video ref={video} src={src} autoPlay={!calm()} muted loop playsInline onPlay={() => pause(false)} onPause={() => pause(true)} onError={broken} />}
      {paused && (
        <span className="round">
          <Triangle />
        </span>
      )}
    </button>
  )
}

/** The same film, small and inside something that can be tapped itself. */
export function SmallFilm({ name }: { name: string }) {
  const { src } = useFilm(name)
  return <video className="film" src={src} autoPlay={!calm()} muted loop playsInline aria-hidden />
}
