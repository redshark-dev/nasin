import { createContext, useContext } from 'react'
import type { Language, Text } from './types'

export const strings = {
  about: ['About Nasin', 'Über Nasin'],
  aboutSub: ['Sources and licenses', 'Quellen und Lizenzen'],
  again: ['Listen again', 'Noch einmal hören'],
  all: ['All lessons', 'Alle Lektionen'],
  appearance: ['Appearance', 'Aussehen'],
  auto: ['Automatic', 'Automatisch'],
  building: ['Build sentences', 'Sätze bauen'],
  buildingSub: ['Word by word', 'Wort an Wort'],
  back: ['Not quite. Tap a word to take it back.', 'Nicht ganz. Tippe ein Wort an, um es zurückzunehmen.'],
  broken: ['That did not load. Check your connection and try again.', 'Das konnte nicht geladen werden. Prüfe deine Verbindung und versuch es noch einmal.'],
  changing: ['Transform', 'Verwandeln'],
  changingSub: ['Piece by piece', 'Stück für Stück'],
  chatting: ['Chat', 'Chat'],
  chattingSub: ['Write with an AI', 'Mit einer KI schreiben'],
  chat: ['Tap a message to see what it means.', 'Tippe auf eine Nachricht, um zu sehen, was sie heißt.'],
  chooseSign: ['Choose your sign', 'Wähle dein Zeichen'],
  close: ['Close', 'Schließen'],
  clear: ['Clear the search', 'Suche leeren'],
  compare: ['Compare', 'Vergleichen'],
  dark: ['Dark', 'Dunkel'],
  done: ['Done', 'Geschafft'],
  draw: ['Write the sign.', 'Schreib das Zeichen.'],
  dictionary: ['Dictionary', 'Wörterbuch'],
  didYouKnow: ['Did you know it?', 'Wusstest du es?'],
  filmFailed: ['The video did not load. Tap to try again.', 'Das Video lädt nicht. Tippe, um es noch einmal zu versuchen.'],
  filmPause: ['Stop the video', 'Video anhalten'],
  filmPlay: ['Play the video', 'Video abspielen'],
  flip: ['Turn the card back', 'Karte zurückdrehen'],
  go: ['Continue', 'Weiter'],
  home: ['Home', 'Startseite'],
  howSigned: ['How do you sign this?', 'Wie gebärdest du das?'],
  know: ['I already know some Toki Pona', 'Ich kann schon etwas Toki Pona'],
  inFrame: ['Which name is in the frame?', 'Welcher Name steht im Rahmen?'],
  keep: ['Keep it', 'Behalten'],
  knew: ['Yes', 'Ja'],
  language: ['App language', 'Sprache der App'],
  learned: ['You know these words now', 'Diese Wörter kennst du jetzt'],
  lesson: ['Lesson', 'Lektion'],
  lessons: ['Lessons', 'Lektionen'],
  license: ['License', 'Lizenz'],
  light: ['Light', 'Hell'],
  listening: ['Listen', 'Hören'],
  listeningSub: ['What does it mean?', 'Was heißt das?'],
  locked: ['locked', 'gesperrt'],
  matches: ['Does it match?', 'Passt es?'],
  meaning: ['Show the meaning', 'Bedeutung zeigen'],
  next: ['Yes. And now?', 'Ja. Und jetzt?'],
  nextTomorrow: ['Next review tomorrow', 'Morgen geht es weiter'],
  noAnswer: ['No answer came. Your message is saved.', 'Es kam keine Antwort. Deine Nachricht ist gespeichert.'],
  notThat: ['Not quite. Try another one.', 'Nicht ganz. Versuch es noch einmal.'],
  notYet: ['Not yet', 'Noch nicht'],
  openAll: ['Open all lessons', 'Alle Lektionen öffnen'],
  order: ['Tap the words in order.', 'Tippe die Wörter der Reihe nach an.'],
  part: ['part', 'Teil'],
  picture: ['Picture', 'Bild'],
  playSound: ['Play', 'Abspielen'],
  practice: ['Practice', 'Üben'],
  read: ['What does it say? Then turn the card.', 'Was steht hier? Dreh dann die Karte um.'],
  reading: ['Read signs', 'Zeichen lesen'],
  readingSub: ['Signs, sentences, names', 'Zeichen, Sätze und Namen'],
  remove: ['Delete', 'Löschen'],
  removeChat: ['Delete this chat', 'Diesen Chat löschen'],
  removeChatWhy: ['Delete this chat? It cannot be brought back.', 'Diesen Chat löschen? Er lässt sich nicht zurückholen.'],
  removeLine: ['Delete this message', 'Diese Nachricht löschen'],
  rememberMeaning: ['Do you remember what this means?', 'Weißt du noch, was das heißt?'],
  repeat: ['Repeat', 'Wiederholen'],
  review: ['Review', 'Wiederholen'],
  says: ['What does it say?', 'Was steht hier?'],
  searchMeaning: ['Search in English', 'Auf Deutsch suchen'],
  settings: ['Settings', 'Einstellungen'],
  sign: ['A sitelen pona sign', 'Ein Zeichen in sitelen pona'],
  showMe: ['Show me', 'Zeig es mir'],
  signMeaning: ['What does this sign mean?', 'Was heißt dieses Zeichen?'],
  signTile: ['Sign', 'Zeichen'],
  silence: ['The sound did not load. Try again in a moment.', 'Der Ton konnte nicht geladen werden. Versuch es gleich noch einmal.'],
  simpler: ['Try a simpler word.', 'Versuch es mit einem einfacheren Wort.'],
  soon: ['More is coming', 'Mehr kommt noch'],
  start: ['Start', 'Start'],
  tap: ['Tap the right picture.', 'Tippe auf das richtige Bild.'],
  tapSign: ['Now the signs. Tap the right one.', 'Jetzt die Zeichen. Tippe auf das richtige.'],
  tapWord: ['Which word means this?', 'Welches Wort heißt das?'],
  that: ['Not quite. That is ', 'Nicht ganz. Das ist '],
  toDark: ['Dark appearance', 'Dunkles Aussehen'],
  toDictionary: ['Back to the dictionary', 'Zurück zum Wörterbuch'],
  toLessons: ['Back to all lessons', 'Zurück zu allen Lektionen'],
  toPractice: ['Back to practice', 'Zurück zum Üben'],
  toLight: ['Light appearance', 'Helles Aussehen'],
  toSettings: ['Back to the settings', 'Zurück zu den Einstellungen'],
  understood: ['Did you get it?', 'Hast du es verstanden?'],
  trace: ['This is one way to write it. Trace it.', 'So kannst du es schreiben. Fahr es nach.'],
  turnOver: ['Turn over', 'Umdrehen'],
  tryAgain: ['Try again', 'Noch einmal versuchen'],
  undo: ['Remove the last line', 'Letzten Strich entfernen'],
  website: ['Website', 'Website'],
  whichCourse: ['What do you learn?', 'Was lernst du?'],
  youLearn: ['You are learning', 'Du lernst'],
  welcome: ['Toki Pona for “welcome”', 'Toki Pona für „Willkommen“'],
  writing: ['Write signs', 'Zeichen schreiben'],
  writingSub: ['With a finger, pen or mouse', 'Mit Finger, Stift oder Maus'],
  send: ['Send', 'Senden'],
  startFree: ['Just write', 'Frei schreiben'],
  startTask: ['Start with this', 'Damit anfangen'],
  task: ['For today', 'Für heute'],
  toChats: ['All chats', 'Alle Chats'],
  writeIn: ['Message', 'Nachricht'],
  writes: ['The AI is writing', 'Die KI schreibt'],
  letsGo: ['Let’s go', 'Los geht’s'],
  yes: ['Yes, that’s it.', 'Ja, genau.'],
  thanks: [
    'Thank you to everyone in the Toki Pona community. Nasin is an independent project.',
    'Danke an alle in der Toki‑Pona‑Community. Nasin ist ein unabhängiges Projekt.',
  ],
} satisfies Record<string, Text>

