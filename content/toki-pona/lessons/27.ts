import type { Quiz } from '../../../src/types'
import { build, meanings, orders, phrase, word } from '../make'

const hands: Quiz = {
  kind: 'quiz',
  title: ['Signs made of signs', 'Zeichen aus Zeichen'],
  front: { signs: 'moku pali kepeken' },
  ask: ['moku, pali, kepeken. What do they share?', 'moku, pali, kepeken. Was haben sie gemeinsam?'],
  wrong: ['Not quite. Look at the lower half.', 'Nicht ganz. Schau auf die untere Hälfte.'],
  options: [['a hand', 'eine Hand'], ['a mouth', 'einen Mund']],
  right: 0,
  back: { signs: 'luka', small: 'luka', big: ['a hand', 'eine Hand'], sub: ['Many signs are built from others', 'Viele Zeichen sind aus anderen gebaut'] },
}
const rays: Quiz = {
  kind: 'quiz',
  title: ['Three short lines', 'Drei kurze Striche'],
  front: { signs: 'kalama pana sona toki' },
  ask: ['kalama, pana, sona, toki. What do the 3 lines mean?', 'kalama, pana, sona, toki. Was sagen die 3 Striche?'],
  wrong: ['Not quite. Think of a voice.', 'Nicht ganz. Denk an eine Stimme.'],
  options: [['something comes out', 'etwas kommt heraus'], ['something is missing', 'etwas fehlt']],
  right: 0,
  back: { signs: 'kalama pana sona toki', big: ['Something comes out', 'Etwas kommt heraus'], sub: ['Sound, gifts, knowledge, words', 'Klang, Gaben, Wissen, Worte'] },
}

export default [
  [
    word('kule', ['A triangle, like a prism.', 'Ein Dreieck, wie ein Prisma.'], ['color', 'Farbe'], ['mountain', 'Berg'], ['color, kind; colorful', 'Farbe, Art; bunt']),
    word('loje', ['The triangle with a mouth on top.', 'Das Dreieck mit einem Mund darüber.'], ['red', 'rot'], ['blue', 'blau'], ['red, magenta', 'rot, magenta']),
    word('jelo', ['The triangle with a sun on top.', 'Das Dreieck mit einer Sonne darüber.'], ['yellow', 'gelb'], ['black', 'schwarz'], ['yellow, light orange', 'gelb, hellorange']),
    word('laso', ['The triangle with a plant on top.', 'Das Dreieck mit einer Pflanze darüber.'], ['green, blue', 'grün, blau'], ['red', 'rot'], ['green, teal and blue are one color', 'Grün, Türkis und Blau sind eine Farbe']),
    word('walo', ['A triangle that shines.', 'Ein Dreieck, das leuchtet.'], ['white', 'weiß'], ['black', 'schwarz'], ['white, pale', 'weiß, blass']),
    word('pimeja', ['A triangle, crossed over inside.', 'Ein Dreieck, innen durchgestrichen.'], ['black', 'schwarz'], ['white', 'weiß'], ['black, dark', 'schwarz, dunkel']),
    meanings({ walo: ['white', 'weiß'], pimeja: ['black', 'schwarz'], laso: ['green, blue', 'grün, blau'], loje: ['red', 'rot'] }),
    word('kin', ['A line and a little star.', 'Ein Strich und ein kleiner Stern.'], ['also', 'auch'], ['never', 'nie'], ['also, too', 'auch, ebenfalls']),
    meanings({ kule: ['color', 'Farbe'], jelo: ['yellow', 'gelb'], kin: ['also', 'auch'] }, ['kule', 'jelo', 'kin', 'loje']),
  ],
  [
    hands,
    rays,
    phrase('sewi li laso', ['Which laso is it here?', 'Welches laso ist hier gemeint?'], ['The sky is blue', 'Der Himmel ist blau'], ['The sky is red', 'Der Himmel ist rot'], ['The word before tells which shade', 'Das Wort davor verrät den Farbton']),
    phrase('kasi kin li laso', ['The same color?', 'Dieselbe Farbe?'], ['The grass is green too', 'Auch das Gras ist grün'], ['Only the grass is green', 'Nur das Gras ist grün'], ['Blue and green: both are laso', 'Blau und Grün: beides ist laso']),
    phrase('tomo laso', ['A house and a color.', 'Ein Haus und eine Farbe.'], ['a green house', 'ein grünes Haus'], ['a greenhouse', 'ein Gewächshaus'], ['Colors only describe the color', 'Farben beschreiben nur die Farbe']),
    phrase('tomo kasi', ['A house for plants.', 'Ein Haus für Pflanzen.'], ['a greenhouse', 'ein Gewächshaus'], ['a green house', 'ein grünes Haus'], ['Say what matters, not the shortcut', 'Sag, worum es geht, nicht die Abkürzung']),
    phrase('lukin pakala', ['Someone walked into a door.', 'Jemand ist gegen eine Tür gelaufen.'], ['a black eye', 'ein blaues Auge'], ['a brown eye', 'ein braunes Auge'], ['lukin laso would be an eye that is blue', 'lukin laso wäre ein Auge mit blauer Farbe']),
    phrase('tomo ni la jan li lawa e ma Mewika', ['From this house, someone leads the US.', 'Von diesem Haus aus führt jemand die USA.'], ['the White House', 'das Weiße Haus'], ['a white house', 'ein weißes Haus'], ['tomo walo is just any white house', 'tomo walo ist irgendein weißes Haus']),
  ],
  [build('tenpo pimeja la mi musi.', ['At night, I party.', 'Nachts feiere ich.'], 'jelo', ['pimeja la mi musi.']), build('ko jelo li lon pipi.', ['There is yellow dust on the bee.', 'Auf der Biene ist gelber Staub.'], 'loje'), build('mi kin li musi kepeken leko kule.', ['I, too, play with colorful bricks.', 'Auch ich spiele mit bunten Bausteinen.'], 'e'), build('mi ken ala lukin tan ko walo.', ['I cannot see because of all this snow.', 'Vor lauter Schnee kann ich nichts sehen.'], 'seli'), build('laso en walo en loje li lon lipu.', ['Blue, white, and red are on the flag.', 'Blau, Weiß und Rot sind auf der Flagge.'], 'jelo', orders(['laso', 'walo', 'loje'], ' en ').map((list) => `${list} li lon lipu`))],
]
