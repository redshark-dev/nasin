import type { Quiz, Text } from '../../../src/types'
import { build, express, meanings, phrase, word } from '../make'

const answer = (means: Text, ask: Text, options: string[], right: number, sub: Text): Quiz => ({
  kind: 'quiz',
  title: means,
  front: { signs: 'sitelen li musi ala musi', word: 'sitelen li musi ala musi?' },
  say: 'sitelen li musi ala musi',
  sayBack: options[right],
  ask,
  wrong: ['Not quite. Repeat the action word.', 'Nicht ganz. Wiederhole das Tätigkeitswort.'],
  options,
  right,
  back: { signs: options[right], small: options[right], big: means, sub },
})

export default [
  [
    phrase('pipi li moku ala moku e len?', ['Eat, not eat? What do they ask?', 'Fressen, nicht fressen? Was wird gefragt?'], ['Does the moth eat the cloth?', 'Frisst die Motte den Stoff?'], ['Why does the moth eat the cloth?', 'Warum frisst die Motte den Stoff?'], ['Say the word twice, with ala in between', 'Das Wort zweimal, dazwischen ala']),
    phrase('kalama musi li pona ala pona tawa sina?', ['pona ala pona.', 'pona ala pona.'], ['Do you like the music?', 'Gefällt dir die Musik?'], ['Can you play music?', 'Kannst du Musik machen?'], ['It works with descriptions too', 'Es geht auch mit Beschreibungen']),
    phrase('sina wile ala wile lape lon supa?', ['Only the first word doubles.', 'Nur das erste Wort verdoppelt sich.'], ['Do you want to sleep in the bed?', 'Willst du im Bett schlafen?'], ['Do you sleep in the bed?', 'Schläfst du im Bett?'], ['wile ala wile: do you want to?', 'wile ala wile: willst du?']),
    phrase('ona li lon ala lon ma Mewika?', ['And with lon?', 'Und mit lon?'], ['Are they in the US?', 'Sind sie in den USA?'], ['Do they like the US?', 'Mögen sie die USA?'], ['lon ala lon: is it there?', 'lon ala lon: ist es dort?']),
    answer(['Yes, it is fun', 'Ja, es ist lustig'], ['Is the video fun? Say yes.', 'Ist das Video lustig? Sag ja.'], ['musi.', 'sitelen.'], 0, ['There is no yes. Repeat the word.', 'Es gibt kein Ja. Wiederhole das Wort.']),
    answer(['No, it is not', 'Nein, ist es nicht'], ['Is the video fun? Now say no.', 'Ist das Video lustig? Sag jetzt nein.'], ['musi.', 'musi ala.'], 1, ['For no, add ala', 'Für Nein kommt ala dazu']),
    build('kasi nasa li ike ala ike e kon?', ['Does tobacco make the air foul?', 'Macht Tabak die Luft dreckig?'], 'leko'),
    build('ni li leko ala leko?', ['Is this a brick?', 'Ist das ein Ziegelstein?'], 'e'),
  ],
  [
    word('seme', ['You know this sign from English too.', 'Dieses Zeichen kennst du auch aus dem Deutschen.'], ['what?', 'was?'], ['stop!', 'halt!'], ['what? which?', 'was? welches?']),
    word('anu', ['A path that splits.', 'Ein Weg, der sich teilt.'], ['or', 'oder'], ['and', 'und'], ['this or that', 'dies oder das']),
    meanings({ anu: ['or', 'oder'], seme: ['what', 'was'] }, ['anu', 'seme', 'ala', 'o']),
    phrase('sitelen li musi anu seme?', ['Or what?', 'Oder was?'], ['The video is fun, right?', 'Das Video ist lustig, oder?'], ['What is a video?', 'Was ist ein Video?'], ['anu seme at the end: you often expect agreement', 'anu seme am Ende: Man erwartet oft Zustimmung']),
    build('sina ken ala ken kalama sama waso?', ['Can you sing like a bird?', 'Kannst du wie ein Vogel singen?'], 'e'),
    build('sina kepeken ala kepeken ilo Kuko?', ['Do you use Google?', 'Benutzt du Google?'], 'li'),
    build('mi lon ala lon ma Italija?', ['Am I in Italy?', 'Bin ich in Italien?'], 'e'),
    build('ni li wile e mani anu seme?', ['This requires money, right?', 'Das kostet Geld, oder?'], 'tawa'),
    build('sina toki Tosi anu seme?', ['You speak German, right?', 'Du sprichst Deutsch, oder?'], 'Inli'),
  ],
  [
    phrase('waso li lon seme?', ['The bird is at what?', 'Der Vogel ist bei was?'], ['Where is the bird?', 'Wo ist der Vogel?'], ['Who is the bird?', 'Wer ist der Vogel?'], ['seme is a gap that wants to be filled', 'seme ist eine Lücke, die gefüllt werden will']),
    express(['The bird is at home', 'Der Vogel ist zu Hause'], ['Fill the gap in waso li lon seme.', 'Füll die Lücke in waso li lon seme.'], 'waso li lon tomo', 'tomo li lon waso', ['Question and answer have the same order', 'Frage und Antwort haben dieselbe Reihenfolge']),
    phrase('soweli li utala e jan seme?', ['Which person?', 'Welche Person?'], ['Who did the animal attack?', 'Wen hat das Tier angegriffen?'], ['Who attacked the animal?', 'Wer hat das Tier angegriffen?'], ['jan seme: which person, who', 'jan seme: welche Person, wer']),
    phrase('kiwen li ken kama ko', ['First the answer.', 'Erst die Antwort.'], ['Stone can turn into sand', 'Stein kann zu Sand werden'], ['Sand can turn into stone', 'Sand kann zu Stein werden'], ['Now put seme in place of ko', 'Jetzt setz seme an die Stelle von ko']),
    express(['What can stone turn into?', 'Wozu kann Stein werden?'], ['Now the question.', 'Jetzt die Frage.'], 'kiwen li ken kama seme?', 'seme li ken kama kiwen?', ['Think of an answer, then put seme in', 'Denk dir eine Antwort und setz seme ein'], ['Not quite. seme stands where ko was.', 'Nicht ganz. seme steht da, wo ko war.']),
    build('ma Nijon li lon seme?', ['Where is Japan?', 'Wo ist Japan?'], 'e'),
    build('jan seme li tan ma Palata?', ['Who is from India?', 'Wer kommt aus Indien?'], 'e'),
    build('sina wile moku e seme?', ['What do you want to eat?', 'Was willst du essen?'], 'li', ['sina wile e moku seme?']),
  ],
  [build('moli li ike anu seme?', ['Death is bad, right?', 'Der Tod ist schlimm, oder?'], 'ala'), build('soweli seme li moku e kasi mi?', ['Which animal ate my plant?', 'Welches Tier hat meine Pflanze gefressen?'], 'anu'), build('ilo kalama li wile ala wile e wawa?', ['Does the radio require electricity?', 'Braucht das Radio Strom?'], 'seme'), build('sina tawa ala tawa ma Anku?', ['Are you going to Korea?', 'Reist du nach Korea?'], 'e'), build('ni li ilo ala ilo moku?', ['Is this a spoon?', 'Ist das ein Löffel?'], 'e'), build('toki seme li pona tawa sina?', ['Which languages do you like?', 'Welche Sprachen gefallen dir?'], 'anu'), build('jan Ema li ken toki seme?', ['Which languages can Emma speak?', 'Welche Sprachen kann Emma sprechen?'], 'e')],
]