export const LanguageContext = createContext<Language>('en')

export const pick = (text: Text, language: Language) => (typeof text === 'string' ? text : text[language === 'en' ? 0 : 1])

/** Returns `t` for content and `ui` for the interface strings. */
export function useText() {
  const language = useContext(LanguageContext)
  const de = language === 'de'
  return {
    language,
    t: (text: Text) => pick(text, language),
    ui: (key: keyof typeof strings) => pick(strings[key], language),
    listen: (words: string) => (de ? `${words} anhören` : `Listen to ${words}`),
    openWhy: (name: string) => (de ? `Wenn du schon etwas ${name} kannst` : `If you already know some ${name}`),
    signNumber: (i: number) => (de ? `Zeichen ${i}` : `Sign ${i}`),
    stepOf: (i: number, n: number) => (de ? `Schritt ${i} von ${n}` : `Step ${i} of ${n}`),
    rightUpTo: (word: string) => (de ? `Bis „${word}“ stimmt es. Nimm den Rest zurück.` : `Right up to “${word}”. Take the rest back.`),
    howIn: (name: string) => (de ? `Wie heißt das auf ${name}?` : `What is this in ${name}?`),
    allIn: (name: string) => (de ? `Jetzt ist alles ${name}.` : `Now it is all ${name}.`),
    searchIn: (name: string) => (de ? `${name} oder Deutsch` : `${name} or English`),
    noWord: (query: string) => (de ? `Kein Wort für „${query}“` : `No word for “${query}”`),
    unknown: (list: string[]) => {
      const quoted = list.map((word) => (de ? `„${word}“` : `“${word}”`)).join(', ')
      return de ? `${quoted} ${list.length === 1 ? 'steht' : 'stehen'} nicht im Wörterbuch.` : `${quoted} ${list.length === 1 ? 'is' : 'are'} not in the dictionary.`
    },
    messageCount: (n: number) => (de ? `${n} ${n === 1 ? 'Nachricht' : 'Nachrichten'}` : `${n} ${n === 1 ? 'message' : 'messages'}`),
    wordCount: (n: number) => (de ? `${n} ${n === 1 ? 'Wort' : 'Wörter'}` : `${n} ${n === 1 ? 'word' : 'words'}`),
    dueCount: (n: number) => (de ? `${n} ${n === 1 ? 'Wort ist' : 'Wörter sind'} dran` : `${n} ${n === 1 ? 'word' : 'words'} due`),
    dueOf: (due: number, total: number) =>
      de
        ? `${due} von ${total} ${total === 1 ? 'Wort' : 'Wörtern'} ${due === 1 ? 'ist' : 'sind'} dran`
        : `${due} of ${total} ${total === 1 ? 'word' : 'words'} due`,
    caughtUp: (total: number, days: number) =>
      de
        ? `${total} ${total === 1 ? 'Wort' : 'Wörter'}, ${days === 1 ? 'morgen' : `in ${days} Tagen`} geht es weiter`
        : `${total} ${total === 1 ? 'word' : 'words'}, next review ${days === 1 ? 'tomorrow' : `in ${days} days`}`,
    moreDue: (n: number) => (de ? `Noch ${n} ${n === 1 ? 'Wort ist' : 'Wörter sind'} dran` : `${n} more ${n === 1 ? 'word' : 'words'} due`),
    backIn: (count: number, days: number) =>
      de
        ? `${count === 1 ? 'Es kommt' : 'Sie kommen'} in ${days} Tagen wieder`
        : `${count === 1 ? 'It' : 'They'} will come back in ${days} days`,
  }
}

