import { createContext, useContext } from 'react'
import type { Language, Text } from './types'

export const strings = {
  about: ['About Nasin', 'Über Nasin'],
  aboutSub: ['Sources and licenses', 'Quellen und Lizenzen'],
  again: ['Listen again', 'Noch einmal hören'],
  all: ['All lessons', 'Alle Lektionen'],
  appearance: ['Appearance', 'Aussehen'],
  auto: ['Automatic', 'Automatisch'],
  back: ['Not quite. Tap a word to take it back.', 'Nicht ganz. Tippe ein Wort an, um es zurückzunehmen.'],
  broken: ['That did not load. Check your connection and try again.', 'Das konnte nicht geladen werden. Prüfe deine Verbindung und versuch es noch einmal.'],
  chat: ['Tap a message to see what it means.', 'Tippe auf eine Nachricht, um zu sehen, was sie heißt.'],
  dark: ['Dark', 'Dunkel'],
  done: ['Done', 'Geschafft'],
  flip: ['Turn the card back', 'Karte zurückdrehen'],
  go: ['Continue', 'Weiter'],
  home: ['Home', 'Startseite'],
  know: ['I already know some Toki Pona', 'Ich kann schon etwas Toki Pona'],
  language: ['Language', 'Sprache'],
  learned: ['You know these words now', 'Diese Wörter kennst du jetzt'],
  lesson: ['Lesson', 'Lektion'],
  lessons: ['Lessons', 'Lektionen'],
  license: ['License', 'Lizenz'],
  light: ['Light', 'Hell'],
  locked: ['locked', 'gesperrt'],
  meaning: ['Show the meaning', 'Bedeutung zeigen'],
  next: ['Yes. And now?', 'Ja. Und jetzt?'],
  openAll: ['Open all lessons', 'Alle Lektionen öffnen'],
  openWhy: ['If you already know some Toki Pona', 'Wenn du schon etwas Toki Pona kannst'],
  order: ['Tap the words in order.', 'Tippe die Wörter der Reihe nach an.'],
  part: ['part', 'Teil'],
  picture: ['Picture', 'Bild'],
  playWord: ['Play the word', 'Wort abspielen'],
  read: ['What does it say? Then turn the card.', 'Was steht hier? Dreh dann die Karte um.'],
  repeat: ['Repeat', 'Wiederholen'],
  settings: ['Settings', 'Einstellungen'],
  sign: ['A sitelen pona sign', 'Ein Zeichen in sitelen pona'],
  signTile: ['Sign', 'Zeichen'],
  silence: ['The sound did not load. Try again in a moment.', 'Der Ton konnte nicht geladen werden. Versuch es gleich noch einmal.'],
  soon: ['More is coming', 'Mehr kommt noch'],
  start: ['Start', 'Start'],
  tap: ['Tap the right picture.', 'Tippe auf das richtige Bild.'],
  tapSign: ['Now the signs. Tap the right one.', 'Jetzt die Zeichen. Tippe auf das richtige.'],
  tapWord: ['Which word means this?', 'Welches Wort heißt das?'],
  that: ['Not quite. That is ', 'Nicht ganz. Das ist '],
  toDark: ['Dark appearance', 'Dunkles Aussehen'],
  toLight: ['Light appearance', 'Helles Aussehen'],
  toSettings: ['Back to the settings', 'Zurück zu den Einstellungen'],
  understood: ['Did you get it?', 'Hast du es verstanden?'],
  tryAgain: ['Try again', 'Noch einmal versuchen'],
  website: ['Website', 'Website'],
  welcome: ['Toki Pona for “welcome”', 'Toki Pona für „Willkommen“'],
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
  return {
    language,
    t: (text: Text) => pick(text, language),
    ui: (key: keyof typeof strings) => pick(strings[key], language),
    listen: (words: string) => (language === 'en' ? `Listen to ${words}` : `${words} anhören`),
    stepOf: (i: number, n: number) => (language === 'en' ? `Step ${i} of ${n}` : `Schritt ${i} von ${n}`),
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
    text: ['Sitelen pona font by jan Itan.', 'Schrift für sitelen pona von jan Itan.'],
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
    kind: ['Code and pictures', 'Code und Bilder'],
    name: 'Nasin',
    url: 'https://github.com/redshark-dev/nasin',
    text: ['Made by us and open to everyone.', 'Von uns gemacht und für alle offen.'],
    license: ['MPL 2.0', 'https://www.mozilla.org/MPL/2.0/'],
  },
]
