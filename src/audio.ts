import { course } from './course'

const clips = new Map<string, Promise<AudioBuffer>>()

/** Decodes ahead of time, so a tap plays at once. */
export function loadSound(word: string) {
  const known = clips.get(word)
  if (known) return known
  const clip = fetch(course.sounds[word]!, { signal: AbortSignal.timeout(8000) })
    .then((response) => {
      if (!response.ok) throw new Error(`${response.status} for ${word}`)
      return response.arrayBuffer()
    })
    .then((bytes) => new OfflineAudioContext(1, 1, 48000).decodeAudioData(bytes))
  clips.set(word, clip)
  clip.catch(() => clips.delete(word))
  return clip
}

/** Names have no recording and are left out. */
export const spoken = (line: string) => line.split(/[^\p{L}]+/u).filter((word) => word in course.sounds)

let context: AudioContext | undefined
let playing: AudioBufferSourceNode[] = []
let turn = 0

const failed = new EventTarget()
export function onSilence(listener: () => void) {
  failed.addEventListener('silence', listener)
  return () => failed.removeEventListener('silence', listener)
}

export function stop() {
  turn++
  playing.forEach((source) => source.stop())
  playing = []
}

export async function play(line: string) {
  stop()
  const mine = turn
  if (!context) {
    context = new AudioContext()
    // iPhones mute web audio with the ring switch unless the page says that it plays media.
    const { audioSession } = navigator as { audioSession?: { type: string } }
    if (audioSession) audioSession.type = 'playback'
  }
  const { destination } = context
  try {
    const [buffers] = await Promise.all([Promise.all(spoken(line).map(loadSound)), context.resume()])
    if (mine !== turn) return
    let at = context.currentTime
    for (const buffer of buffers) {
      const source = context.createBufferSource()
      source.buffer = buffer
      source.connect(destination)
      source.start(at)
      at += buffer.duration
      playing.push(source)
    }
  } catch {
    if (mine === turn) failed.dispatchEvent(new Event('silence'))
  }
}