type Source = { kind: Text; name: string; url: string; text: Text; license?: [name: string, url: string] }

const CC: [string, string] = ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/']

export const sources: Source[] = [
  { kind: ['Language', 'Sprache'], name: 'Toki Pona', url: 'https://tokipona.org', text: ['Created by Sonja Lang in 2001.', '2001 von Sonja Lang erfunden.'] },
  {
    kind: ['Lessons', 'Lektionen'],
    name: 'Wasona',
    url: 'https://wasona.com',
    text: [
      'Course by kala Asi and the community. We split it into small steps and changed parts of it.',
      'Kurs von kala Asi und der Community. Wir haben ihn in kleine Schritte geteilt und teils geändert.',
    ],
    license: CC,
  },
  {
    kind: ['Words and voice', 'Wörter und Stimme'],
    name: 'Linku',
    url: 'https://linku.la',
    text: ['Word data and recordings. The voice is kala Asi.', 'Wortdaten und Aufnahmen. Es spricht kala Asi.'],
    license: CC,
  },
  {
    kind: ['Signs', 'Zeichen'],
    name: 'nasin nanpa',
    url: 'https://github.com/etbcor/nasin-nanpa',
    text: [
      'Sitelen pona font by jan Itan. We traced its signs line by line for writing practice.',
      'Schrift für sitelen pona von jan Itan. Für das Schreiben haben wir die Zeichen Strich für Strich nachgezogen.',
    ],
    license: ['MIT', 'https://github.com/etbcor/nasin-nanpa/blob/main/LICENSE'],
  },
  {
    kind: ['Letters', 'Buchstaben'],
    name: 'Atkinson Hyperlegible Next',
    url: 'https://github.com/googlefonts/atkinson-hyperlegible-next',
    text: ['Typeface that is easy to read, made for the Braille Institute.', 'Gut lesbare Schrift, gemacht für das Braille Institute.'],
    license: ['OFL 1.1', 'https://openfontlicense.org'],
  },
  {
    kind: ['Language', 'Sprache'],
    name: 'Kokanu',
    url: 'https://en.kokanu.com',
    text: [
      'Developed by its community. The lessons are ours; no fluent speaker has checked them yet.',
      'Von der Community entwickelt. Die Lektionen sind von uns und noch von niemandem geprüft, der die Sprache fließend spricht.',
    ],
  },
  {
    kind: ['Language', 'Sprache'],
    name: 'luka pona',
    url: 'https://luka.pona.la',
    text: [
      'Sign language of the Toki Pona community, started by jan Olipija. The lessons are ours; nobody fluent has checked them yet.',
      'Gebärdensprache der Toki‑Pona‑Community, begonnen von jan Olipija. Die Lektionen sind von uns und noch von niemandem geprüft, der sie fließend spricht.',
    ],
  },
  {
    kind: ['Sign videos', 'Gebärdenvideos'],
    name: 'Linku',
    url: 'https://github.com/lipu-linku/ijo',
    text: ['115 signs by jan Olipija and others. We cropped the videos, extended the wall behind some of them and removed the sound.', '115 Gebärden von jan Olipija und anderen. Wir haben die Videos zugeschnitten, bei manchen die Wand dahinter verlängert und den Ton entfernt.'],
    license: CC,
  },
  {
    kind: ['Sign videos', 'Gebärdenvideos'],
    name: 'sona open pi luka pona',
    url: 'https://seka.pona.la/videos/watch/ve8tx8r8E8bRHyLCRhRkY5',
    text: ['Video lesson by jan Lakuse. We cut it into single signs, cropped it and removed the sound.', 'Videolektion von jan Lakuse. Wir haben sie in einzelne Gebärden geschnitten, das Bild zugeschnitten und den Ton entfernt.'],
    license: CC,
  },
  {
    kind: ['Code and pictures', 'Code und Bilder'],
    name: 'Nasin',
    url: 'https://github.com/redshark-dev/nasin',
    text: ['Made by us and open to everyone.', 'Von uns gemacht und für alle offen.'],
    license: ['MPL 2.0', 'https://www.mozilla.org/MPL/2.0/'],
  },
]
