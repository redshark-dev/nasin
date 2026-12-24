import type { Text, Word } from '../../src/types'

type Entry = [word: string, part: string, meaning: Text, detail?: Text, picture?: string]

const list: Entry[] = [
  ['kuku', '1a', ['bird', 'Vogel'], undefined, 'waso'],
  ['meja', '1a', ['cat', 'Katze'], undefined, 'soweli-suwi'],
  ['pawo', '1a', ['dog', 'Hund'], undefined, 'pawo'],
  ['micin', '1a', ['fish', 'Fisch'], undefined, 'kala'],
  ['canwa', '1a', ['animal', 'Tier'], undefined, 'soweli'],

  ['mi', '1b', ['I', 'ich'], ['also: we, my, our', 'auch: wir, mein, unser']],
  ['tu', '1b', ['you', 'du'], ['also: your', 'auch: ihr, dein, euer']],
  ['makan', '1b', ['to eat', 'essen'], ['to drink; food', 'trinken; Essen'], 'moku'],
  ['le', '1b', ['before the action', 'vor der Tätigkeit'], ['stands before what someone does or is', 'steht vor dem, was jemand tut oder ist']],

  ['kuwosi', '1c', ['fruit', 'Frucht'], undefined, 'kuwosi'],
  ['in', '1c', ['before the target', 'vor dem Ziel'], ['stands before what is eaten, seen or liked', 'steht vor dem, was man isst, sieht oder mag']],
  ['teka', '1c', ['to see', 'sehen'], ['to look at; a view', 'ansehen; Anblick']],
  ['ja', '1c', ['he, she, it, they', 'er, sie, es'], ['also: his, her, its, their', 'auch: sein, ihr']],
  ['suki', '1c', ['to like', 'mögen'], undefined, 'pilin'],

  ['cenpo', '2a', ['big', 'groß'], undefined, 'suli'],
  ['cina', '2a', ['small', 'klein'], undefined, 'pipi'],
  ['tope', '2a', ['good', 'gut']],
  ['hunsi', '2a', ['red', 'rot']],

  ['suwina', '2b', ['pig', 'Schwein']],
  ['antomi', '2b', ['asleep', 'schlafend'], ['after le: to sleep', 'nach le: schlafen'], 'mumu-lape'],

  ['no', '2c', ['not', 'nicht'], ['stands behind le', 'steht hinter le']],
  ['loso', '2c', ['bad', 'schlecht']],

  ['peko', '3a', ['hello, please, thanks', 'hallo, bitte, danke'], ['also: goodbye, sorry', 'auch: tschüss, Entschuldigung']],
  ['ju', '3a', ['to want', 'wollen'], ['a wish', 'Wunsch']],
  ['na', '3a', ['that', 'das da']],
  ['tene', '3a', ['to give', 'geben'], ['a gift', 'Geschenk']],
  ['o', '3a', ['starts a request', 'beginnt eine Aufforderung'], ['stands where le would be', 'steht dort, wo sonst le steht']],
  ['ki', '3a', ['to, towards', 'zu, an']],

  ['ka', '3b', ['makes a question', 'macht eine Frage'], ['for questions with yes or no', 'für Fragen mit Ja oder Nein']],
  ['ci', '3b', ['what?', 'was?']],
]

export const vocabulary: Word[] = list.map(([word, part, meaning, detail, picture]) => ({ word, part, meaning, detail, picture }))
