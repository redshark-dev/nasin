import type { Quiz } from '../../../src/types'
import { build, meanings, phrase, word } from '../make'

const frame: Quiz = {
  kind: 'quiz',
  title: ['A name in a frame', 'Ein Name im Rahmen'],
  front: { signs: 'Ema' },
  ask: ['A name stands in a frame: e, moku, ala. Which name?', 'Ein Name steht im Rahmen: e, moku, ala. Welcher?'],
  wrong: ['Not quite. Take the first letter of each sign.', 'Nicht ganz. Nimm den ersten Buchstaben jedes Zeichens.'],
  options: ['Ema', 'Nowa'],
  right: 0,
  back: { signs: 'jan Ema', big: 'jan Ema', sub: ['Each sign gives its first sound; any matching word works', 'Jedes Zeichen gibt seinen ersten Laut – jedes passende Wort geht'] },
}

export default [
  [
    word('jan', ['A head and two shoulders.', 'Ein Kopf und zwei Schultern.'], ['person', 'Person'], ['sun', 'Sonne'], ['person, people, someone', 'Person, Leute, jemand']),
    word('tomo', ['A roof and walls.', 'Ein Dach und Wände.'], ['building', 'Gebäude'], ['box', 'Kiste'], ['building, room, home', 'Gebäude, Raum, Zuhause']),
    word('ma', ['The globe, seen from above.', 'Die Erdkugel von oben.'], ['land', 'Land'], ['wheel', 'Rad'], ['land, country, place', 'Land, Ort']),
    word('toki', ['Something comes out of a mouth.', 'Aus einem Mund kommt etwas heraus.'], ['to talk', 'reden'], ['to eat', 'essen'], ['to talk; speech, language', 'reden, sprechen; Sprache']),
    word('sitelen', ['A sheet with something on it.', 'Ein Blatt, auf dem etwas steht.'], ['picture, writing', 'Bild, Schrift'], ['window', 'Fenster'], ['picture, writing; to draw, to write', 'Bild, Schrift; zeichnen, schreiben']),
    word('nimi', ['A little name plate.', 'Ein kleines Namensschild.'], ['name, word', 'Name, Wort'], ['bed', 'Bett'], ['name, word', 'Name, Wort']),
    meanings({ nimi: ['word', 'Wort'], jan: ['person', 'Person'], sitelen: ['drawing', 'Zeichnung'], toki: ['talk', 'reden'] }),
    meanings({ ma: ['land', 'Land'], tomo: ['building', 'Gebäude'] }, ['ma', 'tomo', 'jan', 'nimi']),
  ],
  [
    phrase('jan Nowa', ['A new word with a capital letter.', 'Ein neues Wort mit großem Anfangsbuchstaben.'], ['Noah', 'Noah'], ['a new person', 'eine neue Person'], ['Capital letter: that is a name', 'Groß geschrieben: Das ist ein Name']),
    frame,
    phrase('ma Tosi', ['Names come after a word. What is this?', 'Namen stehen hinter einem Wort. Was ist das?'], ['Germany', 'Deutschland'], ['a person called Tosi', 'eine Person namens Tosi'], ['ma: a land called Tosi, from Deutsch', 'ma: ein Land namens Tosi, von Deutsch']),
    {
      kind: 'quiz',
      title: ['Names adapt', 'Namen passen sich an'],
      front: { word: 'Tosi', strong: 'T' },
      ask: ['It comes from Deutsch. Why does it start with t?', 'Es kommt von Deutsch. Warum fängt es mit t an?'],
      wrong: ['Not quite. Remember the 14 letters.', 'Nicht ganz. Denk an die 14 Buchstaben.'],
      options: [['Toki Pona has no d', 'Toki Pona hat kein d'], ['It is short for toki', 'Es ist kurz für toki']],
      right: 0,
      back: { small: 'Nowa, Tosi, Kanse', big: ['Names adapt', 'Namen passen sich an'], sub: ['They use only the sounds of Toki Pona', 'Sie bestehen nur aus Lauten von Toki Pona'] },
    } satisfies Quiz,
    phrase('toki Kanse', ['From français. What do people speak?', 'Von français. Was spricht man da?'], ['French', 'Französisch'], ['Spanish', 'Spanisch'], ['Names come from the language itself', 'Namen kommen aus der Sprache selbst']),
    phrase('ma tomo Loma', ['A land of buildings, called Loma.', 'Ein Ort aus Gebäuden, namens Loma.'], ['the city of Rome', 'die Stadt Rom'], ['a house in Lima', 'ein Haus in Lima'], ['ma tomo: city', 'ma tomo: Stadt']),
    phrase('jan Nina li toki Kanse', ['There is no e.', 'Hier steht kein e.'], ['Nina speaks French', 'Nina spricht Französisch'], ['Nina talks about France', 'Nina redet über Frankreich'], ['Speaking a language: no e', 'Eine Sprache sprechen: ohne e']),
    phrase('jan li toki e tomo', ['And here is an e.', 'Und hier steht ein e.'], ['People talk about a house', 'Leute reden über ein Haus'], ['People talk in a house', 'Leute reden in einem Haus'], ['toki e: to talk about something', 'toki e: über etwas reden']),
  ],
  [
    phrase('nimi ona li jan Kenta', ['How do you say someone’s name?', 'Wie sagt man, wie jemand heißt?'], ['His name is Kenta', 'Sein Name ist Kenta'], ['Kenta says a word', 'Kenta sagt ein Wort'], ['The name keeps its jan', 'Der Name behält sein jan']),
    phrase('jan pona li toki pona', ['pona twice.', 'Zweimal pona.'], ['Pleasant people speak well', 'Nette Leute sprechen gut'], ['Toki Pona is for people', 'Toki Pona ist für Leute'], ['jan pona is also a friend', 'jan pona heißt auch Freund oder Freundin']),
    build('mi sitelen e ma.', ['I draw the land.', 'Ich zeichne das Land.'], 'li'),
    build('sitelen sina li suli.', ['Your picture is large.', 'Dein Bild ist groß.'], 'e'),
    build('jan li toki e tomo.', ['People talk about buildings.', 'Leute reden über Gebäude.'], 'ma'),
    build('nimi sina li jan Maja.', ['Your name is Maya.', 'Dein Name ist Maya.'], 'e', ['sina jan Maja.']),
    build('jan Iman li toki Alapi.', ['Iman speaks Arabic.', 'Iman spricht Arabisch.'], 'e'),
    build('ma tomo Towano li suli.', ['The city of Toronto is large.', 'Die Stadt Toronto ist groß.'], 'e', ['ma Towano li suli.']),
  ],
  [build('mi lukin e sitelen Kililisa.', ['I see Cyrillic writing.', 'Ich sehe kyrillische Schrift.'], 'li'), build('nimi sina li suwi.', ['You have a lovely name.', 'Du hast einen schönen Namen.'], 'toki'), build('tomo soweli li suli pona.', ['The doghouse is sufficiently large.', 'Die Hundehütte ist ausreichend groß.'], 'e'), build('sitelen ni li sitelen Lasina.', ['This script is the Latin alphabet.', 'Diese Schrift ist das lateinische Alphabet.'], 'toki', ['ni li sitelen Lasina.']), build('mi sitelen e toki sina.', ['I am writing what you are saying.', 'Ich schreibe auf, was du sagst.'], 'sona'), build('sina sitelen e jan toki.', ['You take a picture of people having a conversation.', 'Du fotografierst Leute, die sich unterhalten.'], 'li'), build('jan Sunita li toki Kanse e ma Nijon.', ['Sunita talks about Japan in French.', 'Sunita spricht auf Französisch über Japan.'], 'e')],
]
