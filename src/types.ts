export type Language = 'en' | 'de'

/** A plain string is in the learned language or reads the same everywhere. */
export type Text = string | readonly [en: string, de: string]

export type Option = Text | { sign: string }

/** Some words have two signs in use. Without a form, a card shows the one the learner chose. */
export type Form = 'first' | 'second' | 'both'

type Shared = {
  title: Text
  /** Show this step in one interface language only. */
  only?: Language
}

export type Quiz = Shared & {
  kind: 'quiz'
  front: {
    /** A sign or a sentence to watch, in a course that is signed. */
    film?: string
    picture?: string
    alt?: Text
    signs?: string
    form?: Form
    word?: Text
    /** The part of the word that stands out; the rest is dimmed. */
    strong?: string
    tiles?: string[]
    many?: string
    ear?: true
    size?: number
  }
  say?: string
  /** What the back plays, if it differs from the front. */
  sayBack?: string
  /** The recording would give the answer away. */
  quiet?: true
  ask: Text
  wrong: Text
  options: Option[]
  right: number
  back: { film?: string; picture?: string; signs?: string; form?: Form; small?: string; big?: Text; strong?: string; tiles?: string[]; sub?: Text; extra?: Text; size?: number }
}

export type Sounds = Shared & {
  kind: 'sounds'
  hint: Text
  notes?: Record<string, Text>
  sounds: [letter: string, word: string][]
}

/** Four tiles. The prompt is a word, or its meaning when `goals` is set. */
export type Match = Shared & { kind: 'match'; tiles: string[]; ask: string[]; signs?: true; goals?: Record<string, Text> }

export type Build = Shared & { kind: 'build'; goal: Text; answer: string; also?: string[]; junk?: string[]; sub?: Text }

/** One line of a story. The back shows what it means. */
export type Read = Shared & { kind: 'read'; line: string; means: Text; picture?: string; alt?: Text }

export type Message = { me?: true; line: string; means: Text }
export type Chat = Shared & { kind: 'chat'; messages: Message[] }

/** A place outside the app. */
export type Place = Shared & { kind: 'place'; signs: string; name: Text; text: Text; url: string; link: Text }

/** A sentence that changes into the learned language, one piece after another. */
export type Changing = Shared & { kind: 'change'; pieces: { text: Text; line: string; options: string[] }[] }

export type Step = Quiz | Sounds | Match | Build | Read | Chat | Place | Changing

export type Part = {
  id: string
  lesson: number
  part?: number
  title: Text
  picture: string
  /** Signs shown at the end of the part. */
  learned: string
  can?: Text
}

export type Word = {
  word: string
  /** The part that introduces this word. */
  part: string
  meaning: Text
  detail?: Text
  picture?: string
}

export type Exercise = 'review' | 'listen' | 'build' | 'change' | 'read' | 'write' | 'chat'

export type Line = { me?: true; line: string }
export type Talk = { id: number; lines: Line[] }

export type Change = {
  /** The part that teaches the line. */
  part: string
  pieces: { text: Text; line: string; wrong: string[] }[]
}

/** A name for reading practice, with the word it belongs to. */
export type Name = { line: string; part: string; means: Text }

export type Course = {
  id: string
  name: Text
  /** Language tag of the learned language. */
  lang: string
  picture: string
  titles: Text[]
  parts: Part[]
  words: Word[]
  /** What can be practiced, each with the word whose sign stands for it. */
  practice: {
    exercise: Exercise
    sign: string
    /** The parts that hold sentences for the exercise. It shows once one of them is done. */
    from?: string[]
  }[]
  names: Name[]
  /** First lines of a chat with the AI. Each task has one of its own. */
  chat?: { open: string; tasks: { text: Text; line: string }[] }
  load: (id: string) => Promise<Step[]>
  /** Each sign as SVG paths, stroke by stroke, on a square of 1000 by 1000. Missing if the course teaches no signs. */
  loadStrokes?: () => Promise<Record<'first' | 'second', Record<string, string[]>>>
  loadChanges?: () => Promise<Change[]>
  /** More translations of the words that only the search of the dictionary knows. */
  loadFind: () => Promise<Record<string, Text>>
  /** Missing if the language has no signs that the course teaches. `letters` are the words that spell a name; without them the course chooses. `second` picks the other sign of a word that has two. */
  sign?: (word: string, letters?: string[], second?: boolean) => string
  /** Words with a second sign. The learner can choose one from this part on. */
  forms?: { part: string; words: string[] }
  /** The videos of a signed language. Its words have a name for the code only, learners see video and meaning. */
  films?: Record<string, string>
  /** One picture per word of a signed language, for lists. */
  stills?: Record<string, string>
  /** Words without a recording get no play button. */
  sounds: Record<string, string>
}
